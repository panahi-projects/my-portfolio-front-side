import { devArticles } from "./articles";

export const readme = {
  title: "README.md",
  banner: "My work, tools and ways to get in touch.",
  /** Markdown body rendered on the README page. */
  body: `# I'm Saeed Panahi

> **Senior Software Engineer** · Full-stack developer with 8+ years building web applications.
> 📍 Shiraz, Iran · ✉️ [panahi.projects@gmail.com](mailto:panahi.projects@gmail.com) · 🌐 [panahi-projects.ir](https://panahi-projects.ir)

---

## About Me

I'm a full-stack developer working with **TypeScript** and **Python**. I build interfaces
with **React** and **Next.js**, design APIs with **FastAPI** and **Nest.js**, and work
with **MongoDB** and **Redis**. At **Balinex**, I redesigned the customer and admin panels and built the new profile and dashboard.

I work with designers and developers across cultures. I lead code reviews, help teams troubleshoot problems and turn recurring tasks into workflows with **n8n**.

My [GitHub profile](https://github.com/panahi-projects) includes open-source work and experiments. I also publish packages such as [React Forminate](https://www.npmjs.com/package/react-forminate).

## What I do

- **Full-Stack Engineering** — React.js, Next.js, Vue/Nuxt, Nest.js, Python, FastAPI
- **Design Systems & Form Builders** — reusable, themeable component libraries
- **Performance** — Core Web Vitals, SSR/SSG/ISR, Technical SEO
- **Architecture** — modular SaaS applications, monorepos and design patterns
- **Quality** — TDD with Jest and Vitest, SOLID, DDD and CI/CD

## Languages & Tools

\`\`\`json
{
  "languages":  ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3", "C#"],
  "frameworks": ["React", "Next.js", "Vue", "Nuxt", "Nest.js", "FastAPI", "Express"],
  "styling":    ["Tailwind CSS", "Sass", "MUI", "Shadcn/ui", "Bootstrap"],
  "state":      ["Zustand", "Redux"],
  "testing":    ["Jest", "Vitest", "RTL"],
  "backend":    ["Node.js", "MongoDB", "Redis", "RabbitMQ", "Mongoose", "Prisma (basic)"],
  "tooling":    ["Git", "Vite", "Webpack", "Docker", "Figma", "n8n", "Jira", "MCP", "Liara"]
}
\`\`\`

## Experience at a glance

| Company   | Role                        | Focus                              |
| --------- | --------------------------- | ---------------------------------- |
| Balinex   | Senior Front-End Developer  | Customer and admin panels         |
| CafeArz   | Senior Software Developer  | Core Web Vitals · ~2× LCP          |
| Tecnotree Finland | Senior Software Developer / Flow Designer | Form builder, n8n workflows and 80%+ test coverage |
| Bityek | Senior Front-End Developer | Responsive landing pages |
| Atishahr  | Front-End Developer         | WYSIWYG JSON-Schema UI builder     |
| MPC       | Full-Stack Developer        | E-commerce · +800% sales           |

## Education

- **B.S.E. Information Technology** — University of Applied Science & Technology, Shiraz (2016)
- **A.S. Computer Software Engineering** — Pishtazan University (2014)

## How to reach me

- **Email:** [panahi.projects@gmail.com](mailto:panahi.projects@gmail.com)
- **LinkedIn:** [in/saeed-panahi-developer92](https://www.linkedin.com/in/saeed-panahi-developer92/)
- **GitHub:** [@panahi-projects](https://github.com/panahi-projects)
- **Dev.to** [${devArticles.label}](${devArticles.href})
- **Website:** [panahi-projects.ir](https://panahi-projects.ir)

---

_Thanks for stopping by — made with 💜 by Saeed Panahi._
`,
} as const;
