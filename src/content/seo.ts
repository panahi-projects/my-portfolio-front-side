/**
 * Centralized SEO / social-share config.
 *
 * Next 16 merges `metadata` exports **shallowly** — a page that defines its own
 * `openGraph` replaces the layout's entirely. So every page builds a *complete*
 * Open Graph + Twitter card via `pageMetadata()` rather than relying on inheritance.
 *
 * The canonical base URL is read from `NEXT_PUBLIC_SITE_URL` (set it per
 * environment) and falls back to the production domain.
 */
import type { Metadata } from "next";

const RAW_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://panahi-projects.ir";

/** Absolute site origin, no trailing slash. Used for `metadataBase`, canonicals, sitemap. */
export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const SITE = {
  /** Person / brand name. */
  name: "Saeed Panahi",
  /** Full default <title> and OG title for the home page. */
  title: "Saeed Panahi — Senior Software Engineer",
  /** Short label for og:site_name and the PWA manifest. */
  shortName: "Saeed's Portfolio",
  /** Applied to child page titles, e.g. "About · Saeed Panahi". */
  titleTemplate: "%s · Saeed Panahi",
  /** Site-wide fallback description. */
  description:
    "Saeed Panahi — Senior Software Engineer with 7+ years building fast, accessible web apps in JavaScript, TypeScript, React & Next.js. Explore my work.",
  keywords: [
    "Saeed Panahi",
    "Senior Software Engineer",
    "Frontend Developer",
    "Full-stack Developer",
    "React",
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Web Developer",
    "UI Engineer",
    "Portfolio",
  ],
  /** The social-share preview image (homepage screenshot). ~1.91:1 is ideal; this is close. */
  ogImage: {
    url: "/assets/images/desktop-view.png",
    width: 1919,
    height: 908,
    alt: "Saeed Panahi's VS Code-themed developer portfolio",
  },
  locale: "en_US",
  /** Browser UI / PWA theme color — matches the default-dark editor background. */
  themeColor: "#0e1020",
} as const;

interface PageMetaInput {
  /** Short page title, e.g. "About". The home page passes its full title. */
  title: string;
  description: string;
  /** Route path beginning with "/" (e.g. "/about"); "/" for the home page. */
  path: string;
}

/**
 * Build a full `Metadata` object for a page — canonical URL plus complete
 * Open Graph + Twitter cards so the link preview (image + title + description)
 * renders correctly on every platform regardless of metadata merge order.
 */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const isHome = path === "/";
  const ogTitle = isHome ? SITE.title : `${title} · ${SITE.name}`;

  return {
    // `{ absolute }` bypasses the layout's title template for the home page.
    title: isHome ? { absolute: SITE.title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.shortName,
      url: path,
      title: ogTitle,
      description,
      locale: SITE.locale,
      images: [SITE.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [SITE.ogImage.url],
    },
  };
}

/** Per-page SEO copy, kept in one place next to the rest of the content layer. */
export const pageSeo = {
  home: {
    title: SITE.title,
    description: SITE.description,
    path: "/",
  },
  about: {
    title: "About",
    description:
      "Meet Saeed Panahi — a Senior Software Engineer specializing in JavaScript, TypeScript, React & Next.js. My background, current focus and education.",
    path: "/about",
  },
  projects: {
    title: "Projects",
    description:
      "Web apps & products Saeed Panahi has designed, built and shipped with React, Next.js and TypeScript — a selection of his best work.",
    path: "/projects",
  },
  skills: {
    title: "Skills",
    description:
      "Saeed Panahi's technical toolkit — JavaScript, TypeScript, React, Next.js and the technologies he builds production apps with.",
    path: "/skills",
  },
  experience: {
    title: "Experience",
    description:
      "7+ years of Saeed Panahi's software engineering experience — the roles, teams and companies he's built for.",
    path: "/experience",
  },
  contact: {
    title: "Contact",
    description:
      "Get in touch with Saeed Panahi for engineering roles, freelance projects or collaboration. Let's build something together.",
    path: "/contact",
  },
  hobbies: {
    title: "Passions",
    description:
      "Beyond the code — Saeed Panahi's passions: painting, food, travel and the things that keep him curious and creative.",
    path: "/hobbies",
  },
  readme: {
    title: "README",
    description:
      "A quick README for Saeed Panahi's portfolio — who he is, what he builds and how this VS Code-themed site was made.",
    path: "/readme",
  },
} as const;
