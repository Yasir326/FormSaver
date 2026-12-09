-- Public project identifier for embedding the FormSaver website loader.
-- It is not a secret and does not authorise access to customer data.
alter table public.projects add column if not exists public_key text;

update public.projects
set public_key = 'fs_pk_' || replace(gen_random_uuid()::text, '-', '')
where public_key is null;

alter table public.projects
  alter column public_key set default ('fs_pk_' || replace(gen_random_uuid()::text, '-', ''));
alter table public.projects
  alter column public_key set not null;

create unique index if not exists projects_public_key_unique_idx
  on public.projects (public_key);

comment on column public.projects.public_key is
  'Public project identifier, not an authentication credential.';
