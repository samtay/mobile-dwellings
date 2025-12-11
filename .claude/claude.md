# Claude Code Context - Mobile Dwellings Project

This file contains important context for Claude Code when working on this project.

## Project Overview

Mobile Dwellings is a web platform for sharing authentic stories about mobile living (van life, skoolies, RVs, etc.) through video content, marketplace listings, and community support features.

**Key Features:**
- Video showcase grid (YouTube embeds)
- "Get Featured" submission form
- Marketplace for listing mobile dwellings (links to external marketplaces like Craigslist/FB Marketplace)
- Skoolie Support section with Patreon integration
- Single-page app with smooth scroll navigation between sections
- Admin dashboard for content moderation (future)

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v3 + HeadlessUI
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Package Manager:** Bun (v1.3.4+)
- **Deployment:** Vercel (frontend) + Supabase Cloud (backend)
- **Testing:** Vitest + React Testing Library
- **CI/CD:** GitHub Actions

## Important Design Decisions

### Single-Page Architecture
The site is a single-page application with scroll-based navigation:
- All main content sections are on the homepage (`/`)
- Navigation links use smooth scroll to section IDs (#videos, #get-featured, etc.)
- Optional separate routes for complex forms and admin dashboard
- No traditional multi-page routing for main content

### Design System
- **Primary Color:** Yellow/Gold (#F4C430) - used for CTAs and branding
- **Background:** White (#FFFFFF)
- **Card Background:** Light gray (#F5F5F5)
- **Typography:** Sans-serif, bold headers, clean and modern
- **Layout:** Responsive 3-column grid (desktop), 2-column (tablet), 1-column (mobile)
- **Components:** Rounded corners, subtle shadows, smooth transitions

### Content Philosophy
- **Marketplace is NOT ecommerce** - listings link to external marketplaces (Craigslist, FB Marketplace, etc.)
- **Admin moderation required** - all submissions go to pending state first
- **Community-focused** - emphasis on authentic stories and real experiences

## Database Schema

### Tables
1. **videos** - YouTube video metadata for homepage grid
   - Fields: title, description, youtube_url, thumbnail_url, view_count, is_published, order_index
   - Admins can add/edit/reorder videos

2. **rig_listings** - Mobile dwelling marketplace listings
   - Fields: owner info, rig details (type, year/make/model, mileage, length, price), images, external_listing_url, status
   - Status: pending/approved/rejected
   - Supports 10-20 images per listing

3. **featured_submissions** - User submissions for potential feature
   - Fields: contact info, dwelling type, story, socials, 2 photos (exterior/interior), status
   - Status: pending/approved/rejected

### Storage Buckets
- **rig-images** - Public bucket for marketplace photos
- **featured-images** - Public bucket for submission photos

### RLS Policies
- Public read access for approved content only
- Anyone can submit (insert)
- Authenticated users (admins) can manage all content

## Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, Layout (COMPLETED)
│   ├── home/            # VideoCard, VideoGrid (COMPLETED)
│   ├── marketplace/     # Rig listing components (TODO)
│   ├── forms/           # ImageUploader, form components (TODO)
│   └── admin/           # Admin dashboard components (TODO)
├── pages/
│   ├── Home.tsx         # Main single-page homepage (COMPLETED)
│   └── admin/           # Admin dashboard pages (TODO)
├── lib/
│   ├── supabase.ts      # Supabase client configuration
│   └── types.ts         # TypeScript type definitions
└── hooks/               # Custom React hooks (TODO)

supabase/
├── migrations/
│   └── 001_initial_schema.sql  # Complete database schema with RLS
└── seed.sql                    # Sample data for development
```

## Current Implementation Status

### ✅ Completed
- [x] Vite + React + TypeScript project setup
- [x] Tailwind CSS v3 configuration with custom colors
- [x] ESLint + Prettier + Vitest setup
- [x] Supabase client and TypeScript types
- [x] Database migration with full schema and RLS policies
- [x] Seed data file with sample videos and listings
- [x] Layout components (Header with scroll nav, Footer)
- [x] Video components (grid, cards, YouTube modal)
- [x] Homepage with all 7 sections (Hero, Videos, Get Featured, Rigs for Sale, Sell Your Rig, Skoolie Support, About)
- [x] GitHub Actions workflow for CI/CD
- [x] Comprehensive README and documentation

### 🚧 TODO (Future Work)
- [ ] Fully functional Get Featured form with image upload
- [ ] Fully functional Sell Your Rig form with 10-20 image uploads
- [ ] Marketplace browse page with approved rig listings
- [ ] Rig detail modal/page with image gallery
- [ ] Image upload component with drag-to-reorder
- [ ] Admin dashboard with authentication
- [ ] Submission approval interface
- [ ] Video management interface
- [ ] Analytics and admin features

## Development Commands

```bash
bun install          # Install dependencies
bun run dev          # Start dev server (http://localhost:5173)
bun run build        # Build for production
bun run preview      # Preview production build
bun run test         # Run tests
bun run lint         # Lint code
bun run format       # Format code with Prettier
```

## Environment Setup

Required environment variables (`.env`):
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

To set up a new environment:
1. Copy `.env.example` to `.env`
2. Create Supabase project at supabase.com
3. Add project URL and anon key to `.env`
4. Run migration: Copy `supabase/migrations/001_initial_schema.sql` to Supabase SQL Editor
5. (Optional) Run seed data: Copy `supabase/seed.sql` to Supabase SQL Editor

## Important Files

- **PLAN.md** - Complete implementation plan with all phases and details
- **supabase/migrations/001_initial_schema.sql** - Full database schema
- **supabase/seed.sql** - Sample data based on screenshots
- **screenshots/** - Design reference images from original Figma site
- **src/lib/types.ts** - TypeScript definitions for all database entities

## Design Reference

The `screenshots/` directory contains images from the original Figma site that show:
- Homepage hero and navigation
- Video grid layout with thumbnails and view counts
- About section with team profiles
- Rig listing examples (year/make/model, price, photos)
- Skoolie Support section with builder profiles
- Form layouts and styling

Use these as visual reference for any new components.

## Common Issues & Solutions

### TypeScript Import Errors
- Use `import type { ... }` for type-only imports due to `verbatimModuleSyntax` setting
- Example: `import type { Video } from '../../lib/types'`

### Tailwind CSS Version
- Using Tailwind CSS v3 (not v4) for stability
- PostCSS configuration uses standard `tailwindcss` plugin

### Build Requirements
- Node.js 20.19+ or 22.12+ required for Vite 7
- Bun works for development but respects Node version for builds

### Supabase RLS
- RLS policies are strict: public can only read approved content
- Admins need authenticated role to manage content
- Storage buckets are public for images but require proper policies

## Code Style Guidelines

- **Components:** Functional components with TypeScript
- **Naming:** PascalCase for components, camelCase for functions/variables
- **Exports:** Named exports preferred (not default exports except App.tsx)
- **Styling:** Tailwind utility classes, no custom CSS unless necessary
- **File Organization:** Colocate related components, use index files sparingly
- **Comments:** Only where logic isn't self-evident, avoid obvious comments

## Testing Philosophy

- Unit tests for utility functions and hooks
- Integration tests for forms and data flows
- Component tests for complex UI logic
- E2E tests for critical user journeys (future)
- Mock Supabase calls in tests

## Deployment

### Frontend (Vercel)
- Automatic deployment on push to `main` branch via GitHub Actions
- Requires secrets: VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID
- Environment variables: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY

### Backend (Supabase)
- Cloud-hosted, no deployment needed
- Migrations run manually in SQL Editor
- Storage buckets configured in dashboard

## Future Enhancement Ideas

From original plan but not yet prioritized:
- Email notifications for submission approvals
- User accounts for managing their own listings
- Search and filtering on marketplace
- Comments/ratings on listings
- Analytics dashboard for admins
- Mobile app version
- Integration with additional marketplaces

## Contact & Links

- **Original Design:** https://mobiledwellings.figma.site (reference only)
- **Social Placeholders:**
  - YouTube: @mobiledwellings
  - Instagram: @mobile.dwellings
  - TikTok: @mobiledwellings
  - Patreon: mobiledwellings

## Notes for Future Claude Sessions

- The project was scaffolded in a single session using `bun create vite`
- All placeholder images use Unsplash URLs - replace with real content when available
- YouTube video IDs in seed data are placeholders - update with real videos
- The original Figma site uses JavaScript rendering, so screenshots were primary reference
- Focus on community and authenticity over slick marketing
- Keep the build simple and maintainable - avoid over-engineering
