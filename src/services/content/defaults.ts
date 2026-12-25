import { readme } from "@/content/readme";
import { readmeFa } from "@/content/readme.fa";
import { persian } from "../api/fa";
import { homeMock } from "../api/mock/home.mock";
import { aboutMock } from "../api/mock/about.mock";
import { skillsMock } from "../api/mock/skills.mock";
import { experienceMock } from "../api/mock/experience.mock";
import { projectsMock } from "../api/mock/projects.mock";
import { hobbiesMock } from "../api/mock/hobbies.mock";
import { contactMock } from "../api/mock/contact.mock";

const en = {
  home: homeMock,
  about: aboutMock,
  skills: skillsMock,
  experience: experienceMock,
  projects: projectsMock,
  hobbies: hobbiesMock,
  contact: contactMock,
  readme: { banner: readme.banner as string, body: readme.body as string },
};

export type Portfolio = typeof en;
export type Section = keyof Portfolio;
export const defaults = { en, fa: { ...persian, readme: readmeFa } satisfies Portfolio };

export function isSection(value: unknown): value is Section {
  return typeof value === "string" && Object.hasOwn(en, value);
}
