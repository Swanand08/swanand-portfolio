-- Run as migration owner on a fresh Supabase database. Provision the role
-- password separately over a verified TLS connection.
do $$
begin
  if not exists (select 1 from pg_roles where rolname='portfolio_server') then
    create role portfolio_server login noinherit;
  end if;
end $$;
grant usage on schema public to portfolio_server;
grant select,insert,update,delete on portfolio_entries,portfolio_messages,portfolio_limits to portfolio_server;
drop policy if exists owner_server on portfolio_entries;
create policy owner_server on portfolio_entries for all to portfolio_server using (true) with check (true);
drop policy if exists owner_server on portfolio_messages;
create policy owner_server on portfolio_messages for all to portfolio_server using (true) with check (true);
drop policy if exists owner_server on portfolio_limits;
create policy owner_server on portfolio_limits for all to portfolio_server using (true) with check (true);
