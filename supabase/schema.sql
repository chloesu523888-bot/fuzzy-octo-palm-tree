-- Run once in Supabase SQL Editor. Enable Authentication > Anonymous sign-ins.
-- No email, phone, location, PIN, writing canvas, or journal is stored here.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 nickname text not null check(char_length(nickname) between 1 and 16),
 partner_id text not null check(partner_id in ('lili','tuan','popo','momo','nono','kaka')),
 learning_summary jsonb not null default '{}'::jsonb
);
create table if not exists public.groups (
 id uuid primary key default gen_random_uuid(),
 code text unique not null check(code ~ '^[A-Z0-9]{6}$'),
 owner_id uuid not null references public.profiles(id) on delete cascade
);
create table if not exists public.group_members (
 group_id uuid references public.groups(id) on delete cascade,
 profile_id uuid references public.profiles(id) on delete cascade,
 primary key(group_id,profile_id)
);
create table if not exists public.weekly_scores (
 profile_id uuid references public.profiles(id) on delete cascade,
 week_start date not null,
 score integer not null default 0 check(score between 0 and 10000),
 primary key(profile_id,week_start)
);
create index if not exists member_profile_idx on public.group_members(profile_id);
alter table public.profiles enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.weekly_scores enable row level security;
-- Direct table access is own-row-only; group reads use narrow authenticated RPCs.
create policy "own profile read" on public.profiles for select to authenticated using(id=auth.uid());
create policy "own profile insert" on public.profiles for insert to authenticated with check(id=auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid());
create policy "own membership read" on public.group_members for select to authenticated using(profile_id=auth.uid());
create policy "member group read" on public.groups for select to authenticated using(exists(select 1 from public.group_members where group_id=groups.id and profile_id=auth.uid()));
create policy "own score read" on public.weekly_scores for select to authenticated using(profile_id=auth.uid());
create policy "own score insert" on public.weekly_scores for insert to authenticated with check(profile_id=auth.uid());
create policy "own score update" on public.weekly_scores for update to authenticated using(profile_id=auth.uid()) with check(profile_id=auth.uid());
create or replace function public.create_friend_group(group_code text) returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare new_id uuid;
begin
 if auth.uid() is null then raise exception 'Sign in anonymously first'; end if;
 if group_code !~ '^[A-Z0-9]{6}$' then raise exception 'Invalid code'; end if;
 if (select count(*) from public.groups where owner_id=auth.uid())>=3 then raise exception 'Group limit'; end if;
 insert into public.groups(code,owner_id) values(group_code,auth.uid()) returning id into new_id;
 insert into public.group_members(group_id,profile_id) values(new_id,auth.uid());
 return new_id;
end $$;
create or replace function public.join_friend_group(group_code text) returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare found_id uuid;
begin
 if auth.uid() is null then raise exception 'Sign in anonymously first'; end if;
 if group_code !~ '^[A-Z0-9]{6}$' then raise exception 'Invalid code'; end if;
 select id into found_id from public.groups where code=group_code;
 if found_id is null then raise exception 'Group unavailable'; end if;
 if (select count(*) from public.group_members where group_id=found_id)>=20 then raise exception 'Group full'; end if;
 if (select count(*) from public.group_members where profile_id=auth.uid())>=5 then raise exception 'Membership limit'; end if;
 insert into public.group_members(group_id,profile_id) values(found_id,auth.uid()) on conflict do nothing;
 return found_id;
end $$;
create or replace function public.friend_leaderboard(target_group uuid,target_week date)
 returns table(id uuid,nickname text,partner_id text,score integer)
 language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if auth.uid() is null or not exists(select 1 from public.group_members m where m.group_id=target_group and m.profile_id=auth.uid()) then raise exception 'Members only'; end if;
 return query select p.id,p.nickname,p.partner_id,coalesce(w.score,0) from public.group_members m join public.profiles p on p.id=m.profile_id left join public.weekly_scores w on w.profile_id=p.id and w.week_start=target_week where m.group_id=target_group order by coalesce(w.score,0) desc;
end $$;
revoke all on function public.create_friend_group(text) from public;
revoke all on function public.join_friend_group(text) from public;
revoke all on function public.friend_leaderboard(uuid,date) from public;
grant execute on function public.create_friend_group(text) to authenticated;
grant execute on function public.join_friend_group(text) to authenticated;
grant execute on function public.friend_leaderboard(uuid,date) to authenticated;
