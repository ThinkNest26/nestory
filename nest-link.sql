-- =====================================================================
-- Nestory ↔ Nestopia link and homework  (run in the wondernest project)
-- Adds: the school link key, student numbers, and homework set from
-- Nestlings (a grammar quiz, or "read your next text"). Children open it
-- from Nestlings with a one-time ticket (2 minutes) and are signed in.
-- =====================================================================
create extension if not exists pgcrypto with schema extensions;

alter table public.schools  add column if not exists nest_token text;
alter table public.schools  add column if not exists whole_nest boolean not null default false;
alter table public.students add column if not exists ext_ref text;

create table if not exists public.ns_nest_tickets (nonce text primary key, used_at timestamptz not null default now());
alter table public.ns_nest_tickets enable row level security;

create table if not exists public.ns_nest_tasks (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null,
  student_ids uuid[] not null default '{}',
  kind        text not null check (kind in ('grammar', 'read')),
  item        text,
  title       text,
  note        text,
  due         date,
  created_by  text,
  created_at  timestamptz not null default now()
);
alter table public.ns_nest_tasks enable row level security;

create or replace function public.ns_norm_ref(x text) returns text language sql immutable as $$
  select lower(regexp_replace(trim(coalesce(x, '')), '^0+(?=[0-9])', ''))
$$;

create or replace function public.ns_nest_school(p_token text) returns uuid
language sql stable security definer set search_path to 'public' as $$
  select id from schools where p_token is not null and length(p_token) >= 30 and nest_token = p_token and whole_nest limit 1
$$;
revoke execute on function public.ns_nest_school(text) from public, anon, authenticated;

create or replace function public.ns_school_kids(p_school uuid) returns setof students
language sql stable security definer set search_path to 'public' as $$
  select s.* from students s join classes c on c.id = s.class_id where c.school_id = p_school
$$;
revoke execute on function public.ns_school_kids(uuid) from public, anon, authenticated;

-- Teachers type a child's Nestopia student number in Nestory
create or replace function public.ns_set_ref(p_student uuid, p_ref text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
begin
  if auth.uid() is null then raise exception 'Not signed in'; end if;
  if not exists (select 1 from students s join classes c on c.id = s.class_id
                  where s.id = p_student
                    and (c.created_by = auth.uid()
                         or exists (select 1 from school_members m where m.user_id = auth.uid() and m.school_id = c.school_id))) then
    raise exception 'Not your class';
  end if;
  update students set ext_ref = nullif(left(trim(coalesce(p_ref, '')), 40), '') where id = p_student;
  return jsonb_build_object('ok', true);
end $$;

-- 1) Which Nestory classes the children of a Nestopia class are in
create or replace function public.nest_ns_kids(p_token text, p_refs text[])
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid := ns_nest_school(p_token);
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  return jsonb_build_object('total', coalesce(cardinality(p_refs), 0),
    'grades', coalesce((select jsonb_agg(coalesce(c.grade, '')) from ns_school_kids(v) s join classes c on c.id = s.class_id
       where ns_norm_ref(s.ext_ref) <> '' and ns_norm_ref(s.ext_ref) in (select ns_norm_ref(r) from unnest(p_refs) r)), '[]'::jsonb));
end $$;

-- 2) Create or update the Nestory task behind a Nestlings homework
create or replace function public.nest_ns_task_save(p_token text, p_task uuid, p_refs text[], p_kind text, p_item text,
  p_title text, p_note text, p_due date, p_by text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v uuid := ns_nest_school(p_token); ids uuid[]; tid uuid;
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  if coalesce(p_kind, '') not in ('grammar', 'read')
     or (p_kind = 'grammar' and coalesce(p_item, '') !~ '^[a-z0-9-]{2,30}$') then return jsonb_build_object('error', 'bad'); end if;
  if p_kind = 'read' then p_item := null; end if;
  select array_agg(s.id) into ids from ns_school_kids(v) s
   where ns_norm_ref(s.ext_ref) <> '' and ns_norm_ref(s.ext_ref) in (select ns_norm_ref(r) from unnest(p_refs) r);
  if ids is null then return jsonb_build_object('error', 'nokids'); end if;
  if p_task is not null then
    update ns_nest_tasks set student_ids = ids, kind = p_kind, item = p_item, title = left(p_title, 200),
           note = left(coalesce(p_note, ''), 300), due = p_due
     where id = p_task and school_id = v returning id into tid;
  end if;
  if tid is null then
    insert into ns_nest_tasks (school_id, student_ids, kind, item, title, note, due, created_by)
    values (v, ids, p_kind, p_item, left(p_title, 200), left(coalesce(p_note, ''), 300), p_due, left(coalesce(p_by, 'Nestopia'), 200))
    returning id into tid;
  end if;
  -- a grammar quiz also shows as "set by your teacher" inside Nestory
  if p_kind = 'grammar' then
    begin
      insert into ns_grammar_set (class_id, topic, set_at)
      select distinct s.class_id, p_item, now() from students s
       where s.id = any(ids) and not exists (select 1 from ns_grammar_set g where g.class_id = s.class_id and g.topic = p_item);
    exception when others then null;
    end;
  end if;
  return jsonb_build_object('id', tid, 'matched', cardinality(ids));
end $$;

-- 3) Remove it when the homework is deleted in Nestlings
create or replace function public.nest_ns_task_delete(p_token text, p_task uuid)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v uuid := ns_nest_school(p_token);
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  delete from ns_nest_tasks where id = p_task and school_id = v;
  return jsonb_build_object('ok', true);
end $$;

-- 4) Who has finished it since it was set
create or replace function public.nest_ns_task_status(p_token text, p_task uuid)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid := ns_nest_school(p_token); t ns_nest_tasks;
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  select * into t from ns_nest_tasks where id = p_task and school_id = v;
  if not found then return jsonb_build_object('error', 'gone'); end if;
  return jsonb_build_object('kinds', '["x"]'::jsonb, 'students', coalesce((
    select jsonb_agg(jsonb_build_object('ref', s.ext_ref, 'n',
             case when t.kind = 'grammar'
                  then (exists (select 1 from ns_grammar g where g.student_id = s.id and g.topic = t.item and g.created_at >= t.created_at))::int
                  else (exists (select 1 from ns_reads r where r.student_id = s.id and r.created_at >= t.created_at))::int end))
      from students s where s.id = any(t.student_ids)), '[]'::jsonb));
end $$;

-- 5) The child arrives from Nestlings with a one-time ticket
--    ticket = keyid.refhex.task.expiry.nonce.signature
create or replace function public.nest_ns_ticket(p_ticket text)
returns json language plpgsql security definer set search_path to 'public' as $$
declare parts text[] := string_to_array(coalesce(p_ticket, ''), '.'); sch record; k students; t ns_nest_tasks; c text;
        payload text; ref text; exp bigint; now_s bigint := extract(epoch from now())::bigint;
begin
  if cardinality(parts) <> 6 or parts[1] !~ '^[0-9a-f]{16}$' or parts[2] !~ '^([0-9a-f]{2})+$'
     or parts[3] !~ '^[0-9a-f-]{36}$' or parts[4] !~ '^[0-9]{9,11}$' or parts[5] !~ '^[0-9a-f]{32}$'
     or parts[6] !~ '^[0-9a-f]{64}$' then
    return json_build_object('error', 'bad');
  end if;
  exp := parts[4]::bigint;
  if exp < now_s or exp > now_s + 600 then return json_build_object('error', 'old'); end if;
  select id, nest_token into sch from schools
   where whole_nest and coalesce(nest_token, '') <> ''
     and left(encode(extensions.digest(nest_token, 'sha256'), 'hex'), 16) = parts[1] limit 1;
  if not found then return json_build_object('error', 'bad'); end if;
  payload := array_to_string(parts[1:5], '.');
  if encode(extensions.hmac(payload, sch.nest_token, 'sha256'), 'hex') <> parts[6] then
    return json_build_object('error', 'bad');
  end if;
  select * into t from ns_nest_tasks where id = parts[3]::uuid and school_id = sch.id;
  if not found then return json_build_object('error', 'gone'); end if;
  begin
    insert into ns_nest_tickets (nonce) values (parts[5]);
  exception when unique_violation then
    return json_build_object('error', 'used');
  end;
  delete from ns_nest_tickets where used_at < now() - interval '1 day';
  ref := convert_from(decode(parts[2], 'hex'), 'UTF8');
  select * into k from ns_school_kids(sch.id) s
   where ns_norm_ref(ref) <> '' and ns_norm_ref(s.ext_ref) = ns_norm_ref(ref) and s.id = any(t.student_ids) limit 1;
  if not found then return json_build_object('error', 'nokid'); end if;
  select code into c from ns_login_codes where student_id = k.id order by created_at desc limit 1;
  if c is null then return json_build_object('error', 'nocode'); end if;
  return json_build_object('code', c, 'kind', t.kind, 'item', t.item);
end $$;
