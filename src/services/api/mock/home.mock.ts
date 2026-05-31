import type { HomeData } from "@/features/home/types";

export const homeMock: HomeData = {
  name: "Saeed",
  lastName: "Panahi",
  title: "Senior Software Engineer",
  tagline: [
    "Building high-performance UIs",
    "Crafting clean, maintainable code",
    "Shipping delightful user experiences",
    "Turning ideas into interfaces",
    "Optimizing Core Web Vitals",
  ],
  intro:
    "I'm a Senior Software Engineer with 7+ years of experience building intuitive, " +
    "performant interfaces. I work at the intersection of clean code and great UX, " +
    "currently crafting the crypto wallet experience at Balinex.",
  roleChips: [
    { label: "Senior Software Engineer", dotColor: "#c084fc" },
    { label: "Front-End Developer", dotColor: "#4ade80" },
    { label: "Full-Stack Developer", dotColor: "#f59e0b" },
    { label: "JS · TS · React · Next.js", dotColor: "#38bdf8" },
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
  ],
  stats: [
    { value: "7+", label: "Years" },
    { value: "20+", label: "Projects" },
    { value: "800%", label: "Sales Lifted" },
    { value: "∞", label: "Curiosity" },
  ],
};
