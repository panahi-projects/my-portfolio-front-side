import type { ExperienceData } from "@/features/experience/types";

export const experienceMock: ExperienceData = {
  experiences: [
    {
      company: "Balinex",
      role: "Senior Front-End Developer",
      startDate: "2025-09",
      endDate: null,
      location: "Crypto Currency · Full-Time / Remote",
      current: true,
      achievements: [
        "Implemented new referral campaigns that attracted over 10,000 new users within a single month.",
        "Built the crypto wallet experience with React.js, Next.js and TypeScript.",
      ],
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      company: "Cafearz",
      role: "Senior Front-End Developer",
      startDate: "2025-05",
      endDate: "2025-09",
      location: "PSP · Part-Time / On-Site",
      current: false,
      achievements: [
        "Optimized Core Web Vitals, achieving nearly a 2× improvement in LCP and overall site performance.",
        "Refactored components, implemented code splitting, and supported an incremental migration.",
      ],
      techStack: ["React", "Next.js", "TypeScript", "Core Web Vitals"],
    },
    {
      company: "Tecnotree",
      role: "Senior Front-End Developer",
      startDate: "2021-09",
      endDate: "2025-05",
      location: "Telecom · Full-Time / Remote",
      current: false,
      achievements: [
        "Created a powerful Form Builder for generating forms and UIs with React.js / Next.js, cutting form creation time by 50%.",
        "Conducted code reviews to ensure quality, best practices and team knowledge sharing, bringing code coverage above 80%.",
        "Contributed to projects delivered for major telecom clients including MTN, Zain, Huawei and Comium.",
      ],
      techStack: ["React", "Next.js", "TypeScript", "Jest", "Redux"],
    },
    {
      company: "Bityek",
      role: "Senior Front-End Developer",
      startDate: "2024-03",
      endDate: "2024-06",
      location: "Crypto Currency · Part-Time / Remote",
      current: false,
      achievements: ["Implemented responsive, high-converting landing pages."],
      techStack: ["React", "Next.js", "Tailwind CSS"],
    },
    {
      company: "Atishahr",
      role: "Front-End Developer",
      startDate: "2019-12",
      endDate: "2021-09",
      location: "Fintech · Full-Time / Hybrid",
      current: false,
      achievements: [
        "Contributed to major client projects: a steel company, a tourism-center BPMN system, and the C-Pay taxing system.",
        "Delivered products with Vue.js and Nuxt.js.",
        "Built a WYSIWYG platform that generates web UIs from a JSON Schema.",
      ],
      techStack: ["Vue", "Nuxt", "JavaScript", "Vuetify", "BPMN"],
    },
    {
      company: "MPC",
      role: "Full-Stack Developer",
      startDate: "2019-02",
      endDate: "2019-07",
      location: "E-Commerce · Full-Time / On-Site",
      current: false,
      achievements: [
        "Led the redesign of an online shopping platform using ASP.NET, Razor, Express.js, JavaScript and CSS, enhancing UX/UI and performance.",
        "Increased sales by 800% within six months through UX optimization and efficient back-end integrations.",
        "Hardened the platform against malware and security threats.",
      ],
      techStack: ["ASP.NET", "Razor", "Express.js", "JavaScript", "CSS"],
    },
  ],
};
