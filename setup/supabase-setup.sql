-- ============================================================================
--  Computer Department · Activities system — database setup (Supabase)
--  Run this ONCE in Supabase → SQL Editor → New query → paste → Run.
--  Safe to run again: it only creates what is missing.
-- ============================================================================

-- ── 1. Staff list (who can log in and what they can do) ─────────────────────
--   role 'admin'       → review, edit, publish, delete, reports
--   role 'coordinator' → submit activities, see own submissions, reports
create table if not exists public.staff (
  email      text primary key,
  name       text not null,
  role       text not null check (role in ('admin', 'coordinator')),
  created_at timestamptz not null default now()
);

create or replace function public.staff_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.staff where lower(email) = lower(auth.jwt() ->> 'email')
$$;
create or replace function public.is_staff() returns boolean
language sql stable as $$ select public.staff_role() is not null $$;
create or replace function public.is_admin() returns boolean
language sql stable as $$ select coalesce(public.staff_role() = 'admin', false) $$;

-- ── 2. Activities ────────────────────────────────────────────────────────────
create table if not exists public.activities (
  id               uuid primary key default gen_random_uuid(),
  title            text not null check (char_length(title) between 3 and 200),
  category         text not null,
  date_from        date not null,
  date_to          date not null,
  venue            text not null,
  organised_by     text,
  resource_person  text,
  audience         text,
  students_count   int check (students_count is null or students_count >= 0),
  staff_count      int check (staff_count is null or staff_count >= 0),
  coordinator      text,
  description      text not null,
  outcome          text,
  photos           jsonb not null default '[]'::jsonb,   -- [{ "path": "...", "caption": "..." }]  (public bucket)
  docs             jsonb not null default '[]'::jsonb,   -- [{ "path": "...", "name": "..." }]     (private bucket)
  links            jsonb not null default '[]'::jsonb,   -- [{ "label": "...", "url": "..." }]
  visibility       text not null default 'public'  check (visibility in ('public', 'internal')),
  status           text not null default 'pending' check (status in ('pending', 'published', 'rejected')),
  review_note      text,
  created_by       uuid default auth.uid(),
  created_by_email text default (auth.jwt() ->> 'email'),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  published_at     timestamptz,
  constraint dates_in_order check (date_to >= date_from)
);
create index if not exists activities_dates_idx on public.activities (date_from desc);

create or replace function public.activities_touch() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  if new.status = 'published' and (tg_op = 'INSERT' or old.status is distinct from 'published') then
    new.published_at := now();
  end if;
  return new;
end $$;
drop trigger if exists activities_touch on public.activities;
create trigger activities_touch before insert or update on public.activities
  for each row execute function public.activities_touch();

-- ── 3. Prize winners (full details stay private; public sees name + class) ──
create table if not exists public.winners (
  id           uuid primary key default gen_random_uuid(),
  activity_id  uuid not null references public.activities (id) on delete cascade,
  student_name text not null,
  class        text,
  roll_no      text,
  phone        text,
  event        text,
  prize        text not null,
  sort         int not null default 0
);
create index if not exists winners_activity_idx on public.winners (activity_id);

-- ── 4. Row-level security ───────────────────────────────────────────────────
alter table public.staff      enable row level security;
alter table public.activities enable row level security;
alter table public.winners    enable row level security;
revoke all on public.staff, public.activities, public.winners from anon;

drop policy if exists staff_read  on public.staff;
drop policy if exists staff_admin on public.staff;
create policy staff_read  on public.staff for select to authenticated using (public.is_staff());
create policy staff_admin on public.staff for all    to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists act_read   on public.activities;
drop policy if exists act_insert on public.activities;
drop policy if exists act_update on public.activities;
drop policy if exists act_delete on public.activities;
create policy act_read on public.activities for select to authenticated
  using (public.is_staff());
create policy act_insert on public.activities for insert to authenticated
  with check (public.is_staff() and created_by = auth.uid() and (public.is_admin() or status = 'pending'));
create policy act_update on public.activities for update to authenticated
  using (public.is_admin() or (created_by = auth.uid() and status in ('pending', 'rejected')))
  with check (public.is_admin() or (created_by = auth.uid() and status = 'pending'));
create policy act_delete on public.activities for delete to authenticated
  using (public.is_admin() or (created_by = auth.uid() and status = 'pending'));

drop policy if exists win_read  on public.winners;
drop policy if exists win_write on public.winners;
create policy win_read on public.winners for select to authenticated using (public.is_staff());
create policy win_write on public.winners for all to authenticated
  using (public.is_admin() or exists (select 1 from public.activities a
         where a.id = activity_id and a.created_by = auth.uid() and a.status in ('pending', 'rejected')))
  with check (public.is_admin() or exists (select 1 from public.activities a
         where a.id = activity_id and a.created_by = auth.uid() and a.status = 'pending'));

-- ── 5. Public views (what the website shows to everyone) ────────────────────
create or replace view public.public_activities as
  select id, title, category, date_from, date_to, venue, organised_by, resource_person,
         audience, students_count, staff_count, description, outcome, photos, links, published_at
  from public.activities
  where status = 'published' and visibility = 'public';

create or replace view public.public_winners as
  select w.activity_id, w.student_name, w.class, w.event, w.prize, w.sort
  from public.winners w join public.activities a on a.id = w.activity_id
  where a.status = 'published' and a.visibility = 'public';

grant select on public.public_activities, public.public_winners to anon, authenticated;

-- ── 6. File storage ─────────────────────────────────────────────────────────
--   activity-photos : public (shown on the website), max 5 MB each
--   activity-docs   : PRIVATE (circulars, attendance, certificates), staff only
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('activity-photos', 'activity-photos', true,  5242880,  array['image/jpeg', 'image/png', 'image/webp']),
  ('activity-docs',   'activity-docs',   false, 10485760, array['application/pdf', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

drop policy if exists "staff upload activity files" on storage.objects;
drop policy if exists "staff read activity docs"    on storage.objects;
drop policy if exists "admin delete activity files" on storage.objects;
create policy "staff upload activity files" on storage.objects for insert to authenticated
  with check (bucket_id in ('activity-photos', 'activity-docs') and public.is_staff());
create policy "staff read activity docs" on storage.objects for select to authenticated
  using (bucket_id = 'activity-docs' and public.is_staff());
create policy "admin delete activity files" on storage.objects for delete to authenticated
  using (bucket_id in ('activity-photos', 'activity-docs') and public.is_admin());

-- ── 7. Add yourself as the first admin (change the email and name) ──────────
-- insert into public.staff (email, name, role) values
--   ('hodcomputer@rkmshome.org', 'Dhilipkumaar D', 'admin')
-- on conflict (email) do update set role = excluded.role, name = excluded.name;
