import type { projects } from "@/content/projects";

export type ProjectLabels = { [K in keyof typeof projects]: string };

export interface TrustedBy {
  /** Company / client name. */
  name: string;
  description: string;
  href: string;
  logo: string;
  color: string;
  surface?: string;
}

export interface Project {
  /** Stable slug (used as React key and in links). */
  slug: string;
  /** Card title (shown below the image). */
  title: string;
  /** One-line subtitle. */
  subtitle: string;
  /** Optional cover under /public, overriding the project's illustration. */
  image?: string;
  /** Where clicking the card leads. External URL or "#". */
  href: string;
  /** Short tag/category badge, e.g. "Crypto". */
  tag: string;
  /** Tech chips shown on the card. */
  tech: string[];
  /** Accent color used for the card's hover glow. */
  accent: string;
}

export interface ProjectsData {
  trustedBy: TrustedBy[];
  projects: Project[];
}
