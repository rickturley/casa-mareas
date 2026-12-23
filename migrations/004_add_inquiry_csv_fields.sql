alter table inquiries add column if not exists first_name text not null default '';
alter table inquiries add column if not exists last_name text not null default '';
alter table inquiries add column if not exists tags text not null default 'M26L5PlayaEncanto';
alter table inquiries add column if not exists source text not null default 'Casa Mareas';
alter table inquiries add column if not exists assigned_agent text not null default 'Rick Turley';
alter table inquiries add column if not exists notes_background text not null default '';
