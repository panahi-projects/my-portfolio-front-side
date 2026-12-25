# Saeed Panahi — Portfolio

A personal portfolio for **Saeed Panahi**, styled as a **VS Code editor**: title bar, menu bar, activity bar, file-tree sidebar, editor tabs, status bar, a mock **Copilot** chat pane, a settings panel with live theme switching, and **English / Farsi (RTL)** portfolio content. The editor menus, tabs and file tree stay in English.

![Home page](public/assets/images/desktop-view.webp)

---

## Tech stack & rationale

| Tool                                   | Why                                                              |
| -------------------------------------- | ---------------------------------------------------------------- |
| **Next.js 16** (App Router, Turbopack) | File-based routing, RSC by default, fast dev/build.              |
| **React 19**                           | Latest server/client component model.                            |
| **TypeScript** (strict)                | Type-safe data contracts between the service layer and the UI.   |
| **Tailwind CSS v4** (CSS-first)        | Utility styling with theme tokens defined in CSS — no JS config. |
| **Next.js Server Actions**             | Admin login, publishing and language selection.                  |
| **framer-motion**                      | Pane transitions, drawers and drag-and-drop skill ordering.     |
| **react-hook-form + zod**              | Typed, validated contact form.                                   |
| **zustand**                            | Available for future client state (not yet used).                |
| **Jest + React Testing Library**       | Unit tests for chrome, theme, Copilot, pages, and services.      |

---

## Architecture

Feature-based and SOLID-leaning, with a clear seam between data and presentation.

- **Feature folders** (`src/features/<feature>/`) own their `components/`, `context/`, `hooks/`, `constants/`, and `types/`. Chrome lives in `features/layout`; theming/settings in `features/theme`; each page has its own feature folder.
- The App Router pages in `src/app/` load their data through `src/services/api/` and render feature views. Interactive components use React client state. The root layout supplies the editor shell and UI providers.
- `src/services/content/defaults.ts` pairs the English and Persian defaults. `content.ts` derives editable fields, validates submissions and applies saved overrides. `repository.ts` handles file I/O. To move storage to another service, implement its `ContentRepository` interface and preserve revision checks.
- `/admin` is a separate editor for a single owner. Server Actions handle authentication and publishing, with server-side authorization on each write.

---

## Getting started

```bash
npm install                # on Linux use npm install --package-lock=false, as CI resolves native dependencies separately
npm run dev          # dev server on http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build (also the per-feature verification gate)
npm start            # serve the production build
npm run start:dev    # dev server on port 3001 (when 3000 is taken)
npm test             # Jest unit tests
npm run lint         # ESLint
npm run format       # Prettier --write
```

---

## Admin and persistence

1. Set `ADMIN_PASSWORD` in the server environment or in local `.env.local`. Use a unique random password of at least 16 characters. Restart Next.js after changing it. The public site works when sign-in is disabled.
2. Open `/admin`, sign in, and select a section and language. Edit the fields and select **Publish changes**. Each language saves independently. In Skills, add or remove entries and drag their handles or use the arrow buttons to reorder each category. Empty categories stay hidden on the public page. The README body uses Markdown.
3. For deployment, use one Node.js instance over HTTPS. Set `PORTFOLIO_DATA_DIR=/data/portfolio` and attach the persistent disk named `my-portfolio-disk` as configured in `liara.json`. Ensure the app can write to the mount. Back up this folder before moving hosts.

Local edits default to `.portfolio-data/` under the server working directory. Each JSON file stores one section’s overrides and revision. Writes use atomic file replacement and reject stale edits. Keep the directory private and outside `public/`. Array entries are identified by their position, so migrate saved overrides if you reorder the defaults.

Admin sessions use an HttpOnly cookie and a server-side token verifier. Sessions expire after eight hours, on sign-out or on process restart. The server limits sign-in attempts to eight per minute. Scaling to multiple instances requires shared session storage and a repository that coordinates writes across processes.

## How to…

### Add a page

1. Add an entry to `PAGES` in `src/features/layout/constants/pages.ts` (key, filename, href, icon, `navKey`).
2. Add `nav.<key>` to `src/content/common.ts`.
3. Create the route `src/app/<page>/page.tsx` (server component) that fetches data and renders a view.
4. Add the feature: `src/features/<page>/types/index.ts`, a `*View` component, and localized data under `src/services/api/`. Register both defaults in `src/services/content/defaults.ts` and SEO metadata in `src/content/seo.ts`.

### Theme

Themes are pure CSS. Each lives in `src/styles/themes/<id>.css` scoped under `[data-theme="<id>"]`; `globals.css` re-exports tokens via `@theme inline { … }` so utilities like `bg-titlebar` work. Register a new theme in `src/features/theme/constants/themes.ts`. Switching writes `document.documentElement.dataset.theme` + `localStorage`; `ThemeInitScript` applies the persisted theme pre-hydration (no flash). **Do not add `tailwind.config.ts`.**

### Language

The globe button sets the `portfolio-language` cookie. On a first visit the server uses the browser’s preferred supported language and falls back to English. The same URLs serve both languages. Only the main content switches direction. Section labels live in `src/content/`, Farsi copy in `src/content/fa.ts`, and translated data in `src/services/api/fa.ts` and `src/content/readme.fa.ts`.

## Testing

`npm test` runs Jest + React Testing Library (jsdom). `src/test-utils/render.tsx` provides `renderWithProviders` (Theme + Settings + Tabs + Copilot). Coverage spans layout chrome, theme/settings, the Copilot pane, page views, content validation and persistence, admin sessions and the page services.

---

## Deployment

Run `npm run build` for the standalone Next.js output used by Liara. For self-hosting, copy `public/` and `.next/static/` into the corresponding locations in `.next/standalone/`, then run `node .next/standalone/server.js`. Configure the persistent directory and password above. Use `NEXT_PUBLIC_SITE_URL` for the public origin and see [contact email setup](CONTACT_EMAIL_SETUP.md) for EmailJS.
