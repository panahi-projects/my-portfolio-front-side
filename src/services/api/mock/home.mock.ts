import type { HomeData } from "@/features/home/types";
import { home } from "@/content/home";
import { devArticles } from "@/content/articles";

export const homeMock: HomeData = {
  banner: home.banner,
  name: "Saeed",
  lastName: "Panahi",
  title: "Senior Software Engineer",
  tagline: [
    "Building full-stack web applications",
    "Crafting clean, maintainable code",
    "Shipping delightful user experiences",
    "Designing APIs with FastAPI and Nest.js",
    "Connecting React to Python and Node.js",
  ],
  intro:
    "I'm a Senior Software Engineer with 8+ years of experience building web applications. " +
    "As a full-stack developer, I work across React interfaces, Python and Node.js APIs, " +
    "and databases. At Balinex, I build the customer dashboard and admin panel.",
  roleChips: [
    { label: "Senior Software Engineer", dotColor: "#c084fc" },
    { label: "Forward Development Engineering", dotColor: "#4ade80" },
    { label: "Full-Stack Developer", dotColor: "#f59e0b" },
    { label: "React · Next.js · Python · Nest.js", dotColor: "#38bdf8" },
    { label: "Balinex", isCompany: true },
  ],
  ctaButtons: [
    { label: "Projects", href: "/projects", variant: "filled", icon: "folder" },
    { label: "About Me", href: "/about", variant: "outline", icon: "account" },
    { label: "Contact", href: "/contact", variant: "outline", icon: "mail" },
  ],
  socialLinks: [
    { label: "GitHub", href: "https://github.com/panahi-projects", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/saeed-panahi-developer92/",
      icon: "linkedin",
    },
    { label: "Website", href: "https://panahi-projects.ir", icon: "tableau" },
    { label: "Medium", href: "#", icon: "medium" },
    { label: "LeetCode", href: "#", icon: "leetcode" },
    { label: "Email", href: "mailto:panahi.projects@gmail.com", icon: "email" },
    devArticles,
  ],
  stats: [
    { value: "8+", label: "Years in software" },
    { value: "50%", label: "Less time building forms" },
    { value: "800%", label: "MPC sales growth" },
    { value: "80%+", label: "Test coverage" },
  ],
};
