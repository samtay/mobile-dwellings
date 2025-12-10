-- Seed data for Mobile Dwellings based on screenshots

-- Sample Videos
INSERT INTO videos (title, description, youtube_url, thumbnail_url, view_count, is_published, order_index) VALUES
(
  'END OF THE WORLD RIG',
  'A Big Rig Inside this Juice Crane, a Shop, and May Survive the End of Times',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=800&q=80',
  '8.1M VIEWS',
  true,
  1
),
(
  'WAIT UNTIL YOU SEE THE INSIDE',
  'Happiest 17 Gorgeous Tiny Bus in They Built it for just for Joy',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800&q=80',
  '4.1M VIEWS',
  true,
  2
),
(
  'GORGEOUS INSIDE',
  'When a Master Carpenter Builds a No Budget Bus',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  '5.2M VIEWS',
  true,
  3
),
(
  '-40° MILITARY AMBULANCE',
  'Schoolie Truck to Survive Anywhere',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800&q=80',
  '3.8M VIEWS',
  true,
  4
),
(
  'OFF-ROAD BEAST',
  '4x4 Van Tour: He Turned a Boring RV into the Ultimate Overlander',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.unsplash.com/photo-1622401870937-8f2e6d8d1f0b?w=800&q=80',
  '6.3M VIEWS',
  true,
  5
),
(
  'CROWN BUS CONVERSION',
  'This Gorgeous Crown Bus Conversion is a Multi-Generational Home',
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80',
  '4.7M VIEWS',
  true,
  6
);

-- Sample Rig Listings (approved)
INSERT INTO rig_listings (
  status,
  owner_name,
  owner_location,
  rig_type,
  year_make_model,
  mileage,
  length_ft,
  asking_price,
  build_description,
  owner_story,
  video_url,
  instagram_url,
  external_listing_url,
  cover_image_url,
  images
) VALUES
(
  'approved',
  'Sarah Johnson',
  'Portland, OR',
  'School Bus',
  '2008 Blue Bird Vision',
  145000,
  35,
  42000,
  'Fully converted 35ft skoolie with modern amenities. Features include: Full kitchen with propane stove and oven, composting toilet, 600W solar system, diesel heater, king-size bed, fold-down desk space, and tons of storage. Insulated with spray foam and finished with cedar walls.',
  'After years of dreaming, we finally built our dream tiny home on wheels. We''ve lived in her for 2 years traveling the US and Canada. Now we''re ready to upgrade to something bigger for our growing family. This bus has been an amazing home and adventure vehicle!',
  'https://www.youtube.com/watch?v=example1',
  'https://instagram.com/sarahs_bus_life',
  'https://www.facebook.com/marketplace/item/123456789',
  'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80'
  ]
),
(
  'approved',
  'Mike & Emma Chen',
  'Austin, TX',
  'Van',
  '2019 Mercedes Sprinter 170"',
  62000,
  19,
  85000,
  'Professional 4x4 Sprinter conversion with high-end finishes. Off-grid capable with 800W solar, lithium batteries, diesel heater, Dometic fridge, induction cooktop, wet bath, and custom cabinetry. Perfect for long-term travel.',
  'We built this van to travel North America while working remotely. The build took us 8 months and we spared no expense on quality. We''re selling because we''re transitioning to a sailboat. Absolutely love this van but it''s time for our next adventure!',
  null,
  'https://instagram.com/vanlife_chens',
  'https://www.craigslist.org/item/987654321',
  'https://images.unsplash.com/photo-1622401870937-8f2e6d8d1f0b?w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1622401870937-8f2e6d8d1f0b?w=800&q=80',
    'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800&q=80'
  ]
),
(
  'approved',
  'Jake Martinez',
  'Denver, CO',
  'RV',
  '1992 Winnebago Brave',
  89000,
  28,
  18500,
  'Classic Class A motorhome with recent updates. New tires (2023), new roof (2022), updated electrical system, fresh paint inside and out. Runs great, everything works. Ready for your adventures or perfect as a starter RV to customize.',
  'Bought this RV to travel the country during Covid and it served us well! Recently did a lot of maintenance and upgrades. Selling because I got a new job and won''t have time to travel anymore. Great rig for someone looking to get into RV life!',
  null,
  null,
  'https://www.rvtrader.com/listing/example',
  'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80'
  ]
),
(
  'approved',
  'Lisa Patel',
  'Seattle, WA',
  'Truck',
  '2006 Ford F450 with Custom Box',
  178000,
  16,
  55000,
  'Custom expedition truck built for overlanding. Aluminum flatbed with custom camper box, full standing height inside, queen bed, kitchen, bathroom, 400W solar, diesel heater, water filtration system. Can go anywhere and handles any terrain.',
  'Built this truck over 3 years for epic adventures. We''ve taken it through Alaska, down to Baja, and all over the western US. It''s incredibly capable and comfortable. Selling to start a business - this was supposed to be my retirement vehicle but life had other plans!',
  'https://www.youtube.com/watch?v=example2',
  'https://instagram.com/lisas_overland',
  'https://www.expeditionportal.com/forum/classifieds/item/12345',
  'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=800&q=80',
    'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800&q=80',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    'https://images.unsplash.com/photo-1622401870937-8f2e6d8d1f0b?w=800&q=80'
  ]
);

-- Sample Pending Submissions
INSERT INTO rig_listings (
  status,
  owner_name,
  owner_location,
  rig_type,
  year_make_model,
  mileage,
  length_ft,
  asking_price,
  build_description,
  owner_story,
  external_listing_url,
  cover_image_url,
  images
) VALUES
(
  'pending',
  'Tom Anderson',
  'Boise, ID',
  'School Bus',
  '2010 International 3000',
  120000,
  30,
  38000,
  'Beautifully converted 30ft short bus with rustic interior. Full kitchen, bathroom with shower, propane heating, solar power. Great for weekend adventures or full-time living.',
  'Converted this bus during the pandemic as a project. It''s been amazing but I''m relocating overseas for work.',
  'https://www.facebook.com/marketplace/item/pending123',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
  ]
);

-- Sample Featured Submissions
INSERT INTO featured_submissions (
  status,
  name,
  email,
  location,
  dwelling_type,
  story,
  socials_url,
  exterior_photo_url,
  interior_photo_url
) VALUES
(
  'approved',
  'Alex Rivera',
  'alex@example.com',
  'Asheville, NC',
  'Van',
  'I''ve been living in my self-converted Promaster for 3 years now, working as a freelance photographer and traveling to all the national parks. The van life has completely transformed my perspective on what I need to be happy. I built everything myself with minimal tools and learned as I went. Would love to share my story and inspire others that you don''t need a huge budget to make this lifestyle work!',
  'https://instagram.com/alexontheroad',
  'https://images.unsplash.com/photo-1622401870937-8f2e6d8d1f0b?w=800&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
),
(
  'pending',
  'Maria Santos',
  'maria@example.com',
  'San Diego, CA',
  'School Bus',
  'My family of four lives full-time in a converted school bus. We homeschool our kids on the road and have visited 45 states so far. Our bus has a full kitchen, bathroom, two bedrooms, and even a small office space where my husband and I work remotely. It''s been the adventure of a lifetime and we''d love to share our story about raising kids on the road.',
  'https://instagram.com/bus_family_adventure',
  'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=800&q=80',
  'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80'
),
(
  'pending',
  'Jordan Lee',
  'jordan@example.com',
  'Boulder, CO',
  'Truck',
  'I converted a 1985 Toyota Land Cruiser into an overland camper. It''s small but mighty - can go anywhere and I''ve taken it on some incredible adventures through South America. Living simply in 60 square feet has taught me so much about what really matters in life.',
  'https://youtube.com/@jordansoverlandjourney',
  'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=800&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
);

-- Display counts
SELECT 'Videos loaded:' as info, COUNT(*) as count FROM videos;
SELECT 'Approved listings:' as info, COUNT(*) as count FROM rig_listings WHERE status = 'approved';
SELECT 'Pending listings:' as info, COUNT(*) as count FROM rig_listings WHERE status = 'pending';
SELECT 'Featured submissions:' as info, COUNT(*) as count FROM featured_submissions;
