-- ============================================================
-- Visionari Partnership Portal — Supabase Schema
-- Run this in the Supabase SQL Editor (supabase.com → your project → SQL Editor)
-- ============================================================

-- Businesses table
create table if not exists businesses (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  slug         text unique not null,
  category     text not null,
  neighborhood text not null,
  instagram_url text,
  description  text not null,
  offer        text not null,
  created_at   timestamptz default now()
);

-- Creator signups table
create table if not exists creator_signups (
  id             uuid primary key default gen_random_uuid(),
  business_id    uuid references businesses(id) on delete set null,
  business_slug  text not null,
  business_name  text not null,
  creator_name   text not null,
  email          text not null,
  instagram_handle text not null,
  created_at     timestamptz default now()
);

-- Row Level Security
alter table businesses enable row level security;
alter table creator_signups enable row level security;

-- Businesses: anyone can read and self-list
create policy "Public can read businesses"
  on businesses for select using (true);

create policy "Public can insert businesses"
  on businesses for insert with check (true);

-- Creator signups: anyone can insert; service role manages reads/deletes
create policy "Public can insert signups"
  on creator_signups for insert with check (true);

create policy "Service role can read signups"
  on creator_signups for select using (auth.role() = 'service_role');

create policy "Service role can delete signups"
  on creator_signups for delete using (auth.role() = 'service_role');

-- ============================================================
-- Seed data — the 6 businesses from the original screenshots
-- ============================================================
insert into businesses (name, slug, category, neighborhood, instagram_url, description, offer)
values
  (
    'Visionari Content',
    'visionari-content',
    'Art & Entertainment',
    'Downtown',
    'https://instagram.com/visionaricontent',
    'Cinematic content creation that specializes in storytelling.',
    'Content collaboration and portfolio feature on our channels'
  ),
  (
    'Marcus & Millichap',
    'marcus-millichap',
    'Services',
    'Santa Barbara',
    'https://instagram.com/marcusmillichap',
    'Leading commercial real estate brokerage firm in North America, with a Santa Barbara office serving Central Coast investors.',
    'Behind-the-scenes real estate content opportunity'
  ),
  (
    'The Fund for Santa Barbara',
    'fund-for-santa-barbara',
    'Services',
    'Santa Barbara',
    'https://instagram.com/fundforsb',
    'Community foundation funding grassroots organizing for social, economic, environmental, and political change across Santa Barbara County.',
    'Mission-driven content for social impact portfolio'
  ),
  (
    'Explore Ecology',
    'explore-ecology',
    'Art & Entertainment',
    'Santa Barbara',
    'https://instagram.com/exploreecology',
    'Empowering the community to protect the planet through innovative environmental education and nature-based learning.',
    'Outdoor content creation and ecology education access'
  ),
  (
    'PEAK2PACIFIC',
    'peak2pacific',
    'Art & Entertainment',
    'Santa Barbara',
    'https://instagram.com/peak2pacific',
    'Outdoor adventure, education, camps, and events — inspiring through wilderness exploration, environmental stewardship, and nature play in SB.',
    'Adventure content partnership and event access'
  ),
  (
    'Eat This, Shoot That!',
    'eat-this-shoot-that',
    'Food & Drink',
    'Funk Zone',
    'https://instagram.com/eatthisshootthat',
    'Award-winning food, wine, and photo walking tours through the Funk Zone and Solvang.',
    'Complimentary tour for content creation'
  )
on conflict (slug) do nothing;
