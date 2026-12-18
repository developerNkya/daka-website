-- Run against a local Supabase database after applying migrations.
-- The transaction leaves the database unchanged.
begin;

insert into auth.users (id, email) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'policy-admin@example.test'),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'policy-member@example.test');
insert into public.profiles (id, role) values ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'admin');

insert into public.career_opportunities
  (title, slug, department, location, employment_type, short_description, description, status, application_deadline)
values
  ('Open role', 'policy-open', 'Trade', 'Dar es Salaam', 'Full-time', 'Summary', 'Description', 'published', (now() at time zone 'Africa/Dar_es_Salaam')::date),
  ('Expired role', 'policy-expired', 'Trade', 'Dar es Salaam', 'Full-time', 'Summary', 'Description', 'published', (now() at time zone 'Africa/Dar_es_Salaam')::date - 1),
  ('Draft role', 'policy-draft', 'Trade', 'Dar es Salaam', 'Full-time', 'Summary', 'Description', 'draft', null),
  ('Closed role', 'policy-closed', 'Trade', 'Dar es Salaam', 'Full-time', 'Summary', 'Description', 'closed', null),
  ('Archived role', 'policy-archived', 'Trade', 'Dar es Salaam', 'Full-time', 'Summary', 'Description', 'archived', null);

set local role service_role;
do $$
begin
  perform public.submit_daka_enquiry('cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'Policy Test', 'policy@example.test', '', 'Careers',
    'Testing the enquiry system.', true, repeat('a', 64), repeat('b', 64));
  perform public.submit_daka_enquiry('cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'Policy Test', 'policy@example.test', '', 'Careers',
    'Testing the enquiry system.', true, repeat('a', 64), repeat('b', 64));
  for i in 1..2 loop
    perform public.submit_daka_enquiry(gen_random_uuid(), 'Policy Test', 'policy@example.test', '', 'Careers',
      'Testing the enquiry system.', true, repeat('a', 64), repeat('b', 64));
  end loop;
  begin
    perform public.submit_daka_enquiry(gen_random_uuid(), 'Policy Test', 'policy@example.test', '', 'Careers',
      'Testing the enquiry system.', true, repeat('a', 64), repeat('b', 64));
    raise exception 'Expected rate limit';
  exception when sqlstate 'PT429' then null;
  end;
end;
$$;
reset role;

set local role anon;
do $$
begin
  if (select array_agg(slug) from public.career_opportunities where slug like 'policy-%') is distinct from array['policy-open']::text[] then
    raise exception 'Anonymous users should see exactly one eligible career';
  end if;
  begin
    perform id from public.contact_enquiries;
    raise exception 'Anonymous users can read contact enquiries';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.submit_daka_enquiry(gen_random_uuid(), 'Policy Test', 'public@example.test', '', 'Careers',
      'Testing the enquiry system.', true, repeat('c', 64), null);
    raise exception 'Anonymous users can bypass the Edge Function';
  exception when insufficient_privilege then null;
  end;
end;
$$;
reset role;

set local role authenticated;
select set_config('request.jwt.claim.sub', 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', true);
do $$
begin
  if public.is_daka_admin() or (select count(*) from public.contact_enquiries) <> 0 then
    raise exception 'A non-admin authenticated user can access a protected resource';
  end if;
  if (select count(*) from public.career_opportunities where slug like 'policy-%') <> 1 then
    raise exception 'A non-admin authenticated user can read unpublished jobs';
  end if;
  begin
    insert into public.profiles(id, role) values (auth.uid(), 'admin');
    raise exception 'A non-admin user can promote their account';
  exception when insufficient_privilege then null;
  end;
  update public.career_opportunities set status = 'published' where slug = 'policy-draft';
  if found then raise exception 'A non-admin user can edit jobs'; end if;
end;
$$;

select set_config('request.jwt.claim.sub', 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', true);
do $$
begin
  if not public.is_daka_admin() or (select count(*) from public.career_opportunities where slug like 'policy-%') <> 5 then
    raise exception 'Admin cannot review job drafts or history';
  end if;
  if (select count(*) from public.contact_enquiries where email = 'policy@example.test') <> 3 then
    raise exception 'Rate limiting did not protect enquiry insertion';
  end if;
  update public.contact_enquiries set status = 'resolved' where email = 'policy@example.test';
  if not found then raise exception 'Admin cannot resolve enquiries'; end if;
  begin
    update public.contact_enquiries set message = 'altered' where email = 'policy@example.test';
    raise exception 'Admin UI permission permits changing submitted content';
  exception when insufficient_privilege then null;
  end;
  update public.career_opportunities set status = 'published' where slug = 'policy-draft';
  if not exists (select 1 from public.career_opportunities where slug = 'policy-draft' and published_at is not null) then
    raise exception 'Publication timestamp was not assigned';
  end if;
end;
$$;

rollback;
