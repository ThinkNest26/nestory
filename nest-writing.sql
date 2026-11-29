-- =====================================================================
-- NESTORY ✍️ Writing  (run in the wondernest project)
-- Children's compositions and written answers, and the teacher's marks.
-- kind: 'compose' (writing after a text), 'unit' (Writing section),
--       'answer' (short written comprehension answer), 'paper' (practice paper answer)
-- =====================================================================
create table if not exists public.ns_writing (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.students(id) on delete cascade,
  class_id    uuid,
  kind        text not null check (kind in ('compose', 'unit', 'answer', 'paper')),
  ref         text not null,
  band        int,
  title       text,
  prompt      text,
  plan        jsonb not null default '[]',
  body        text not null default '',
  checklist   jsonb not null default '[]',
  words       int not null default 0,
  status      text not null default 'draft' check (status in ('draft', 'submitted', 'marked')),
  score       int,
  comment     text,
  marked_by   uuid,
  marked_at   timestamptz,
  seen        boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists ns_writing_student on public.ns_writing (student_id, updated_at desc);
create index if not exists ns_writing_class on public.ns_writing (class_id, status, updated_at desc);
alter table public.ns_writing enable row level security;

-- the signed-in child (uses the same sign-in as the rest of Nestory)
create or replace function public.ns_w_child() returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
declare j jsonb;
begin
  select to_jsonb(x) into j from me_student() x;
  if j ? 'me_student' then j := j -> 'me_student'; end if;
  if j is null or j ->> 'student_id' is null then return null; end if;
  return j;
end $$;
revoke execute on function public.ns_w_child() from public, anon, authenticated;

-- is the signed-in teacher allowed to see this class?
create or replace function public.ns_w_teacher_of(p_class uuid) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select auth.uid() is not null and exists (
    select 1 from classes c where c.id = p_class
      and (c.created_by = auth.uid()
           or exists (select 1 from school_members m where m.user_id = auth.uid() and m.school_id = c.school_id)))
$$;
revoke execute on function public.ns_w_teacher_of(uuid) from public, anon, authenticated;

-- child: save a draft or hand it in (one piece per task; written answers are kept one per question)
create or replace function public.ns_w_save(p_kind text, p_ref text, p_band int, p_title text, p_prompt text,
                                            p_plan jsonb, p_body text, p_checklist jsonb, p_submit boolean)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare me jsonb := ns_w_child(); sid uuid; cid uuid; r ns_writing; w int;
begin
  if me is null then return jsonb_build_object('error', 'signin'); end if;
  sid := (me ->> 'student_id')::uuid; cid := nullif(me ->> 'class_id', '')::uuid;
  if p_kind not in ('compose', 'unit', 'answer', 'paper') then return jsonb_build_object('error', 'kind'); end if;
  p_body := left(coalesce(p_body, ''), 20000);
  w := coalesce(array_length(regexp_split_to_array(trim(p_body), '\s+'), 1), 0); if trim(p_body) = '' then w := 0; end if;
  select * into r from ns_writing where student_id = sid and kind = p_kind and ref = left(p_ref, 200) and status <> 'marked'
   order by updated_at desc limit 1;
  if found then
    update ns_writing set plan = coalesce(p_plan, '[]'), body = p_body, checklist = coalesce(p_checklist, '[]'), words = w,
           title = left(p_title, 200), prompt = left(p_prompt, 2000), band = p_band, class_id = cid,
           status = case when p_submit then 'submitted' else 'draft' end, updated_at = now()
     where id = r.id returning * into r;
  else
    insert into ns_writing (student_id, class_id, kind, ref, band, title, prompt, plan, body, checklist, words, status)
    values (sid, cid, p_kind, left(p_ref, 200), p_band, left(p_title, 200), left(p_prompt, 2000), coalesce(p_plan, '[]'), p_body,
            coalesce(p_checklist, '[]'), w, case when p_submit then 'submitted' else 'draft' end)
    returning * into r;
  end if;
  return jsonb_build_object('ok', true, 'id', r.id, 'status', r.status, 'words', r.words);
end $$;

-- child: my writing (drafts, handed in and marked)
create or replace function public.ns_w_mine() returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
declare me jsonb := ns_w_child();
begin
  if me is null then return '[]'::jsonb; end if;
  return coalesce((select jsonb_agg(to_jsonb(w) - 'marked_by' order by w.updated_at desc)
                     from ns_writing w where w.student_id = (me ->> 'student_id')::uuid), '[]'::jsonb);
end $$;

-- child: I've read my teacher's feedback
create or replace function public.ns_w_seen(p_id uuid) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare me jsonb := ns_w_child();
begin
  if me is null then return jsonb_build_object('error', 'signin'); end if;
  update ns_writing set seen = true where id = p_id and student_id = (me ->> 'student_id')::uuid;
  return jsonb_build_object('ok', true);
end $$;

-- teacher: everything handed in by a class
create or replace function public.ns_w_class(p_class uuid) returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not ns_w_teacher_of(p_class) then raise exception 'Not your class'; end if;
  return coalesce((select jsonb_agg(to_jsonb(w) || jsonb_build_object('first_name', s.first_name, 'last_name', s.last_name) order by w.updated_at desc)
                     from ns_writing w join students s on s.id = w.student_id
                    where s.class_id = p_class and w.status in ('submitted', 'marked')), '[]'::jsonb);
end $$;

-- teacher: mark a piece (compositions 1–7, written answers 0 not yet / 1 partly / 2 correct)
create or replace function public.ns_w_mark(p_id uuid, p_score int, p_comment text) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare r ns_writing; c uuid;
begin
  select * into r from ns_writing where id = p_id;
  if not found then return jsonb_build_object('error', 'missing'); end if;
  select class_id into c from students where id = r.student_id;
  if not ns_w_teacher_of(c) then raise exception 'Not your class'; end if;
  if r.kind in ('answer', 'paper') then p_score := greatest(0, least(2, p_score)); else p_score := greatest(1, least(7, p_score)); end if;
  update ns_writing set score = p_score, comment = nullif(left(trim(coalesce(p_comment, '')), 2000), ''), status = 'marked',
         marked_by = auth.uid(), marked_at = now(), seen = false where id = p_id;
  return jsonb_build_object('ok', true);
end $$;

grant execute on function public.ns_w_save(text, text, int, text, text, jsonb, text, jsonb, boolean), public.ns_w_mine(), public.ns_w_seen(uuid),
                          public.ns_w_class(uuid), public.ns_w_mark(uuid, int, text) to anon, authenticated;
