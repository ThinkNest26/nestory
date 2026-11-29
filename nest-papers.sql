-- =====================================================================
-- NESTORY 📄 Reading papers  (run in the wondernest project)
-- Saves each child's practice and timed reading-paper scores.
-- Written answers go to ns_writing (kind 'paper') for the teacher to mark.
-- Needs nest-writing.sql to have been run first.
-- =====================================================================
create table if not exists public.ns_papers (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.students(id) on delete cascade,
  class_id    uuid,
  paper       text not null,
  mode        text not null check (mode in ('practice', 'test')),
  score       int not null default 0,
  max_auto    int not null default 0,
  max_total   int not null default 0,
  written     int not null default 0,
  seconds     int,
  answers     jsonb not null default '[]',
  created_at  timestamptz not null default now()
);
create index if not exists ns_papers_student on public.ns_papers (student_id, created_at desc);
create index if not exists ns_papers_class on public.ns_papers (class_id, created_at desc);
alter table public.ns_papers enable row level security;

create or replace function public.ns_paper_save(p_paper text, p_mode text, p_score int, p_max_auto int, p_max_total int,
                                                p_written int, p_seconds int, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare me jsonb := ns_w_child(); r ns_papers;
begin
  if me is null then return jsonb_build_object('error', 'signin'); end if;
  if p_mode not in ('practice', 'test') then return jsonb_build_object('error', 'mode'); end if;
  insert into ns_papers (student_id, class_id, paper, mode, score, max_auto, max_total, written, seconds, answers)
  values ((me ->> 'student_id')::uuid, nullif(me ->> 'class_id', '')::uuid, left(p_paper, 40), p_mode,
          greatest(0, least(coalesce(p_score, 0), coalesce(p_max_auto, 0))), greatest(0, coalesce(p_max_auto, 0)), greatest(0, coalesce(p_max_total, 0)),
          greatest(0, coalesce(p_written, 0)), p_seconds, coalesce(p_answers, '[]'))
  returning * into r;
  return jsonb_build_object('ok', true, 'id', r.id);
end $$;

create or replace function public.ns_paper_mine() returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
declare me jsonb := ns_w_child();
begin
  if me is null then return '[]'::jsonb; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('paper', paper, 'mode', mode, 'score', score, 'max_auto', max_auto, 'created_at', created_at) order by created_at)
                     from ns_papers where student_id = (me ->> 'student_id')::uuid), '[]'::jsonb);
end $$;

create or replace function public.ns_paper_class(p_class uuid) returns jsonb
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not ns_w_teacher_of(p_class) then raise exception 'Not your class'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('student_id', p.student_id, 'paper', p.paper, 'mode', p.mode, 'score', p.score, 'max_auto', p.max_auto,
                                                       'max_total', p.max_total, 'written', p.written, 'seconds', p.seconds, 'created_at', p.created_at) order by p.created_at)
                     from ns_papers p join students s on s.id = p.student_id where s.class_id = p_class), '[]'::jsonb);
end $$;

grant execute on function public.ns_paper_save(text, text, int, int, int, int, int, jsonb), public.ns_paper_mine(), public.ns_paper_class(uuid) to anon, authenticated;

-- teacher marking: reading-paper written answers can be worth up to 3 marks
create or replace function public.ns_w_mark(p_id uuid, p_score int, p_comment text) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare r ns_writing; c uuid;
begin
  select * into r from ns_writing where id = p_id;
  if not found then return jsonb_build_object('error', 'missing'); end if;
  select class_id into c from students where id = r.student_id;
  if not ns_w_teacher_of(c) then raise exception 'Not your class'; end if;
  if r.kind = 'answer' then p_score := greatest(0, least(2, p_score));
  elsif r.kind = 'paper' then p_score := greatest(0, least(3, p_score));
  else p_score := greatest(1, least(7, p_score)); end if;
  update ns_writing set score = p_score, comment = nullif(left(trim(coalesce(p_comment, '')), 2000), ''), status = 'marked',
         marked_by = auth.uid(), marked_at = now(), seen = false where id = p_id;
  return jsonb_build_object('ok', true);
end $$;
