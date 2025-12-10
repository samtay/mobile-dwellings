# Mobile Dwellings - React + Tailwind + Supabase Implementation Plan

## Overview

Build a complete mobile living content platform with video showcase, marketplace listings, and community support features. Clean, modern design with admin moderation capabilities.

## Tech Stack

- Frontend: React 18 + Vite + TypeScript
- Styling: Tailwind CSS + HeadlessUI
- Backend: Supabase (PostgreSQL, Auth, Storage)
- Package Manager: Bun
- Deployment: Vercel (frontend), Supabase Cloud (backend)
- Testing: Vitest + React Testing Library
- Linting: ESLint + Prettier

## Project Structure

```
mobile-dwellings/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   ├── home/
│   │   │   ├── VideoGrid.tsx
│   │   │   └── VideoCard.tsx
│   │   ├── marketplace/
│   │   │   ├── RigCard.tsx
│   │   │   ├── RigGrid.tsx
│   │   │   └── RigListingForm.tsx
│   │   ├── forms/
│   │   │   ├── GetFeaturedForm.tsx
│   │   │   └── ImageUploader.tsx
│   │   └── admin/
│   │       ├── AdminLayout.tsx
│   │       ├── SubmissionsList.tsx
│   │       └── ApprovalCard.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── GetFeatured.tsx
│   │   ├── RigsForSale.tsx
│   │   ├── SellYourRig.tsx
│   │   ├── SkoolieSupport.tsx
│   │   └── admin/
│   │       ├── Dashboard.tsx
│   │       ├── ManageVideos.tsx
│   │       └── ManageListings.tsx
│   ├── lib/
│   │   ├── supabase.ts
│   │   └── types.ts
│   ├── hooks/
│   │   ├── useVideos.ts
│   │   ├── useListings.ts
│   │   └── useAuth.ts
│   ├── App.tsx
│   └── main.tsx
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   └── seed.sql
├── screenshots/          # Move existing screenshots here
├── .github/
│   └── workflows/
│       └── deploy.yml
├── README.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── .env.example
```

## Database Schema (Supabase)

### Tables

**videos**
- id (uuid, primary key)
- title (text)
- description (text)
- youtube_url (text)
- thumbnail_url (text)
- view_count (text, e.g., "4.1M VIEWS")
- created_at (timestamp)
- is_published (boolean)
- order_index (integer)

**rig_listings**
- id (uuid, primary key)
- status (enum: 'pending', 'approved', 'rejected')
- owner_name (text)
- owner_location (text)
- rig_type (text, e.g., 'School Bus', 'Van', 'RV')
- year_make_model (text)
- mileage (integer)
- length_ft (integer)
- asking_price (integer)
- build_description (text)
- owner_story (text)
- video_url (text, nullable)
- instagram_url (text, nullable)
- external_listing_url (text)
- cover_image_url (text)
- images (text[], array of storage URLs)
- created_at (timestamp)
- approved_at (timestamp, nullable)

**featured_submissions**
- id (uuid, primary key)
- status (enum: 'pending', 'approved', 'rejected')
- name (text)
- email (text)
- location (text)
- dwelling_type (text)
- story (text)
- socials_url (text, nullable)
- exterior_photo_url (text)
- interior_photo_url (text)
- created_at (timestamp)
- reviewed_at (timestamp, nullable)

### Storage Buckets

- rig-images: Public bucket for marketplace photos
- featured-images: Public bucket for submission photos

### Row Level Security (RLS)

- Public read access for approved content
- Authenticated write for submissions
- Admin role for approval/management

## Site Architecture

### Single-Page Application with Scroll Navigation
- Main homepage with multiple sections
- Navigation links scroll to sections (smooth scroll behavior)
- Separate subpages for forms and admin (can be navigated to via URL or opened as modals)
- Hash routing or section IDs for deep linking

### Homepage Sections

**1. Hero Section (id="home")**
- Logo: "MOBILE DWELLINGS"
- Navigation: Get Featured | Rigs for Sale | Sell Your Rig | Skoolie Support | About Mobile Dwellings
- Social icons (YouTube, Instagram, TikTok, Patreon, etc.)
- Tagline: "Exploring authenticity, sustainability, and freedom through intimate video portraits about mobile living"

**2. Videos Section (id="videos" or main content)**
- 3-column grid of video cards
- VideoCard: Thumbnail, view count badge overlay, title
- Clicking opens YouTube embed modal
- Load more / infinite scroll for additional videos

**3. Get Featured Section (id="get-featured")**
- "Share Your Story" heading
- Description of submission process
- Form: name, email, location, dwelling type, story, socials, photos
- Can also be a separate page at /get-featured

**4. Rigs for Sale Section (id="rigs-for-sale")**
- "Mobile Dwellings Marketplace" heading
- Browse grid of approved rig listings
- Filter/sort options (price, type, location)
- RigCard: Cover image, rig type, year/make/model, price, location
- Click to view detailed modal with all info + external listing link

**5. Sell Your Rig Section (id="sell-your-rig")**
- "List your Rig for sale here!" heading
- Description: showcase while handling sale through external marketplace
- Comprehensive form (can scroll to or open as modal/separate page)
- Can also be a separate page at /sell-your-rig

**6. Skoolie Support Section (id="skoolie-support")**
- Hero: "Get personalized guidance for your skoolie conversion"
- Description of Patreon community
- Team profiles: Chuck Cassady (Professional), Justin Smith (Amateur)
- CTA button: "Join Skoolie Support on Patreon" (external link)

**7. About Section (id="about")**
- Hero image: "MOBILE DWELLINGS - IF YOU BUILD IT YOU CAN GO"
- Mission statement text
- Team section: Justin, Landon, Madhu, Felicia with bios
- Footer links back to other sections

### Separate Routes

**Admin Dashboard (/admin)**
- Protected route (Supabase Auth)
- Tabs: Featured Submissions, Rig Listings, Videos
- Approval interface: view submission, approve/reject buttons
- Video management: add/edit/reorder videos
- Analytics: submission counts, approval rates

**Form Pages (Optional - can be sections or separate pages)**
- /get-featured - Full-page form version
- /sell-your-rig - Full-page form version
- Benefits: Better UX for complex forms, shareable URLs

## Key Features

### Image Upload Flow

1. User selects images (10-20 for rigs, 2 for featured)
2. Client-side preview with drag-to-reorder
3. On submit: upload to Supabase Storage
4. Store URLs in database
5. Display optimized images with lazy loading

### Admin Approval Flow

1. Submission enters 'pending' state
2. Admin reviews in dashboard
3. Approve: sets status='approved', published timestamp
4. Reject: sets status='rejected'
5. Email notification (optional future enhancement)

### Video Management

1. Admin adds YouTube URL + metadata
2. Extract video ID from URL
3. Store with order_index for grid positioning
4. Homepage queries published videos ordered by index

## Commands (package.json scripts)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "format": "prettier --write \"src/**/*.{ts,tsx}\"",
    "deploy": "bun run build && vercel --prod"
  }
}
```

## Environment Variables

### Local Development (.env)

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_SUPABASE_SERVICE_ROLE_KEY=your-service-key  # Admin only
```

### GitHub Secrets (for Actions)

- VERCEL_TOKEN: Vercel deployment token
- VERCEL_ORG_ID: Vercel organization ID
- VERCEL_PROJECT_ID: Vercel project ID
- SUPABASE_ACCESS_TOKEN: For Supabase migrations (if needed)
- SUPABASE_DB_PASSWORD: Database password (if running migrations)

## Supabase Setup

1. Create new Supabase project
2. Copy project URL + anon key to .env
3. Run migrations to create schema
4. Configure storage buckets (public access for images)
5. Set up RLS policies
6. Create admin user with custom claims

## GitHub Actions Workflow

`.github/workflows/deploy.yml`

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run lint
      - run: bun run test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun install
      - run: bun run build
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## README.md Structure

### Sections

1. Project Overview: What Mobile Dwellings is
2. Features: Key capabilities (video showcase, marketplace, admin)
3. Tech Stack: Full list with versions
4. Prerequisites: Bun, Node, Supabase account
5. Local Development Setup:
   - Clone repo
   - Copy .env.example to .env
   - Configure Supabase (detailed steps)
   - Install dependencies: bun install
   - Run migrations: bunx supabase db push
   - Start dev server: bun run dev
6. Available Commands: dev, build, test, lint, deploy
7. Deployment:
   - Frontend: Vercel (automatic from GitHub)
   - Backend: Supabase Cloud
   - GitHub secrets setup instructions
8. Database Schema: Link to migrations or inline ERD
9. Admin Access: How to create admin user
10. Environment Variables: Complete reference table
11. Project Structure: Directory layout explanation
12. Contributing: Guidelines (if open source)
13. License: MIT or appropriate

## Implementation Steps

### Phase 1: Project Setup

1. Initialize Vite + React + TypeScript project
2. Configure Tailwind CSS
3. Set up Bun package manager
4. Configure ESLint + Prettier
5. Set up Vitest

### Phase 2: Supabase Setup

1. Create Supabase project
2. Write migration for database schema
3. Configure storage buckets
4. Set up RLS policies
5. Create seed data for development

### Phase 3: Core Components

1. Layout components (Header with scroll navigation, Footer)
2. Routing setup (React Router for admin, hash/scroll for sections)
3. Smooth scroll behavior implementation
4. Supabase client configuration
5. Type definitions

### Phase 4: Homepage Sections

1. Hero with navigation
2. Video grid section
3. Get Featured section/form
4. Rigs for Sale section
5. Sell Your Rig section/form
6. Skoolie Support section
7. About section
8. Smooth scroll navigation between sections

### Phase 5: Marketplace Features

1. Sell Your Rig form with image upload
2. Rigs for Sale grid display
3. Rig detail view/modal
4. Status tracking
5. Optional: separate form pages vs modals

### Phase 6: Admin Dashboard

1. Authentication (Supabase Auth)
2. Protected routes
3. Submissions list
4. Approval interface
5. Video management

### Phase 7: Testing & Polish

1. Unit tests for components
2. Integration tests for forms
3. Responsive design refinement
4. Performance optimization
5. Accessibility audit

### Phase 8: Deployment

1. Set up Vercel project
2. Configure environment variables
3. Set up GitHub Actions
4. Deploy and test production

### Phase 9: Documentation

1. Write comprehensive README
2. Document API/database schema
3. Create development guide
4. Add inline code comments

## Design Specifications (from screenshots)

### Colors

- Primary: Yellow/Gold (#F4C430 for CTAs)
- Background: White (#FFFFFF)
- Text: Dark gray/black
- Card backgrounds: Light gray (#F5F5F5)
- Accent: Orange for school bus branding

### Typography

- Headers: Bold, sans-serif (likely Inter or similar)
- Body: Regular weight, good readability
- Video titles: Medium weight, 14-16px

### Components

- Video cards: Rounded corners, shadow on hover
- Forms: Clean inputs with light borders, generous padding
- Buttons: Large, high contrast, rounded
- Navigation: Simple horizontal list, social icons
- Image grid: Masonry or fixed aspect ratio grid

### Responsive Breakpoints

- Mobile: < 640px (1 column)
- Tablet: 640-1024px (2 columns)
- Desktop: > 1024px (3 columns)

## Critical Files to Create

1. src/lib/supabase.ts - Supabase client configuration
2. src/lib/types.ts - TypeScript interfaces for all entities
3. supabase/migrations/001_initial_schema.sql - Database schema
4. src/components/layout/Header.tsx - Main navigation
5. src/components/forms/ImageUploader.tsx - Reusable upload component
6. src/pages/admin/Dashboard.tsx - Admin interface
7. .github/workflows/deploy.yml - CI/CD pipeline
8. README.md - Comprehensive documentation

## Risk Mitigation

### Image Upload Limits

- Implement client-side validation (max 20 images, 5MB each)
- Show upload progress
- Handle failures gracefully with retry

### Admin Security

- Use Supabase RLS + custom claims
- Protect admin routes client-side
- Validate admin actions server-side

### Performance

- Lazy load images
- Infinite scroll or pagination for listings
- Cache video metadata
- Optimize bundle size (code splitting)

## Future Enhancements (Out of Scope)

- Email notifications for approvals
- User accounts for listing management
- Search functionality
- Advanced filtering
- Analytics dashboard
- Comments/ratings system
