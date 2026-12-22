create table if not exists portfolio_entries(id text primary key, doc text, bin text, mime text);
create table if not exists portfolio_messages(id text primary key, doc text not null, created bigint not null);
create table if not exists portfolio_limits(id text primary key, hits integer not null, expires bigint not null);
alter table portfolio_entries enable row level security;
alter table portfolio_messages enable row level security;
alter table portfolio_limits enable row level security;
revoke all on portfolio_entries,portfolio_messages,portfolio_limits from public,anon,authenticated;
