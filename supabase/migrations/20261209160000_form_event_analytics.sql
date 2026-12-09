-- Event-only analytics: no form answers, visitor identifiers or IP addresses.
-- Public project keys are identifiers, NOT authentication secrets.
create table if not exists public.form_events (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.projects(id) on delete cascade,
  form_key text not null check (form_key ~ '^[A-Za-z][A-Za-z0-9_:-]{0,79}$'),
  event_type text not null check (event_type in (
    'form_started', 'draft_saved', 'draft_restored',
    'submission_succeeded', 'submission_failed'
  )),
  created_at timestamptz not null default now()
);

create index if not exists form_events_project_created_idx
  on public.form_events (project_id, created_at desc);
create index if not exists form_events_created_idx
  on public.form_events (created_at desc);

alter table public.form_events enable row level security;

revoke all on public.form_events from public, anon, authenticated;
grant select on public.form_events to authenticated;

drop policy if exists "Owners can view project event counts" on public.form_events;
create policy "Owners can view project event counts"
  on public.form_events for select to authenticated
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_id and p.user_id = (select auth.uid())
    )
  );

-- The only way to record public events is a constrained SECURITY DEFINER RPC.
-- No arbitrary data/metadata field is accepted. Rate limit to 120/min/project.
create or replace function public.record_form_event(
  p_public_key text, p_form_key text, p_event_type text, p_origin_host text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_project_id uuid;
  v_domain text;
  v_expected_host text;
  v_recent int;
begin
  if p_public_key is null or p_public_key !~ '^fs_pk_[0-9a-f]{32}$'
     or p_form_key is null or p_form_key !~ '^[A-Za-z][A-Za-z0-9_:-]{0,79}$'
     or p_event_type not in ('form_started','draft_saved','draft_restored','submission_succeeded','submission_failed')
     or p_origin_host is null or length(p_origin_host) > 253
     or p_origin_host !~ '^[a-z0-9.-]+$' then
    return false;
  end if;

  select p.id, p.domain into v_project_id, v_domain
  from public.projects p
  where p.public_key = p_public_key and p.platform = 'Web';

  if not found or v_domain is null then
    return false; -- Website domain is required to enable event ingestion.
  end if;

  v_expected_host := lower(split_part(split_part(
    regexp_replace(trim(v_domain), '^https?://', '', 'i'),
    '/', 1), ':', 1));

  if v_expected_host = '' or v_expected_host <> p_origin_host then
    return false;
  end if;

  -- Serialise this project's inserts to enforce the small per-project cap.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(v_project_id::text));
  select count(*) into v_recent from (
    select 1 from public.form_events
    where project_id = v_project_id
      and created_at >= pg_catalog.now() - interval '1 minute'
    limit 120
  ) recent;
  if v_recent >= 120 then return false; end if;

  insert into public.form_events(project_id, form_key, event_type)
  values (v_project_id, p_form_key, p_event_type);
  return true;
end;
$$;

revoke all on function public.record_form_event(text,text,text,text) from public;
grant execute on function public.record_form_event(text,text,text,text) to anon, authenticated;

-- Only authenticated project owners can request aggregate event counts.
create or replace function public.get_form_event_counts(p_days integer default 7)
returns table(
  project_id uuid,
  project_name text,
  form_key text,
  event_type text,
  event_day date,
  event_count bigint
)
language sql stable security invoker
set search_path = ''
as $$
  select e.project_id, p.name::text, e.form_key, e.event_type,
    (e.created_at at time zone 'UTC')::date as event_day,
    count(*)::bigint
  from public.form_events e
  join public.projects p on p.id = e.project_id
  where p.user_id = (select auth.uid())
    and e.created_at >= ((pg_catalog.date_trunc('day', pg_catalog.now() at time zone 'UTC')
      - ((least(greatest(coalesce(p_days,7),1),30) - 1) * interval '1 day')) at time zone 'UTC')
  group by e.project_id, p.name, e.form_key, e.event_type, (e.created_at at time zone 'UTC')::date
  order by event_day asc;
$$;

revoke all on function public.get_form_event_counts(integer) from public, anon;
grant execute on function public.get_form_event_counts(integer) to authenticated;

comment on table public.form_events is
  'Metadata-only event counts. No form values, cookies, sessions, IPs, or visitor IDs.';
