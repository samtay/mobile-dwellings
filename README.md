# Mobile Dwellings

A modern web platform for sharing authentic stories about mobile living through video content, marketplace listings, and community support features.

## Features

- **Video Showcase**: Browse curated video content about van life, skoolies, RVs, and other mobile dwellings
- **Get Featured**: Submit your mobile dwelling story for potential feature on the platform
- **Marketplace**: Browse and list mobile dwellings for sale (links to external marketplaces)
- **Skoolie Support**: Connect with experienced builders through Patreon community
- **Admin Dashboard**: Moderation tools for managing submissions and content
- **Smooth Scroll Navigation**: Single-page experience with section-based navigation

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + HeadlessUI
- **Backend**: Supabase (PostgreSQL, Authentication, Storage)
- **Package Manager**: Bun
- **Deployment**: Vercel (frontend) + Supabase Cloud (backend)
- **Testing**: Vitest + React Testing Library
- **CI/CD**: GitHub Actions

## Prerequisites

Before you begin, ensure you have installed:

- [Bun](https://bun.sh/) (v1.0.0 or higher)
- [Node.js](https://nodejs.org/) (v18 or higher)
- A [Supabase](https://supabase.com/) account

## Local Development Setup

### 1. Clone the Repository

\`\`\`bash
git clone https://github.com/yourusername/mobile-dwellings.git
cd mobile-dwellings
\`\`\`

### 2. Install Dependencies

\`\`\`bash
bun install
\`\`\`

### 3. Set Up Supabase

#### Create a new Supabase project:

1. Go to [supabase.com](https://supabase.com/) and create a new project
2. Wait for the project to finish setting up
3. Navigate to Settings > API to find your project URL and anon key

#### Configure Environment Variables:

\`\`\`bash
cp .env.example .env
\`\`\`

Update \`.env\` with your Supabase credentials:

\`\`\`env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
\`\`\`

#### Run Database Migrations:

You can run the migration manually in the Supabase SQL Editor:

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy the contents of \`supabase/migrations/001_initial_schema.sql\`
4. Paste and execute in the SQL Editor

This will create all necessary tables, RLS policies, and storage buckets.

### 4. Start Development Server

\`\`\`bash
bun run dev
\`\`\`

The application will be available at `http://localhost:5173`

## Available Commands

| Command             | Description                      |
| ------------------- | -------------------------------- |
| \`bun run dev\`     | Start development server         |
| \`bun run build\`   | Build for production             |
| \`bun run preview\` | Preview production build locally |
| \`bun run test\`    | Run tests                        |
| \`bun run test:ui\` | Run tests with UI                |
| \`bun run lint\`    | Lint code with ESLint            |
| \`bun run format\`  | Format code with Prettier        |
| \`bun run deploy\`  | Build and deploy to Vercel       |

## Project Structure

\`\`\`
mobile-dwellings/
├── .github/
│ └── workflows/
│ └── deploy.yml # GitHub Actions CI/CD
├── public/ # Static assets
├── screenshots/ # Design reference screenshots
├── src/
│ ├── components/
│ │ ├── layout/ # Header, Footer, Layout
│ │ ├── home/ # Video grid and cards
│ │ ├── marketplace/ # Rig listings (future)
│ │ ├── forms/ # Form components (future)
│ │ └── admin/ # Admin dashboard (future)
│ ├── pages/
│ │ ├── Home.tsx # Main homepage with all sections
│ │ └── admin/ # Admin pages (future)
│ ├── lib/
│ │ ├── supabase.ts # Supabase client
│ │ └── types.ts # TypeScript type definitions
│ ├── hooks/ # Custom React hooks (future)
│ ├── test/
│ │ └── setup.ts # Test configuration
│ ├── App.tsx
│ ├── main.tsx
│ └── index.css # Global styles + Tailwind
├── supabase/
│ └── migrations/
│ └── 001_initial_schema.sql # Database schema
├── .env.example # Environment variables template
├── PLAN.md # Full implementation plan
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
\`\`\`

## Database Schema

### Tables

**videos**

- Stores YouTube video metadata for the homepage grid
- Fields: title, description, youtube_url, thumbnail_url, view_count, is_published, order_index

**rig_listings**

- Mobile dwelling marketplace listings
- Fields: owner info, rig details, price, images, external listing URL, approval status

**featured_submissions**

- User submissions for getting featured
- Fields: contact info, dwelling type, story, photos, review status

### Storage Buckets

- **rig-images**: Public bucket for marketplace photos
- **featured-images**: Public bucket for submission photos

See `supabase/migrations/001_initial_schema.sql` for complete schema details and RLS policies.

## Deployment

### Frontend (Vercel)

1. **Connect Repository to Vercel**:
   - Go to [vercel.com](https://vercel.com/)
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration

2. **Configure Environment Variables** in Vercel Dashboard:
   - \`VITE_SUPABASE_URL\`
   - \`VITE_SUPABASE_ANON_KEY\`

3. **Deploy**: Push to `main` branch to trigger automatic deployment

### Backend (Supabase)

Your Supabase project is already deployed in the cloud. Just ensure:

- Database migrations are run
- Storage buckets are configured
- RLS policies are active

### GitHub Actions Setup

Configure these secrets in your GitHub repository (Settings > Secrets and variables > Actions):

| Secret Name                | Description             | How to Get It                                         |
| -------------------------- | ----------------------- | ----------------------------------------------------- |
| \`VERCEL_TOKEN\`           | Vercel deployment token | Vercel Account Settings > Tokens                      |
| \`VERCEL_ORG_ID\`          | Vercel organization ID  | Run \`vercel\` CLI and check \`.vercel/project.json\` |
| \`VERCEL_PROJECT_ID\`      | Vercel project ID       | Run \`vercel\` CLI and check \`.vercel/project.json\` |
| \`VITE_SUPABASE_URL\`      | Supabase project URL    | Supabase Project Settings > API                       |
| \`VITE_SUPABASE_ANON_KEY\` | Supabase anon key       | Supabase Project Settings > API                       |

The GitHub Actions workflow will:

1. Run linting and tests on every push/PR
2. Build and deploy to Vercel on pushes to `main` branch

## Admin Access

To create an admin user:

1. Create a regular user through Supabase Auth UI
2. In Supabase SQL Editor, run:

\`\`\`sql
-- Add admin role to user (replace email)
UPDATE auth.users
SET raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'
WHERE email = 'admin@example.com';
\`\`\`

Admin features include:

- Approve/reject featured submissions
- Manage rig listings
- Add/edit/reorder videos
- View analytics

## Environment Variables Reference

### Required for Development

| Variable                   | Description            | Example                        |
| -------------------------- | ---------------------- | ------------------------------ |
| \`VITE_SUPABASE_URL\`      | Supabase project URL   | \`https://abc123.supabase.co\` |
| \`VITE_SUPABASE_ANON_KEY\` | Supabase anonymous key | \`eyJhbGci....\`               |

### Optional

| Variable                           | Description                   | Example          |
| ---------------------------------- | ----------------------------- | ---------------- |
| \`VITE_SUPABASE_SERVICE_ROLE_KEY\` | Admin-level access (dev only) | \`eyJhbGci....\` |

**⚠️ Never commit your `.env` file or service role key to version control!**

## Development Workflow

1. **Create a feature branch**: \`git checkout -b feature/my-feature\`
2. **Make changes** and test locally
3. **Run linting**: \`bun run lint\`
4. **Run tests**: \`bun run test\`
5. **Commit changes**: \`git commit -m "Add feature"\`
6. **Push to GitHub**: \`git push origin feature/my-feature\`
7. **Create Pull Request** - GitHub Actions will run CI checks
8. **Merge to main** - Automatic deployment to Vercel

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## Design

The site design follows a clean, modern aesthetic:

- **Primary Color**: Yellow/Gold (#F4C430)
- **Typography**: Sans-serif fonts, bold headers
- **Layout**: Responsive 3-column grid on desktop, 1-column on mobile
- **Components**: Rounded corners, subtle shadows, smooth transitions

Reference screenshots are available in the `screenshots/` directory.

## Future Enhancements

- Email notifications for submissions
- User accounts for managing listings
- Advanced search and filtering
- Analytics dashboard
- Comments/ratings system
- Mobile app

## License

MIT License - see LICENSE file for details

## Support

For questions or support:

- Open an issue on GitHub
- Contact: [your-email@example.com]

---

Built with ❤️ by the Mobile Dwellings team
