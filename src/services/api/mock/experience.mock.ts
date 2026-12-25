import { projectsMock } from "./projects.mock";
import type { ExperienceData } from "@/features/experience/types";

function brand(name: string) {
  const item = projectsMock.trustedBy.find((entry) => entry.name === name);
  if (!item) return undefined;
  return { logo: item.logo, surface: item.surface, color: item.color };
}

export const experienceMock: ExperienceData = {
  experiences: [
    {
      company: "Balinex",
      brand: brand("Balinex"),
      role: "Senior Front-End Developer",
      startDate: "2025-09",
      endDate: null,
      location: "Crypto exchange · Full-Time / Remote",
      current: true,
      achievements: [
        "Redesigned the customer and admin panels for the crypto exchange.",
        "Built a new customer profile, dashboard and admin interface with React, Next.js and TypeScript.",
      ],
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      company: "CafeArz",
      brand: brand("CafeArz"),
      role: "Senior Software Developer",
      startDate: "2025-05",
      endDate: "2025-09",
      location: "Payment services · Part-Time / On-Site",
      current: false,
      achievements: [
        "Improved Core Web Vitals and nearly halved the time to display the largest page element (LCP).",
        "Refactored components, split bundles and helped migrate the admin panel in stages.",
      ],
      techStack: ["React", "Next.js", "TypeScript", "Core Web Vitals"],
    },
    {
      company: "Tecnotree Finland",
      brand: brand("Tecnotree"),
      role: "Senior Software Developer / Flow Designer",
      startDate: "2021-09",
      endDate: "2025-05",
      location: "Telecom · Full-Time / Remote",
      current: false,
      achievements: [
        "Built a React and Next.js form builder that cut form creation time by 50%.",
        "Reviewed code, shared practices across the team and helped raise test coverage above 80%.",
        "Designed over half of the business workflows using n8n.",
        "Contributed to telecom projects for MTN, Zain, Huawei and Comium.",
      ],
      techStack: ["React", "Next.js", "TypeScript", "Jest", "Redux", "n8n"],
    },
    {
      company: "Bityek",
      brand: brand("Bityek"),
      role: "Senior Front-End Developer",
      startDate: "2024-03",
      endDate: "2024-06",
      location: "Crypto exchange · Part-Time / Remote",
      current: false,
      achievements: ["Built responsive landing pages for the crypto exchange."],
      techStack: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      company: "Atishahr",
      brand: brand("Atishahr"),
      role: "Front-End Developer",
      startDate: "2019-12",
      endDate: "2021-09",
      location: "Fintech · Full-Time / Hybrid",
      current: false,
      achievements: [
        "Worked on the Isfahan Steel web app, BPMN processes for Iran’s Touring and Automobile Club, and C-Pay’s tax system.",
        "Delivered products with Vue.js and Nuxt.js.",
        "Built a WYSIWYG platform that generates web UIs from a JSON Schema.",
      ],
      techStack: ["Vue", "Nuxt", "JavaScript", "Vuetify", "BPMN"],
    },
    {
      company: "MPC",
      brand: brand("MPC"),
      role: "Full-Stack Developer",
      startDate: "2019-02",
      endDate: "2019-07",
      location: "E-Commerce · Full-Time / On-Site",
      current: false,
      achievements: [
        "Led the online store redesign using ASP.NET, Razor, JavaScript and CSS.",
        "Increased sales by 800% within six months through UX optimization and efficient back-end integrations.",
        "Responded to a security incident and hardened the store against malware.",
      ],
      techStack: ["ASP.NET", "Razor", "JavaScript", "CSS"],
    },
  ],
};
