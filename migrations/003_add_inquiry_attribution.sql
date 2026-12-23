alter table inquiries add column if not exists utm_source text not null default '';
alter table inquiries add column if not exists utm_medium text not null default '';
alter table inquiries add column if not exists utm_campaign text not null default '';
alter table inquiries add column if not exists tag text not null default 'M26L5PlayaEncanto';
