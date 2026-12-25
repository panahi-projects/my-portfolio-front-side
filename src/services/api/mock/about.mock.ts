import { resumeHref } from "@/content/resume";
import type { AboutData } from "@/features/about/types";

export const aboutMock: AboutData = {
  bio:
    "I'm Saeed Panahi, a Senior Software Engineer with 7+ years of experience building " +
    "web applications. As a full-stack developer, I build interfaces with React.js and Next.js, " +
    "design APIs with TypeScript, Nest.js, Python and FastAPI, and work with MongoDB and Redis. " +
    "I currently build the crypto wallet experience at Balinex.",
  location: "Shiraz, Iran",
  availabilityStatus: "Open to opportunities & collaborations",
  currentFocus: [
    {
      emoji: "⚡",
      title: "Full-stack performance",
      description:
        "Improving performance from database queries and API responses to Core Web Vitals.",
    },
    {
      emoji: "🧩",
      title: "Design systems & form builders",
      description: "Reusable, themeable component libraries and schema-driven UI generators.",
    },
    {
      emoji: "🧪",
      title: "Testing & quality",
      description: "TDD with Jest, Vitest and RTL — keeping coverage above 80%.",
    },
    {
      emoji: "🤖",
      title: "AI-assisted engineering",
      description: "Exploring AI agents & models to ship better software, faster.",
    },
  ],
  education: [
    {
      institution: "University of Applied Science & Technology, Shiraz",
      degree: "B.S.E. in Information Technology",
      period: "2016",
    },
    {
      institution: "Pishtazan University",
      degree: "A.S. in Computer Software Engineering",
      period: "2014",
    },
  ],
  cvUrl: resumeHref,
};
