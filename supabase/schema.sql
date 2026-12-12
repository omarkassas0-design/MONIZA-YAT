-- MONIZA YACHT CMS — run once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.site_settings(
 id integer primary key default 1 check(id=1),
 yacht_name text not null default 'POSITIVE YACHT', tagline text, description text,
 hero_image text, hero_video text, capacity integer default 12, length text,
 cabins integer default 1, crew integer default 2, location_name text,
 maps_url text, phone text, email text, whatsapp text, instagram text,
 facebook text, tiktok text, youtube text, address_note text,
 updated_at timestamptz not null default now()
);
create table if not exists public.packages(
 id uuid primary key default gen_random_uuid(), title_en text not null, title_tr text not null,
 description_en text default '', description_tr text default '', category_en text default '',
 category_tr text default '', duration text default '', price text default 'On request',
 image text default '', featured boolean default false, active boolean default true,
 sort_order integer default 0, created_at timestamptz default now()
);
create table if not exists public.services(
 id uuid primary key default gen_random_uuid(), title_en text not null, title_tr text not null,
 description_en text default '', description_tr text default '', image text default '',
 active boolean default true, sort_order integer default 0, created_at timestamptz default now()
);
create table if not exists public.occasions(
 id uuid primary key default gen_random_uuid(), title_en text not null, title_tr text not null,
 description_en text default '', description_tr text default '', image text default '',
 active boolean default true, sort_order integer default 0, created_at timestamptz default now()
);
create table if not exists public.addons(
 id uuid primary key default gen_random_uuid(), title_en text not null, title_tr text not null,
 description_en text default '', description_tr text default '', price text default 'On request',
 image text default '', active boolean default true, sort_order integer default 0, created_at timestamptz default now()
);
create table if not exists public.gallery(
 id uuid primary key default gen_random_uuid(), image_url text not null, caption_en text default '',
 caption_tr text default '', sort_order integer default 0, active boolean default true,
 created_at timestamptz default now()
);
create table if not exists public.testimonials(
 id uuid primary key default gen_random_uuid(), customer_name text not null,
 quote_en text default '', quote_tr text default '', rating integer default 5 check(rating between 1 and 5),
 active boolean default true, sort_order integer default 0, created_at timestamptz default now()
);
create table if not exists public.reservations(
 id uuid primary key default gen_random_uuid(), name text not null, email text not null,
 phone text not null, preferred_date date, preferred_time text, guests integer not null default 1,
 occasion text, package_id uuid references public.packages(id) on delete set null,
 package_name text, addons text[] default '{}', message text, status text not null default 'new'
 check(status in ('new','contacted','confirmed','completed','cancelled')),
 created_at timestamptz not null default now()
);

-- Public content can be read; only trusted admin users can mutate CMS data.
do $$ declare t text; begin
 foreach t in array array['site_settings','packages','services','occasions','addons','gallery','testimonials','reservations'] loop
  execute format('alter table public.%I enable row level security',t);
 end loop;
end $$;

drop policy if exists "public settings read" on public.site_settings;
create policy "public settings read" on public.site_settings for select using(true);
drop policy if exists "admin settings write" on public.site_settings;
create policy "admin settings write" on public.site_settings for all to authenticated
 using((auth.jwt()->'app_metadata'->>'role')='admin')
 with check((auth.jwt()->'app_metadata'->>'role')='admin');

do $$ declare t text; begin
 foreach t in array array['packages','services','occasions','addons','gallery','testimonials'] loop
  execute format('drop policy if exists "public active read" on public.%I',t);
  execute format('create policy "public active read" on public.%I for select using(active=true)',t);
  execute format('drop policy if exists "admin manage content" on public.%I',t);
  execute format('create policy "admin manage content" on public.%I for all to authenticated using((auth.jwt()->''app_metadata''->>''role'')=''admin'') with check((auth.jwt()->''app_metadata''->>''role'')=''admin'')',t);
 end loop;
end $$;

drop policy if exists "public create enquiry" on public.reservations;
create policy "public create enquiry" on public.reservations for insert to anon,authenticated
 with check(status='new' and guests between 1 and 100 and length(name) between 2 and 120 and length(email) between 5 and 254);
drop policy if exists "admin read enquiries" on public.reservations;
create policy "admin read enquiries" on public.reservations for select to authenticated using((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "admin update enquiries" on public.reservations;
create policy "admin update enquiries" on public.reservations for update to authenticated
 using((auth.jwt()->'app_metadata'->>'role')='admin') with check((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "admin delete enquiries" on public.reservations;
create policy "admin delete enquiries" on public.reservations for delete to authenticated using((auth.jwt()->'app_metadata'->>'role')='admin');

-- Public image bucket. Upload/update/delete is admin-only.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('moniza-media','moniza-media',true,10485760,array['image/jpeg','image/png','image/webp'])
on conflict(id) do nothing;
drop policy if exists "public view moniza media" on storage.objects;
create policy "public view moniza media" on storage.objects for select using(bucket_id='moniza-media');
drop policy if exists "admin upload moniza media" on storage.objects;
create policy "admin upload moniza media" on storage.objects for insert to authenticated
 with check(bucket_id='moniza-media' and (auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "admin update moniza media" on storage.objects;
create policy "admin update moniza media" on storage.objects for update to authenticated
 using(bucket_id='moniza-media' and (auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "admin delete moniza media" on storage.objects;
create policy "admin delete moniza media" on storage.objects for delete to authenticated
 using(bucket_id='moniza-media' and (auth.jwt()->'app_metadata'->>'role')='admin');

insert into public.site_settings(id,yacht_name,tagline,description,hero_image,capacity,cabins,crew,location_name,maps_url)
values(1,'MONIZA YACHT','A private world on the water','Discover Istanbul from the Bosphorus aboard MONIZA.','https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=2200&q=90',12,1,2,'Istanbul, Türkiye','https://www.google.com/maps/search/?api=1&query=Bosphorus+Istanbul')
on conflict(id) do nothing;

insert into public.packages(title_en,title_tr,description_en,description_tr,category_en,category_tr,duration,price,image,featured,sort_order)
select * from (values
('Bosphorus Escape','Boğaz Keyfi','A private cruise through Istanbul’s iconic strait.','İstanbul Boğazı’nda size özel tur.','Private Cruise','Özel Tur','2 hours','On request','https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=85',true,1),
('Birthday Celebration','Doğum Günü Kutlaması','Celebrate your special day on the water.','Özel gününüzü denizde kutlayın.','Celebrations','Kutlamalar','3 hours','On request','https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',true,2),
('Romantic Moments','Romantik Anlar','A private setting for proposals and anniversaries.','Evlilik teklifi ve yıl dönümleri için özel atmosfer.','Romance','Romantik','2–3 hours','On request','https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',true,3)
) as v(title_en,title_tr,description_en,description_tr,category_en,category_tr,duration,price,image,featured,sort_order)
where not exists(select 1 from public.packages);

insert into public.services(title_en,title_tr,description_en,description_tr,sort_order)
select * from (values
('Bosphorus Cruises','Boğaz Turları','Discover Istanbul from the water.','İstanbul’u denizden keşfedin.',1),
('Swimming Tours','Yüzme Turları','Enjoy a refreshing escape at sea.','Denizde keyifli bir yüzme molası.',2),
('Island Tours','Ada Turları','Explore the islands on a private itinerary.','Adaları size özel bir rotayla keşfedin.',3),
('Private Transfers','Özel Transfer','Travel between destinations by yacht.','Noktalar arasında yatla ulaşım.',4)
) v(title_en,title_tr,description_en,description_tr,sort_order)
where not exists(select 1 from public.services);

insert into public.occasions(title_en,title_tr,description_en,description_tr,sort_order)
select * from (values
('Birthdays','Doğum Günleri','A celebration designed around you.','Size özel tasarlanmış bir kutlama.',1),
('New Year','Yılbaşı','Welcome the new year on the Bosphorus.','Yeni yılı Boğaz’da karşılayın.',2),
('Graduation','Mezuniyet','Celebrate a milestone with your favourite people.','Başarınızı sevdiklerinizle kutlayın.',3),
('Anniversaries','Yıl Dönümleri','Make your day unforgettable.','Gününüzü unutulmaz kılın.',4),
('Proposals','Evlilik Teklifi','A beautiful setting for your question.','Hayatınızın sorusu için özel bir ortam.',5),
('Corporate Events','Kurumsal Etkinlikler','A distinctive venue for your guests.','Misafirleriniz için ayrıcalıklı bir ortam.',6),
('Private Parties','Özel Partiler','Your private celebration at sea.','Denizde size özel kutlama.',7)
) v(title_en,title_tr,description_en,description_tr,sort_order)
where not exists(select 1 from public.occasions);

insert into public.addons(title_en,title_tr,description_en,description_tr,price,sort_order)
select * from (values
('Catering','Yemek Servisi','Food and beverage arrangements.','Yiyecek ve içecek düzenlemeleri.','On request',1),
('Celebration Cake','Kutlama Pastası','A cake for your special occasion.','Özel gününüze özel pasta.','On request',2),
('Flowers & Decorations','Çiçek ve Süsleme','Personalised floral styling and decor.','Kişiye özel çiçek ve dekorasyon.','On request',3),
('Photography & Video','Fotoğraf ve Video','Capture the moments.','Anılarınızı ölümsüzleştirin.','On request',4),
('DJ & Music','DJ ve Müzik','Set the mood with music.','Müziğin ritmini belirleyin.','On request',5),
('Table Setup','Masa Düzeni','A styled table arrangement.','Özel masa düzeni.','On request',6)
) v(title_en,title_tr,description_en,description_tr,price,sort_order)
where not exists(select 1 from public.addons);
