import { skillsMock } from "@/services/api/mock/skills.mock";

const normalize = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[.\s/-]/g, "");

const icons = new Map<string, string>();
for (const { skills } of skillsMock.categories) {
  for (const { name, icon } of skills) {
    icons.set(normalize(name), icon);
    icons.set(normalize(icon), icon);
  }
}
for (const slug of [
  "go",
  "rust",
  "postgresql",
  "graphql",
  "kubernetes",
  "mysql",
  "django",
  "angular",
  "svelte",
  "linux",
  "figma",
  "firebase",
]) {
  icons.set(slug, slug);
}
icons.set("postgres", "postgresql");
icons.set("golang", "go");

export const skillIcons = new Set([...icons.values(), "generic"]);
export const skillIcon = (name: string) => icons.get(normalize(name)) ?? "generic";
export const maxSkills = 50;
export const maxSkillName = 80;
