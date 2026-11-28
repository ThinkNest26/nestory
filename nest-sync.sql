-- =====================================================================
-- Nestopia → Nestory: children sync  (run in the wondernest project,
-- after nest-link.sql)
-- Nestopia sends its children (student number, first name, last name,
-- class, grade level). Children are added (with their own sign-in code),
-- updated, or matched to accounts that already exist, so no progress is lost.
-- grade level: -2 Pre-K (FS1), -1 KG1 (FS2), 0 KG2 (Year 1) ... 5 Grade 5 (Year 6)
-- =====================================================================
alter table public.students add column if not exists last_name text;

create or replace function public.nest_ns_sync(p_token text, p_kids jsonb)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v uuid := ns_nest_school(p_token); k jsonb; s students; c classes; n int; lv int; gr text; ref text; fn text; ln text; cls text; nm text;
        owner uuid; fallback uuid; emails text[]; sid uuid;
        pics text[] := array['🐢','🐪','⭐','🍎','🚀','🐬','🌻','🦁','🎈','🐝','🍓','⚽'];
        added int := 0; linked int := 0; updated int := 0; newcls int := 0; was_linked boolean;
        skipped jsonb := '[]'; tocheck jsonb := '[]'; refs text[] := '{}';
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  select user_id into fallback from school_members where school_id = v
   order by (role in ('admin', 'owner', 'lead', 'school_lead', 'leader')) desc, joined_at limit 1;
  if fallback is null then return jsonb_build_object('error', 'noteacher'); end if;
  for k in select * from jsonb_array_elements(coalesce(p_kids, '[]'::jsonb)) loop
    ref := trim(coalesce(k ->> 'ref', '')); fn := left(trim(coalesce(k ->> 'first', '')), 40);
    ln := nullif(left(trim(coalesce(k ->> 'last', '')), 60), ''); cls := coalesce(nullif(left(trim(coalesce(k ->> 'cls', '')), 40), ''), 'My class');
    nm := fn || coalesce(' ' || ln, ''); was_linked := false;
    if ref = '' or fn = '' then continue; end if;
    refs := refs || ns_norm_ref(ref);
    lv := case when (k ->> 'level') ~ '^-?[0-9]+$' then (k ->> 'level')::int end;
    gr := case when lv = -2 then 'FS1' when lv = -1 then 'FS2' when lv between 0 and 5 then 'Year ' || (lv + 1) end;
    if gr is null then skipped := skipped || jsonb_build_object('name', nm, 'why', 'Nestory is for Pre-K to Grade 5'); continue; end if;
    -- the class (made by the Nestopia class teacher if they use Nestory, otherwise a school leader)
    select * into c from classes where school_id = v and lower(name) = lower(cls) limit 1;
    if not found then
      emails := array(select lower(e) from jsonb_array_elements_text(coalesce(k -> 'teachers', '[]'::jsonb)) e);
      select user_id into owner from school_members where school_id = v and lower(email) = any(emails) limit 1;
      owner := coalesce(owner, fallback);
      perform set_config('request.jwt.claim.sub', owner::text, true);
      perform set_config('request.jwt.claims', json_build_object('sub', owner, 'role', 'authenticated')::text, true);
      insert into classes (name, grade, created_by, school_id) values (cls, gr, owner, v) returning * into c;
      if c.school_id is distinct from v then update classes set school_id = v where id = c.id returning * into c; end if;
      newcls := newcls + 1;
    end if;
    -- the child
    select * into s from ns_school_kids(v) x where ns_norm_ref(x.ext_ref) = ns_norm_ref(ref) limit 1;
    if not found then
      select count(*) into n from ns_school_kids(v) x join classes xc on xc.id = x.class_id
       where coalesce(trim(x.ext_ref), '') = '' and xc.grade = gr and lower(trim(x.first_name)) in (lower(fn), lower(nm));
      if n = 1 then
        select x.* into s from ns_school_kids(v) x join classes xc on xc.id = x.class_id
         where coalesce(trim(x.ext_ref), '') = '' and xc.grade = gr and lower(trim(x.first_name)) in (lower(fn), lower(nm)) limit 1;
        linked := linked + 1; was_linked := true;
      elsif n > 1 then
        select count(*) into n from ns_school_kids(v) x join classes xc on xc.id = x.class_id
         where coalesce(trim(x.ext_ref), '') = '' and xc.grade = gr and lower(trim(x.first_name)) in (lower(fn), lower(nm)) and lower(xc.name) = lower(cls);
        if n <> 1 then
          tocheck := tocheck || jsonb_build_object('name', nm, 'why', 'More than one child with this name in Nestory: add the student number to the right one');
          continue;
        end if;
        select x.* into s from ns_school_kids(v) x join classes xc on xc.id = x.class_id
         where coalesce(trim(x.ext_ref), '') = '' and xc.grade = gr and lower(trim(x.first_name)) in (lower(fn), lower(nm)) and lower(xc.name) = lower(cls) limit 1;
        linked := linked + 1; was_linked := true;
      else
        insert into students (class_id, first_name, last_name, picture, ext_ref)
        values (c.id, fn, ln, pics[1 + floor(random() * 12)::int], ref) returning id into sid;
        insert into ns_login_codes (student_id, code) values (sid, ns_make_code()) on conflict do nothing;
        added := added + 1;
        continue;
      end if;
    end if;
    if s.first_name is distinct from fn or s.last_name is distinct from ln or s.class_id <> c.id or s.ext_ref is distinct from ref then
      update students set first_name = fn, last_name = ln, class_id = c.id, ext_ref = ref where id = s.id;
      if not was_linked then updated := updated + 1; end if;
    end if;
    if not exists (select 1 from ns_login_codes where student_id = s.id) then
      insert into ns_login_codes (student_id, code) values (s.id, ns_make_code()) on conflict do nothing;
    end if;
  end loop;
  return jsonb_build_object('added', added, 'linked', linked, 'updated', updated, 'classes', newcls, 'skipped', skipped, 'check', tocheck,
    'extra', coalesce((select jsonb_agg(x.first_name || coalesce(' ' || x.last_name, '') order by x.first_name) from ns_school_kids(v) x
                        where coalesce(trim(x.ext_ref), '') = ''), '[]'::jsonb),
    'left',  coalesce((select jsonb_agg(x.first_name || coalesce(' ' || x.last_name, '') order by x.first_name) from ns_school_kids(v) x
                        where coalesce(trim(x.ext_ref), '') <> '' and not (ns_norm_ref(x.ext_ref) = any(refs))), '[]'::jsonb));
end $$;
