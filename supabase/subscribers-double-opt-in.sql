-- Double opt-in for Perspectives briefings
-- Run this entire file in Supabase → SQL Editor
-- Safe to re-run (uses IF NOT EXISTS / OR REPLACE)

-- 1) Status columns
alter table public.subscribers
  add column if not exists status text;

alter table public.subscribers
  add column if not exists confirmed_at timestamptz;

-- Backfill once: existing rows (NULL status) become confirmed.
-- Do NOT flip rows that are already explicitly 'pending'.
update public.subscribers
set
  status = 'confirmed',
  confirmed_at = coalesce(confirmed_at, created_at)
where status is null
   or status = '';

-- Enforce status going forward
alter table public.subscribers
  alter column status set default 'pending';

alter table public.subscribers
  alter column status set not null;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'subscribers_status_check'
  ) then
    alter table public.subscribers
      add constraint subscribers_status_check
      check (status in ('pending', 'confirmed'));
  end if;
end $$;

create index if not exists subscribers_status_idx
  on public.subscribers (status);

-- 2) Public subscribe helper (no SELECT needed for anon)
create or replace function public.request_subscribe(p_email text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text := lower(trim(p_email));
  v_status text;
begin
  if v_email is null or v_email = '' then
    return 'invalid';
  end if;

  select s.status into v_status
  from public.subscribers s
  where s.email = v_email;

  if found then
    if v_status = 'confirmed' then
      return 'already_confirmed';
    end if;
    return 'already_pending';
  end if;

  insert into public.subscribers (email, status)
  values (v_email, 'pending');

  return 'created';
end;
$$;

revoke all on function public.request_subscribe(text) from public;
grant execute on function public.request_subscribe(text) to anon, authenticated;

-- 3) Confirm helper (used by /api/confirm-subscribe)
create or replace function public.confirm_subscriber_email(p_email text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text := lower(trim(p_email));
  v_status text;
begin
  if v_email is null or v_email = '' then
    return 'invalid';
  end if;

  select s.status into v_status
  from public.subscribers s
  where s.email = v_email;

  if not found then
    return 'missing';
  end if;

  if v_status = 'confirmed' then
    return 'already_confirmed';
  end if;

  update public.subscribers
  set
    status = 'confirmed',
    confirmed_at = now()
  where email = v_email;

  return 'confirmed';
end;
$$;

revoke all on function public.confirm_subscriber_email(text) from public;
grant execute on function public.confirm_subscriber_email(text) to anon, authenticated;

-- Keep unsubscribe working
create or replace function public.unsubscribe_email(p_email text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.subscribers
  where email = lower(trim(p_email));
end;
$$;

revoke all on function public.unsubscribe_email(text) from public;
grant execute on function public.unsubscribe_email(text) to anon, authenticated;
