# WasteLink

WasteLink is a directory of waste collectors (*pengepul*) in Indonesia. Residents browse collectors by waste category, read how to handle each type of waste, and contact a collector directly over WhatsApp. Visitors don't need an account. The site operator keeps the directory up to date through an admin dashboard.

Live site: https://wastelinkhub.app

The site's interface is in Indonesian.

## Why

Someone with a bag of used cooking oil or a pile of cardboard often doesn't know who buys it nearby, and collector contacts are scattered across word of mouth and chat groups. WasteLink puts that information on one page per collector: accepted category, operating hours, a Google Maps link, and a WhatsApp button that opens a chat with a prefilled greeting.

WasteLink only lists information. It doesn't process payments, book pickups, run logistics, or verify collectors. Visitors should confirm the details with the collector before going there.

## How it works

For visitors:

1. Open `/categories` to see every waste category with its count of active collectors, or search categories by name or description.
2. Open a category to read its description and handling notes, then see the active collectors that accept it.
3. Or open `/collectors` to search by collector name, description, or category, and narrow the list with category chips. Results show 8 per page. The search and category filter are kept in the URL (`?q=...&kategori=...`), so the back button restores them.
4. On a collector page, tap the WhatsApp button or the Maps link. Numbers stored as `08...` are converted to `628...` for the `wa.me` link.

For the admin, who is the site operator. Collectors don't have accounts; the operator adds and updates their listings.

1. Sign in at `/login` with a Supabase Auth email and password. Requests to `/dashboard` without a session redirect to `/login`.
2. Create, edit, or delete categories and collectors. Admin lists show 5 rows per page with search.
3. Upload one image per record. The uploader accepts JPEG, PNG, or WebP up to 2 MB and stores it in the `wastelink-public` Supabase Storage bucket. Replacing or deleting a record also removes its old image from storage.
4. Set a collector's status to inactive to hide it from the public site without deleting it.

## Tech stack

- Next.js 16.5 (App Router, Server Actions) and React 19.2
- TypeScript
- Tailwind CSS 4
- Supabase: Postgres, Auth, and Storage, through `@supabase/ssr`
- Netlify for hosting (`netlify.toml`, `@netlify/plugin-nextjs`)

## Getting started

### Prerequisites

- Node.js 20.9 or later (required by Next.js 16)
- npm
- A Supabase project

### Install

```bash
git clone https://github.com/ricoaldy-e/WasteLink.git
cd WasteLink
npm install
```

### Environment variables

Copy `.env.example` to `.env.local` and fill in the values from your Supabase project settings.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Your Supabase project URL, e.g. `https://xxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | The project's anon (public) key |

Both variables are exposed to the browser. Don't put the service role key here.

### Supabase setup

The repo has no migrations, so create these by hand in your Supabase project.

`categories`

| Column | Type |
| --- | --- |
| `id` | uuid, primary key |
| `name` | varchar |
| `description` | text, nullable |
| `education_content` | text, nullable |
| `image_url` | text, nullable |
| `created_at` | timestamp |

`collectors`

| Column | Type |
| --- | --- |
| `id` | uuid, primary key |
| `category_id` | uuid, nullable, references `categories.id` |
| `name` | varchar |
| `description` | text, nullable |
| `address` | text, nullable (holds a Google Maps link) |
| `phone` | varchar, nullable |
| `whatsapp` | varchar, nullable |
| `operational_hours` | varchar, nullable |
| `image_url` | text, nullable |
| `status` | boolean (`true` = shown publicly) |
| `created_at` | timestamp |

You also need:

- A public Storage bucket named `wastelink-public`. Uploads go to its `categories/` and `collectors/` folders.
- At least one user in Supabase Auth for the admin login. The app has no sign-up page.
- **New sign-ups turned off** (Authentication → Sign In / Providers → "Allow new users to sign up"). The app treats every signed-in user as the admin, so with sign-ups open anyone holding the public anon key can create an account and edit the directory.
- Row Level Security policies that let anonymous users read both tables and let authenticated users write to them and to the bucket. The app runs every query with the anon key, so these policies are what enforces access at the database level.

If your project URL differs from the one in `next.config.ts`, update `images.remotePatterns` there, or `next/image` will refuse to load uploaded images.

### Run

```bash
npm run dev
```

Open http://localhost:3000. The admin dashboard is at http://localhost:3000/login.

## Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run lint` | Run ESLint with `eslint-config-next` |
| `npm test` | Check the collector formatting helpers (Node 22.18 or later, which can import TypeScript) |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

The only automated test covers `src/lib/collector.ts`. Before pushing, run `npm test`, `npm run lint`, and `npm run build`; the build also type-checks the project.

Netlify builds with `npm run build`. Set the same two environment variables in the Netlify site settings.

## Project structure

```
src/
  app/
    (public)/     Home, categories, collectors, about, contact, privacy, terms
    (admin)/      /login and /dashboard (category and collector CRUD)
    api/auth/     Supabase auth callback
    sitemap.ts, robots.ts, opengraph-image.tsx
  actions/        Server Actions for auth, categories, and collectors
  components/
    ui/           Buttons, inputs, cards, pagination, and other primitives
    layout/       Header, footer, admin sidebar, page shells
    features/     Directory lists and cards; admin forms and image uploader
  lib/
    supabase/     Browser and server Supabase clients
    site.ts       Site URL, shared metadata, and disclaimer text
    collector.ts  Opening hours, WhatsApp link, and Maps link formatting
  middleware.ts   Redirects /dashboard to /login when signed out
  types/          Category and Collector types
```

## Known limitations

- No database migrations or seed data. The schema above has to be created by hand.
- Automated tests only cover the formatting helpers, not the pages or Server Actions.
- The Supabase Storage hostname is hard-coded in `next.config.ts`.
- Directory search and pagination run in the browser over the full list of active collectors, which is fine for a small directory but loads every row on each visit.
- The collector "address" field stores a map link, not a street address. Collectors have no coordinates, so there is no distance sorting or map view.
- The canonical site URL (`https://wastelinkhub.app`) is hard-coded in `src/lib/site.ts`. Change it if you deploy elsewhere.
