/** Data contract for the Projects page. */

export interface TrustedBy {
  /** Company / client name. */
  name: string;
  /** Path to a logo under /public, e.g. "/assets/trusted/balinex.svg". */
  logo: string;
}

export interface Project {
  /** Stable slug (used as React key and in links). */
  slug: string;
  /** Card title (shown below the image). */
  title: string;
  /** One-line subtitle. */
  subtitle: string;
  /** Path to the cover image under /public. */
  image: string;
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
