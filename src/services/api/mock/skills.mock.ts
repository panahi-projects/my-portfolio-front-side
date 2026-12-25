import type { SkillsData } from "@/features/skills/types";

export const skillsMock: SkillsData = {
  categories: [
    {
      name: "Languages",
      skills: [
        { name: "JavaScript", icon: "javascript" },
        { name: "TypeScript", icon: "typescript" },
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css3" },
        { name: "Python", icon: "python" },
        { name: "C#", icon: "csharp" },
      ],
    },
    {
      name: "Frameworks & Libraries",
      skills: [
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "Vue", icon: "vuejs" },
        { name: "Nuxt", icon: "nuxtjs" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "Nest.js", icon: "nestjs" },
        { name: "Express.js", icon: "express" },
      ],
    },
    {
      name: "Styling & UI",
      skills: [
        { name: "Tailwind CSS", icon: "tailwindcss" },
        { name: "Sass / SCSS", icon: "sass" },
        { name: "MUI", icon: "materialui" },
        { name: "Bootstrap", icon: "bootstrap" },
        { name: "Vuetify", icon: "vuetify" },
      ],
    },
    {
      name: "State & Testing",
      skills: [
        { name: "Zustand", icon: "zustand" },
        { name: "Redux", icon: "redux" },
        { name: "Jest", icon: "jest" },
        { name: "Vitest", icon: "vitest" },
      ],
    },
    {
      name: "Tooling & Backend",
      skills: [
        { name: "Git", icon: "git" },
        { name: "Vite", icon: "vitejs" },
        { name: "Webpack", icon: "webpack" },
        { name: "Docker", icon: "docker" },
        { name: "Node.js", icon: "nodejs" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "Redis", icon: "redis" },
      ],
    },
  ],
};
