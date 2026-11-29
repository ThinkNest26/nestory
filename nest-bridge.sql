-- =====================================================================
-- Nestory → Nestopia TwigNest  (run in the wondernest project)
-- For each linked child: latest reading age (months), band, and grammar
-- quiz answers per topic, so TwigNest can show them next to the English
-- objectives and fill the Reading age column.
-- =====================================================================
create or replace function public.nest_bridge_ns(p_token text)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid := ns_nest_school(p_token);
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  return jsonb_build_object('students', coalesce((
    select jsonb_agg(jsonb_build_object(
             'ref', s.ext_ref,
             'grade', case when c.grade ~* '^\s*year\s*[0-9]+' then substring(c.grade from '[0-9]+')::int end,
             'band', r.band,
             'reading_age', t.reading_age, 'ra_at', t.created_at,
             'last_seen', greatest(t.created_at, rd.last_read, g.last_g),
             'nc', coalesce(g.nc, '{}'::jsonb)))
      from ns_school_kids(v) s
      join classes c on c.id = s.class_id
      left join ns_readers r on r.student_id = s.id
      left join lateral (select x.reading_age, x.created_at from ns_tests x
                          where x.student_id = s.id and x.reading_age is not null order by x.created_at desc limit 1) t on true
      left join lateral (select max(x.created_at) as last_read from ns_reads x where x.student_id = s.id) rd on true
      left join lateral (select jsonb_object_agg(q.topic, jsonb_build_array(q.c2, q.w2)) as nc, max(q.lg) as last_g
                           from (select x.topic, sum(x.correct)::int as c2, sum(x.total - x.correct)::int as w2, max(x.created_at) as lg
                                   from ns_grammar x where x.student_id = s.id group by x.topic) q) g on true
     where coalesce(trim(s.ext_ref), '') <> ''), '[]'::jsonb));
end $$;
