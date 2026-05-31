/**
 * Pool of canned assistant replies for the mock Copilot chat. Picked at random
 * when the user sends a message (see CopilotContext.sendMessage). Content is
 * drawn from Saeed's INFO so it reads plausibly without a real backend.
 */
export const MOCK_REPLIES: string[] = [
  "Saeed Panahi is a Senior Software Engineer with 7+ years of experience, currently building the crypto wallet experience at Balinex. He specializes in crafting clean, performant UIs with React, Next.js, Vue and TypeScript.",
  "His core stack is JavaScript & TypeScript with React/Next.js and Vue/Nuxt. On the styling side he reaches for Tailwind, Sass and CSS3, and he tests with Jest, Vitest and React Testing Library.",
  "Saeed works full-stack when needed — NestJS, Express, C#, MongoDB, Redis and RabbitMQ all show up in his projects, alongside Docker, Webpack and Vite for tooling.",
  "Want to reach Saeed? Email him at panahi.projects@gmail.com, connect on LinkedIn (linkedin.com/in/saeed-panahi-developer92), or check out his code on GitHub (github.com/panahi-projects).",
  "At Balinex, Saeed shipped referral campaigns that brought in over 10,000 new users within a single month, and built the wallet UI with React, Next.js and TypeScript.",
  "At Tecnotree he created a powerful Form Builder that cut form-creation time by 50% and helped push the project's code coverage above 80% — work that reached telecom giants like MTN, Zain and Huawei.",
  "State management? Saeed is comfortable with both Zustand and Redux, and picks whichever fits the project's complexity rather than reaching for the heaviest tool by default.",
  "He cares a lot about developer experience and code quality — strict TypeScript, SOLID & DDD principles, and a solid TDD setup are non-negotiables in his projects.",
  "Performance is a focus: at Cafearz he optimized Core Web Vitals for nearly a 2× improvement in LCP, and earlier at MPC his UX work lifted sales by 800% in six months.",
  "The best way to support Saeed is to connect on LinkedIn, share his work, or reach out about collaborations and opportunities — he's always open to a good conversation.",
];
