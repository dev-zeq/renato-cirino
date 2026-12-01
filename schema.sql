-- Execute somente em um projeto Supabase dedicado ao portfólio.
-- As contas Auth são criadas no painel do Supabase; cadastre os UUIDs
-- de Ezequiel e Bruna em site_admins antes de habilitar o painel.
create table public.site_admins (user_id uuid primary key references auth.users(id) on delete cascade);
create table public.site_profile (
 id integer primary key default 1 check (id = 1), name text not null, eyebrow text not null,
 headline text not null, intro text not null, instagram text not null, hero_image text not null
);
create table public.race_results (
 id uuid primary key default gen_random_uuid(), year integer not null check(year between 1900 and 2100),
 event text not null, distance text not null, time text not null, position text not null, published boolean not null default false
);
create index race_results_public_order on public.race_results(published,year desc);
create table public.gallery_items (
 id uuid primary key default gen_random_uuid(), image_url text not null, caption text not null,
 sort_order integer not null default 0, published boolean not null default false
);
create index gallery_items_public_order on public.gallery_items(published,sort_order);
create table public.partners (
 id uuid primary key default gen_random_uuid(), name text not null, description text not null default '',
 sort_order integer not null default 0, published boolean not null default false
);
create index partners_public_order on public.partners(published,sort_order);
alter table public.site_admins enable row level security;
alter table public.site_profile enable row level security;
alter table public.race_results enable row level security;
alter table public.gallery_items enable row level security;
alter table public.partners enable row level security;
revoke all on public.site_admins from anon, authenticated;
grant select on public.site_admins to authenticated;
create policy "Admins can see their own membership" on public.site_admins for select to authenticated using (user_id = (select auth.uid()));
grant select on public.site_profile,public.race_results,public.gallery_items,public.partners to anon,authenticated;
grant insert,update,delete on public.site_profile,public.race_results,public.gallery_items,public.partners to authenticated;
create policy "Public profile" on public.site_profile for select to anon,authenticated using (true);
create policy "Public results" on public.race_results for select to anon,authenticated using (published);
create policy "Public gallery" on public.gallery_items for select to anon,authenticated using (published);
create policy "Public partners" on public.partners for select to anon,authenticated using (published);
create policy "Admin profile" on public.site_profile for all to authenticated using (exists (select 1 from public.site_admins where user_id=(select auth.uid()))) with check (exists (select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Admin results" on public.race_results for all to authenticated using (exists (select 1 from public.site_admins where user_id=(select auth.uid()))) with check (exists (select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Admin gallery" on public.gallery_items for all to authenticated using (exists (select 1 from public.site_admins where user_id=(select auth.uid()))) with check (exists (select 1 from public.site_admins where user_id=(select auth.uid())));
create policy "Admin partners" on public.partners for all to authenticated using (exists (select 1 from public.site_admins where user_id=(select auth.uid()))) with check (exists (select 1 from public.site_admins where user_id=(select auth.uid())));
insert into public.site_profile(id,name,eyebrow,headline,intro,instagram,hero_image) values (1,'Renato Cirino','Maratonista · Itapema / SC','A história se constrói no caminho.','Renato Ferreira Cirino é maratonista de Itapema, em Santa Catarina. Sua trajetória reúne resultados em corridas de rua e nos 42 quilômetros da Rio do Rastro Marathon.','https://www.instagram.com/atletarenatocirino/','/assets/images/renato-correndo-roda-gigante.jpg');
insert into public.race_results(year,event,distance,time,position,published) values
 (2026,'Rio do Rastro Marathon','42 km','3h14min10s','1º lugar',true),
 (2026,'Desafio Beto Carrero','10 km','33min57s','1º lugar',true),
 (2026,'Meia Maratona Internacional de Navegantes','21 km','1h10min27s','2º lugar',true),
 (2025,'Rio do Rastro Marathon','42 km','3h13min52s','1º lugar',true),
 (2024,'Meia Maratona de Pomerode','21 km','1h09min28s','4º lugar',true),
 (2024,'Maratona de Blumenau','42 km','2h33min37s','4º lugar',true),
 (2023,'SC21K','15 km','51min13s','2º lugar',true);
insert into public.gallery_items(image_url,caption,sort_order,published) values
 ('/assets/images/renato-correndo-uniforme-fibra.jpg','Em movimento',1,true),
 ('/assets/images/renato-correndo-perfil.jpg','Foco no caminho',2,true),
 ('/assets/images/renato-correndo-chuva.jpg','Na chuva',3,true),
 ('/assets/images/renato-rio-do-rastro-campeao.jpg','Rio do Rastro Marathon',4,true),
 ('/assets/images/renato-correndo-ezequiel-gimbal.jpg','Bastidores em movimento',5,true),
 ('/assets/images/renato-bastidores-gravacao.jpg','Além da chegada',6,true);
