# Abdullah Abdulwahab — Portfolio

A multi-page developer portfolio built with Nuxt 4, Vue 3, TypeScript and Tailwind CSS v4.
Editorial layout, light/dark themes, full case studies and a writing section, with SEO,
RSS and a server-validated contact form.

## Requirements

- Node.js 20.19+ (built on 24)
- npm

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
npm run build      # outputs .output/
node .output/server/index.mjs
```

`npm run preview` also works. A production build takes roughly 60–90 seconds.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home — hero, selected work, about strip, latest writing |
| `/about` | Background, principles, skills, education |
| `/experience` | Roles with dates and what each role involved |
| `/work` | All seven projects |
| `/work/[slug]` | Case study: context, process, challenges, outcomes |
| `/writing` | Essay index |
| `/writing/[slug]` | Individual essay with table of contents |
| `/contact` | Contact details and form |
| `/api/contact` | Form endpoint (validated, rate-limited, honeypotted) |
| `/api/github` | Cached GitHub profile data used by the home page |
| `/sitemap.xml`, `/robots.txt`, `/writing/rss.xml` | Generated from the data files |

Slugs are defined in `app/data/projects.ts`: `prime`, `codeingot`, `sungrid`,
`vantage-motors`, `madrasah-al-noor`, `dars-school`, `ramadan-companion`.

## Editing content

All copy lives in plain TypeScript data files, so there is no CMS to learn:

- `app/data/projects.ts` — project metadata, stack, live URL, case-study sections
- `app/data/posts.ts` — essays in Markdown, plus titles, dates, descriptions and cover alt text
- `app/components/ui/PostCover.vue` — theme-aware SVG cover diagrams for the essays, matched by slug
- `app/data/experience.ts` — roles, dates and responsibilities
- `app/data/site.ts` — name, email, phone, social links, meta copy
- `app/data/skills.ts` — skills grouped for the about page

Images live in `public/images/work/` (1440×900 screenshots of the live sites).

The writing RSS feed at `/writing/rss.xml` is advertised through a `<link rel="alternate">`
tag in the page head so feed readers can discover it. It is intentionally not linked in the
UI, because browsers display raw RSS XML rather than a readable page.

## Design system — Electric Blueprint

Colour is organised around one role per accent, so saturated blocks stay intentional rather
than decorative:

- **Violet `#5B53FB`** — primary actions, links, hero and About.
- **Electric cyan `#00B4D8`** — writing and data surfaces.
- **Coral `#FF6B4A`** — the contact CTA and footer punctuation.
- **Amber `#FFB224`** — sparse highlights, timeline markers and the hero headline swash.

Light surfaces sit on `#FAFAFD` with tinted washes (`--lavender`, `--aqua`, `--blush`,
`--butter`); dark mode uses `#0B0B14` with soft violet/cyan glows. Tokens and the four
`.tone-violet | .tone-cyan | .tone-coral | .tone-amber` context classes live in
`app/assets/css/main.css`. A `.tone-*` ancestor exposes `--tone`, `--tone-ink`, `--tone-soft`,
`--tone-line`, `--tone-wash`, `--tone-glow` and `--tone-shadow` to its descendants, and
auto-tints `.chip` elements. Use `--tone-ink` (not `--tone` or `--accent`) for text on tinted
surfaces — it is verified for AA contrast in both themes.

Each project and essay carries a matching tone: `app/data/projects.ts` maps slugs to tones,
`app/pages/work/[slug].vue` and `app/pages/writing/[slug].vue` apply it to their headers and
accents, and `PostCover.vue` uses the same palette for its SVG covers.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NUXT_PUBLIC_SITE_URL` | Canonical origin used by canonical tags, OG tags, sitemap and RSS. Set this before deploying. |
| `NUXT_RESEND_API_KEY` | Enables contact form delivery through Resend. Without it the API returns an honest 503 with a mailto fallback. |
| `NUXT_CONTACT_TO` | Recipient address (defaults to the address in `site.ts`). |
| `NUXT_CONTACT_FROM` | Verified Resend sender. |
| `NUXT_GITHUB_TOKEN` | Optional; raises the GitHub API rate limit for `/api/github`. |

## Deploying

The app needs a Node server (contact form, GitHub proxy, sitemap). On Vercel:

```bash
npm i -g vercel
vercel login
vercel --prod
```

Set `NUXT_PUBLIC_SITE_URL` to the production origin in the Vercel project settings and redeploy
so canonical URLs and the sitemap are correct.

## Accessibility and performance notes

- Colour tokens meet WCAG 2.2 AA in both themes; `--accent-deep` and `.tone-*` `--tone-ink`
  values exist for accent text on tinted surfaces.
- Scroll reveals respect `prefers-reduced-motion`; the skip link is the first tab stop.
- Geist and Geist Mono are self-hosted variable fonts (latin subset) under `public/fonts/`.
- Images are lazy-loaded with intrinsic dimensions to avoid layout shift.
