# Restaurant Website (Next.js + Sanity)

Premium restaurant website with a Sanity CMS backend. Customize header, hero banner, contact info, menu, and about content from the Studio.

## Setup

1. **Create a Sanity project** (if you don’t have one):

   ```bash
   npx sanity@latest init
   ```

   Choose “Create new project”, pick a dataset (e.g. `production`). This will add project ID and dataset to `.env.local` (create it from `.env.local.example` if needed).

2. **Environment variables**

   Copy `.env.local.example` to `.env.local` and set:

   - `NEXT_PUBLIC_SANITY_PROJECT_ID` – from [sanity.io/manage](https://www.sanity.io/manage)
   - `NEXT_PUBLIC_SANITY_DATASET` – e.g. `production`

   For the seed script (optional):

   - `SANITY_API_WRITE_TOKEN` – create an API token with **Editor** role in Sanity Manage.

3. **Seed content** (optional)

   To fill the project with sample settings and menu items:

   ```bash
   SANITY_API_WRITE_TOKEN=your_token pnpm run seed
   ```

4. **Run the app**

   ```bash
   pnpm install
   pnpm dev
   ```

   - Site: [http://localhost:3000](http://localhost:3000)
   - Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

## Structure

- **Site (editable via Studio)**  
  Header (site name, logo, nav links), Hero banner (title, subtitle, image, CTA), Contact info, About page, Menu categories and items.

- **Routes**  
  `/` Home, `/menu` Menu (with tag filter), `/about`, `/contact`, `/studio` (CMS).

- **Tech**  
  Next.js 16 (App Router), Tailwind CSS v4, Sanity v5, next-sanity, lucide-react.

## Scripts

- `pnpm dev` – development server
- `pnpm build` – production build
- `pnpm start` – run production build
- `pnpm seed` – seed Sanity with sample data (requires `SANITY_API_WRITE_TOKEN`)
- `pnpm lint` – run ESLint
