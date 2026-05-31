import type { AboutData } from "@/features/about/types";

export const aboutMock: AboutData = {
  bio:
    "I'm Saeed Panahi, a Senior Software Engineer with 7+ years of experience building " +
    "high-performance, scalable web applications. I'm an expert in React.js, Next.js and " +
    "TypeScript with a strong focus on clean code, UI/UX collaboration and Agile development. " +
    "I currently craft the crypto wallet experience at Balinex, and I have a proven history of " +
    "driving efficiency, modularizing systems and delivering measurable business results.",
  location: "Shiraz, Iran",
  availabilityStatus: "Open to opportunities & collaborations",
  currentFocus: [
    {
      emoji: "⚡",
      title: "Performance-first UIs",
      description: "Optimizing Core Web Vitals for instant, accessible experiences on any device.",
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
  cvUrl: "/assets/saeed-panahi-resume.pdf",
};
