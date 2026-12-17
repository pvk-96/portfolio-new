# Praneeth Varma Kopperla — Portfolio

Personal portfolio built with Next.js (App Router), Tailwind CSS v4, Framer Motion and React Three Fiber.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server (webpack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |

## Content

All copy lives in `src/data/cms.json` and is typed by `src/types/content.ts`:

- `hero` — name, availability line, tagline, location, resume freshness
- `summary` / `education` — resume summary and academic history
- `experience` — internships (most recent first)
- `projects` — `featured: true` projects render as large cards, the rest as a compact list
- `certifications` — credentials with issuer, year and duration detail
- `skills` — grouped skill categories
- `about` — bio, organized hackathons, stats and resume link
- `contact` — email, phone, location, social links and the Formspree endpoint

`src/app/page.tsx` imports the JSON directly at build time; there is no runtime self-fetch.

### Roadmap

`src/data/milestones.json` holds the career timeline and is the default data source. `/api/roadmap` will use a remote CSV instead only when a valid URL is provided, and falls back to the static file on any error.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `GITHUB_TOKEN` | Optional | Personal access token for the contribution heatmap. Without it the section shows a link to GitHub instead of a graph. |
| `ROADMAP_CSV_URL` | Optional | Public CSV URL for roadmap milestones. Leave unset to use `src/data/milestones.json`. |

## Structure

- `src/app/page.tsx` — home page assembly
- `src/app/roadmap/page.tsx` — career roadmap
- `src/components/*` — section components
- `src/data/*` — content and roadmap data
- `src/types/*` — shared TypeScript models
- `public/` — resume PDF, profile photo, OpenGraph image

## Accessibility

The custom cursor and the 3D scenes are disabled for visitors who prefer reduced motion, every project and milestone card is keyboard operable, and the site falls back to a static gradient background on small screens.

## Notes

`/admin` is a legacy content editor that reads and writes `src/data/cms.json`. It is not used by the public site and should not be relied on for editing content in production.
