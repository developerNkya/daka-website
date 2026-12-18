create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.career_opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 160),
  slug text not null unique check (char_length(slug) <= 100 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  department text not null check (char_length(btrim(department)) between 1 and 160),
  location text not null check (char_length(btrim(location)) between 1 and 160),
  employment_type text not null check (employment_type in ('Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary', 'Volunteer')),
  short_description text not null check (char_length(btrim(short_description)) between 1 and 400),
  description text not null check (char_length(btrim(description)) between 1 and 12000),
  responsibilities text not null default '' check (char_length(responsibilities) <= 12000),
  qualifications text not null default '' check (char_length(qualifications) <= 12000),
  requirements text not null default '' check (char_length(requirements) <= 12000),
  application_url text check (
    char_length(application_url) <= 2048
    and application_url ~ '^https://[^[:space:]/@?#]+([/?#][^[:space:]]*)?$'
  ),
  application_instructions text not null default '' check (char_length(application_instructions) <= 12000),
  application_deadline date,
  status text not null default 'draft' check (status in ('draft', 'published', 'closed', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (status <> 'published' or published_at is not null)
);

create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(btrim(full_name)) between 2 and 120),
  email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  phone text check (char_length(phone) between 1 and 40 and phone ~ '^[-+0-9().[:space:]]+$'),
  subject text not null check (subject in ('General Enquiries', 'Business Partnerships', 'Financial Hub', 'Careers', 'Technology Solutions')),
  message text not null check (char_length(btrim(message)) between 10 and 3000),
  consent boolean not null check (consent),
  status text not null default 'new' check (status in ('new', 'read', 'resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index career_status_created_idx on public.career_opportunities(status, created_at desc);
create index career_public_idx on public.career_opportunities(published_at desc, id) include (application_deadline) where status = 'published';
create index enquiry_created_idx on public.contact_enquiries(created_at desc);
create index enquiry_subject_created_idx on public.contact_enquiries(subject, created_at desc);
create index enquiry_status_idx on public.contact_enquiries(status);

create function private.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create function private.set_publication_time() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.status = 'published' then
    if TG_OP = 'INSERT' or old.status <> 'published' then
      new.published_at := now();
    else
      new.published_at := old.published_at;
    end if;
  elsif TG_OP = 'UPDATE' then
    new.published_at := old.published_at;
  else
    new.published_at := null;
  end if;
  return new;
end;
$$;

create trigger profiles_updated before update on public.profiles for each row execute function private.touch_updated_at();
create trigger careers_updated before update on public.career_opportunities for each row execute function private.touch_updated_at();
create trigger enquiries_updated before update on public.contact_enquiries for each row execute function private.touch_updated_at();
create trigger careers_publication before insert or update on public.career_opportunities for each row execute function private.set_publication_time();

create function public.is_daka_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;

alter table public.profiles enable row level security;
alter table public.career_opportunities enable row level security;
alter table public.contact_enquiries enable row level security;

revoke all on public.profiles, public.career_opportunities, public.contact_enquiries from public, anon, authenticated;
revoke all on function public.is_daka_admin() from public, anon, authenticated;
grant execute on function public.is_daka_admin() to authenticated;
grant select on public.profiles to authenticated;
grant select on public.career_opportunities to anon, authenticated;
grant insert, update, delete on public.career_opportunities to authenticated;
grant select on public.contact_enquiries to authenticated;
grant update (status) on public.contact_enquiries to authenticated;

create policy profiles_self on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy careers_public on public.career_opportunities for select to anon, authenticated using (
  status = 'published' and published_at <= now()
  and (application_deadline is null or application_deadline >= (now() at time zone 'Africa/Dar_es_Salaam')::date)
);
create policy careers_admin on public.career_opportunities for all to authenticated
  using ((select public.is_daka_admin())) with check ((select public.is_daka_admin()));
create policy enquiries_admin_read on public.contact_enquiries for select to authenticated
  using ((select public.is_daka_admin()));
create policy enquiries_admin_update on public.contact_enquiries for update to authenticated
  using ((select public.is_daka_admin())) with check ((select public.is_daka_admin()));

create table private.contact_rate_limits (
  bucket timestamptz not null,
  key text not null,
  attempts integer not null check (attempts > 0),
  primary key (bucket, key)
);

create function public.submit_daka_enquiry(
  p_id uuid, p_full_name text, p_email text, p_phone text, p_subject text,
  p_message text, p_consent boolean, p_email_hash text, p_network_hash text
) returns void language plpgsql security definer set search_path = '' as $$
declare
  current_hour timestamptz := date_trunc('hour', now());
  limit_key text;
  max_attempts integer;
  current_attempts integer;
begin
  if p_email_hash is null or p_email_hash !~ '^[a-f0-9]{64}$'
    or (p_network_hash is not null and p_network_hash !~ '^[a-f0-9]{64}$') then
    raise exception 'Invalid rate key' using errcode = '22023';
  end if;

  -- Identical retries reuse the committed enquiry. Different content requires a new ID.
  insert into public.contact_enquiries(id, full_name, email, phone, subject, message, consent)
    values (p_id, btrim(p_full_name), lower(btrim(p_email)), nullif(btrim(p_phone), ''), p_subject, btrim(p_message), p_consent)
    on conflict (id) do nothing;
  if not found then
    if exists (
      select 1 from public.contact_enquiries
      where id = p_id and full_name = btrim(p_full_name) and email = lower(btrim(p_email))
        and phone is not distinct from nullif(btrim(p_phone), '') and subject = p_subject
        and message = btrim(p_message) and consent = p_consent
    ) then
      return;
    end if;
    raise exception 'Enquiry identifier already used' using errcode = '23505';
  end if;

  -- Take locks in a consistent order. A rejected submission rolls back all counters.
  for limit_key, max_attempts in
    select item.key, item.cap from (values
      ('global', 120),
      ('email:' || p_email_hash, 3),
      ('network:' || p_network_hash, 10)
    ) item(key, cap) where item.key is not null order by item.key
  loop
    insert into private.contact_rate_limits as bucket (bucket, key, attempts)
      values (current_hour, limit_key, 1)
      on conflict (bucket, key) do update set attempts = bucket.attempts + 1
      returning attempts into current_attempts;
    if current_attempts > max_attempts then
      raise exception 'Enquiry rate limit reached' using errcode = 'PT429';
    end if;
  end loop;

  delete from private.contact_rate_limits where bucket < current_hour - interval '24 hours';
end;
$$;

revoke all on function public.submit_daka_enquiry(uuid, text, text, text, text, text, boolean, text, text) from public, anon, authenticated;
grant execute on function public.submit_daka_enquiry(uuid, text, text, text, text, text, boolean, text, text) to service_role;
