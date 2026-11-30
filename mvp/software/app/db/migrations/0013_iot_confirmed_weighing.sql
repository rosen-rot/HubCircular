-- 0013 · Pesaje confirmado a partir de una lectura del sensor (feria, Iteración 6)
-- Reglas de diseño:
--   · La lectura sigue sin crear captación por sí sola. Una PERSONA elige el contenedor (material) y confirma:
--     recién ahí se crea el pesaje (source = 'iot_confirmed') con su lote, igual que un pesaje manual.
--   · El bruto NO viene del cliente: la función lo toma de hc.sensor_readings.weight_g.
--   · Una lectura se usa como máximo en UN pesaje (índice único + bloqueo de la fila de la lectura).
--   · Solo sirven lecturas 'stable', con peso > 0, recibidas hace menos de 5 minutos (hora del servidor),
--     de un dispositivo vigente de la MISMA estación del contenedor elegido y del mismo origen de datos (real/DEMO).
--   · Mientras la balanza no esté validada con masa de referencia (H-P1), el dispositivo se mantiene en un
--     contenedor DEMO: así sus pesajes quedan como DEMO y no se mezclan con datos reales.

alter table hc.weighings
  add column sensor_reading_id uuid null references hc.sensor_readings (id);

create unique index weighings_sensor_reading_key on hc.weighings (sensor_reading_id) where sensor_reading_id is not null;

alter table hc.weighings
  add constraint weighings_source_reading check ((source = 'iot_confirmed') = (sensor_reading_id is not null));

comment on column hc.weighings.sensor_reading_id is
  'Lectura del sensor confirmada por una persona (solo si source = iot_confirmed). Cada lectura se usa una sola vez.';

create function hc.register_weighing_from_reading(
  p_actor            uuid,
  p_container_code   text,
  p_reading_id       uuid,
  p_tare_g           bigint,
  p_notes            text,
  p_contamination    boolean,
  p_idempotency_key  uuid
) returns table (
  o_weighing_id uuid, o_batch_id uuid, o_net_g bigint, o_duplicate boolean,
  o_weighing_ref bigint, o_batch_ref bigint
)
language plpgsql security definer set search_path = hc, pg_temp as $$
declare
  v_code   text := upper(btrim(coalesce(p_container_code, '')));
  v_notes  text := nullif(btrim(coalesce(p_notes, '')), '');
  v_contam boolean := coalesce(p_contamination, false);
  v_tare   bigint := coalesce(p_tare_g, 0);
  v_c      record;
  v_r      record;
  v_w      hc.weighings%rowtype;
  v_b      hc.batches%rowtype;
begin
  -- 1. Identidad y permiso (mismas reglas que hc.register_weighing).
  if p_actor is null or hc.current_actor() is distinct from p_actor
     or not exists (select 1 from hc.profiles p where p.id = p_actor and p.active) then
    raise exception using errcode = 'HC401', message = 'unauthenticated';
  end if;
  if not hc.actor_has_role(array['administrador', 'operador']) then
    raise exception using errcode = 'HC403', message = 'forbidden';
  end if;
  if p_idempotency_key is null then
    raise exception using errcode = 'HC422', message = 'idempotency_key_required';
  end if;
  if v_code = '' then
    raise exception using errcode = 'HC422', message = 'container_required';
  end if;
  if p_reading_id is null then
    raise exception using errcode = 'HC404', message = 'reading_not_found';
  end if;

  -- 2. Reintento legítimo (doble clic, red): devuelve el resultado original sin crear nada.
  select * into v_w from hc.weighings w where w.created_by = p_actor and w.idempotency_key = p_idempotency_key;
  if v_w.id is not null then
    if v_w.sensor_reading_id is distinct from p_reading_id
       or (select c.code from hc.containers c where c.id = v_w.container_id) <> v_code
       or v_w.tare_g <> v_tare or v_w.notes is distinct from v_notes or v_w.contamination_observed <> v_contam then
      raise exception using errcode = 'HC409', message = 'idempotency_conflict';
    end if;
    select * into v_b from hc.batches b where b.weighing_id = v_w.id;
    return query select v_w.id, v_b.id, v_w.net_g, true, v_w.ref_no, v_b.ref_no;
    return;
  end if;

  -- 3. Contenedor, estado y ámbito.
  select c.id as container_id, c.material_id, c.data_origin, c.station_id, c.active as c_active,
         s.active as s_active, s.zone_id, z.active as z_active, m.active as m_active
    into v_c
    from hc.containers c
    join hc.stations s on s.id = c.station_id
    join hc.zones z on z.id = s.zone_id
    join hc.materials m on m.id = c.material_id
   where c.code = v_code;
  if v_c.container_id is null then
    raise exception using errcode = 'HC404', message = 'container_not_found';
  end if;
  if not hc.user_in_scope(p_actor, v_c.zone_id, array['administrador', 'operador']) then
    raise exception using errcode = 'HC403', message = 'forbidden';
  end if;
  if not (v_c.c_active and v_c.s_active and v_c.z_active) then
    raise exception using errcode = 'HC422', message = 'container_inactive';
  end if;
  if not v_c.m_active then
    raise exception using errcode = 'HC422', message = 'material_inactive';
  end if;

  -- 4. Lectura: se bloquea su fila para que dos confirmaciones simultáneas no la usen dos veces.
  perform 1 from hc.sensor_readings r where r.id = p_reading_id for update;
  select r.id, r.weight_g, r.quality, r.received_at, r.effective_at, r.data_origin,
         rc.station_id as r_station_id, d.device_code, d.revoked_at
    into v_r
    from hc.sensor_readings r
    join hc.containers rc on rc.id = r.container_id
    join hc.devices d on d.id = r.device_id
   where r.id = p_reading_id;
  if v_r.id is null then
    raise exception using errcode = 'HC404', message = 'reading_not_found';
  end if;
  if v_r.r_station_id <> v_c.station_id then
    raise exception using errcode = 'HC422', message = 'reading_other_station';
  end if;
  if v_r.data_origin <> v_c.data_origin then
    raise exception using errcode = 'HC422', message = 'reading_origin_mismatch';
  end if;
  if v_r.revoked_at is not null then
    raise exception using errcode = 'HC403', message = 'device_revoked';
  end if;
  if v_r.quality <> 'stable' or v_r.weight_g is null or v_r.weight_g <= 0 then
    raise exception using errcode = 'HC422', message = 'reading_not_usable';
  end if;
  if v_r.received_at < now() - interval '5 minutes' then
    raise exception using errcode = 'HC422', message = 'reading_expired';
  end if;
  if exists (select 1 from hc.weighings w where w.sensor_reading_id = p_reading_id) then
    raise exception using errcode = 'HC409', message = 'reading_already_used';
  end if;

  -- 5. Masas: el bruto es el de la lectura; la tara (0 si la balanza se taró con el contenedor vacío) la indica la persona.
  if v_tare < 0 then
    raise exception using errcode = 'HC422', message = 'invalid_mass';
  end if;
  if v_tare >= v_r.weight_g then
    raise exception using errcode = 'HC422', message = 'tare_not_less_than_gross';
  end if;
  if v_r.weight_g > 1000000 then
    raise exception using errcode = 'HC422', message = 'mass_too_large';
  end if;
  if v_notes is not null and char_length(v_notes) > 500 then
    raise exception using errcode = 'HC422', message = 'notes_too_long';
  end if;

  -- 6. Inserción atómica (mismo esquema que el pesaje manual) + lote + saldo + auditoría.
  insert into hc.weighings (container_id, material_id, zone_id, gross_g, tare_g, source, sensor_reading_id, occurred_at,
                            created_by, notes, contamination_observed, idempotency_key, data_origin)
  values (v_c.container_id, v_c.material_id, v_c.zone_id, v_r.weight_g, v_tare, 'iot_confirmed', p_reading_id,
          least(v_r.effective_at, now()), p_actor, v_notes, v_contam, p_idempotency_key, v_c.data_origin)
  returning * into v_w;

  insert into hc.batches (weighing_id, origin_zone_id, material_id, initial_g, data_origin)
  values (v_w.id, v_w.zone_id, v_w.material_id, v_w.net_g, v_w.data_origin)
  returning * into v_b;

  insert into hc.batch_location_balances (batch_id, zone_id, balance_g)
  values (v_b.id, v_w.zone_id, v_w.net_g);

  insert into hc.audit_logs (actor_id, entity, entity_id, action, new_summary)
  values (p_actor, 'weighing', v_w.id::text, 'create', jsonb_build_object(
    'weighingRef', v_w.ref_no, 'batchRef', v_b.ref_no, 'containerCode', v_code,
    'grossG', v_w.gross_g, 'tareG', v_w.tare_g, 'netG', v_w.net_g,
    'source', v_w.source, 'sensorReadingId', p_reading_id, 'deviceCode', v_r.device_code,
    'dataOrigin', v_w.data_origin));

  return query select v_w.id, v_b.id, v_w.net_g, false, v_w.ref_no, v_b.ref_no;
end $$;

revoke execute on function hc.register_weighing_from_reading(uuid, text, uuid, bigint, text, boolean, uuid)
  from public, anon, authenticated;
grant execute on function hc.register_weighing_from_reading(uuid, text, uuid, bigint, text, boolean, uuid) to hc_app;
