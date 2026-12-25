# Project context

Saeed Panahi’s portfolio presents his experience, skills, projects, and résumé in a VS Code-inspired shell. Visitors open sections as editor tabs on desktop and use a simplified navigation menu on mobile.

> Basis · npm · `next@16.2.6`, `react@19.2.4`, `typescript@5`, `tailwindcss@4`, `jest@30` · generated 2026-12-25 · commit `20c6bca`

## Architecture

- `src/app/` is the Next.js App Router. The server renders all eight portfolio pages on request (`/`, `/about`, `/skills`, `/experience`, `/projects`, `/contact`, `/readme`, and `/hobbies`). The root layout sets `lang="en"` and `dir="ltr"`. The language switch sets a cookie and only the main content uses the selected language and direction.
- Pages are thin Server Components that render feature views in `src/features/<feature>/`. Interactive components use `"use client"`. Strict TypeScript maps `@/*` to `src/*`.
- Pages load typed defaults from `src/services/api/` and `src/content/` with per-language overrides from `src/services/content/`. The page services apply the current language. The public site works without sign-in.
- `src/features/layout/` owns the shell and the `PAGES` navigation registry. `TabsContext` tracks open tabs and derives the active tab from the current URL. The Copilot pane uses scripted replies. Theme, open tabs, and Copilot state persist in `localStorage`, while the settings panel’s open state is transient.
- `src/styles/globals.css` maps CSS variables to Tailwind v4 utilities through `@theme inline`. Six theme files live in `src/styles/themes/`. `ThemeInitScript` applies the stored theme before hydration, with `default-dark` as the fallback. Framer Motion handles UI animation, Embla powers the projects carousel, and public images and the résumé live in `public/assets/`.

## Local development

- CI uses Node.js 22. Install with `npm install`. On Linux, use `npm install --package-lock=false` to resolve Linux native dependencies while keeping the tracked lockfile intact. The lockfile omits Linux binaries for Lightning CSS and Tailwind Oxide, so CI regenerates it during installation.
- Run `npm run dev` for port 3000 or `npm run start:dev` for port 3001. Run `npm run build` for production and follow the [standalone deployment steps](README.md#deployment). Dev and build use Turbopack. `next.config.ts` enables standalone output for Liara.
- Run `npm run lint`, `npm test`, and `npm run build` to match the CI checks. `npm run format:check` checks Prettier formatting. Jest uses jsdom and React Testing Library, with `renderWithProviders` in `src/test-utils/render.tsx` for components that need app context.
- The public site runs without environment variables. Set `ADMIN_PASSWORD` to enable `/admin` and `PORTFOLIO_DATA_DIR` to the persistent data directory on deployment. See [admin and persistence](README.md#admin-and-persistence). Set `NEXT_PUBLIC_SITE_URL` to override the base URL for SEO metadata, the sitemap, and robots. The contact form uses React Hook Form and Zod. Set `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` together to enable EmailJS delivery. Otherwise the form opens the visitor’s mail client. See [Contact email setup](CONTACT_EMAIL_SETUP.md).

## Common changes

- For a new portfolio section, add the App Router page, its feature view, a `PAGES` entry in `src/features/layout/constants/pages.ts`, the matching navigation label in `src/content/common.ts`, and metadata in `src/content/seo.ts`. The sitemap reads its routes from `pageSeo`.
- For a new theme, add its CSS token file, import it from `globals.css`, and register the theme in `src/features/theme/constants/themes.ts`.
- Before changing framework code, follow [AGENTS.md](AGENTS.md) and read the relevant guide in `node_modules/next/dist/docs/`. The locale-prefixed examples in `CLAUDE.md` describe an older layout.
