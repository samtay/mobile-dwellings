-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types
CREATE TYPE submission_status AS ENUM ('pending', 'approved', 'rejected');

-- Videos table
CREATE TABLE videos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  youtube_url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  view_count TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_published BOOLEAN DEFAULT false,
  order_index INTEGER NOT NULL
);

-- Rig listings table
CREATE TABLE rig_listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  status submission_status DEFAULT 'pending',
  owner_name TEXT NOT NULL,
  owner_location TEXT NOT NULL,
  rig_type TEXT NOT NULL,
  year_make_model TEXT NOT NULL,
  mileage INTEGER NOT NULL,
  length_ft INTEGER NOT NULL,
  asking_price INTEGER NOT NULL,
  build_description TEXT NOT NULL,
  owner_story TEXT NOT NULL,
  video_url TEXT,
  instagram_url TEXT,
  external_listing_url TEXT NOT NULL,
  cover_image_url TEXT NOT NULL,
  images TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  approved_at TIMESTAMPTZ
);

-- Featured submissions table
CREATE TABLE featured_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  status submission_status DEFAULT 'pending',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  location TEXT NOT NULL,
  dwelling_type TEXT NOT NULL,
  story TEXT NOT NULL,
  socials_url TEXT,
  exterior_photo_url TEXT NOT NULL,
  interior_photo_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ
);

-- Create indexes
CREATE INDEX idx_videos_published ON videos(is_published, order_index);
CREATE INDEX idx_rig_listings_status ON rig_listings(status, created_at);
CREATE INDEX idx_featured_submissions_status ON featured_submissions(status, created_at);

-- Enable Row Level Security
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE rig_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE featured_submissions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for videos
CREATE POLICY "Public can view published videos"
  ON videos FOR SELECT
  USING (is_published = true);

CREATE POLICY "Authenticated users can manage videos"
  ON videos FOR ALL
  USING (auth.role() = 'authenticated');

-- RLS Policies for rig_listings
CREATE POLICY "Public can view approved listings"
  ON rig_listings FOR SELECT
  USING (status = 'approved');

CREATE POLICY "Anyone can insert listings"
  ON rig_listings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can manage listings"
  ON rig_listings FOR UPDATE
  USING (auth.role() = 'authenticated');

-- RLS Policies for featured_submissions
CREATE POLICY "Authenticated users can view submissions"
  ON featured_submissions FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Anyone can insert submissions"
  ON featured_submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update submissions"
  ON featured_submissions FOR UPDATE
  USING (auth.role() = 'authenticated');

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('rig-images', 'rig-images', true),
  ('featured-images', 'featured-images', true);

-- Storage policies for rig-images
CREATE POLICY "Public can view rig images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'rig-images');

CREATE POLICY "Anyone can upload rig images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'rig-images');

-- Storage policies for featured-images
CREATE POLICY "Public can view featured images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'featured-images');

CREATE POLICY "Anyone can upload featured images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'featured-images');
