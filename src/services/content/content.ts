import "server-only";
import { z } from "zod";
import type { Locale } from "@/content/locale";
import { defaults, type Portfolio, type Section } from "./defaults";
import { repository } from "./repository";
import { parseCategories, storedCategories } from "./skills";

const link = z.union([
  z.url({ protocol: /^https$/ }).refine((value) => value.startsWith("https://")),
  z.string().regex(/^\/(?!\/)[a-zA-Z0-9_./-]*$/),
  z.string().regex(/^mailto:[^\s?]+@[^\s?]+$/),
  z.literal("#"),
]);
const rules = {
  href: link,
  email: z.email(),
  dotColor: z.string().regex(/^#[0-9a-f]{6}$/i),
  accent: z.string().regex(/^#[0-9a-f]{6}$/i),
};
type TextSection = Exclude<Section, "skills">;
const editable: Record<TextSection, string[]> = {
  home: [
    "banner",
    "name",
    "lastName",
    "intro",
    "tagline",
    "roleChips.label",
    "roleChips.dotColor",
    "ctaButtons.label",
    "ctaButtons.href",
    "socialLinks.label",
    "socialLinks.href",
    "stats.value",
    "stats.label",
  ],
  about: [
    "bio",
    "location",
    "availabilityStatus",
    "currentFocus.emoji",
    "currentFocus.title",
    "currentFocus.description",
    "education.institution",
    "education.degree",
    "education.period",
  ],
  experience: [
    "experiences.company",
    "experiences.role",
    "experiences.location",
    "experiences.achievements",
    "experiences.techStack",
  ],
  projects: [
    "trustedBy.name",
    "trustedBy.description",
    "trustedBy.href",
    "projects.title",
    "projects.subtitle",
    "projects.href",
    "projects.tag",
    "projects.tech",
    "projects.accent",
  ],
  hobbies: [
    "intro",
    "paintings.title",
    "foods.name",
    "foods.emoji",
    "foods.note",
    "travel.destination",
    "travel.emoji",
    "travel.note",
    "passions.emoji",
    "passions.title",
    "passions.description",
  ],
  contact: ["email", "socialLinks.label", "socialLinks.href", "socialLinks.handle"],
  readme: ["banner", "body"],
};

export type Field = {
  path: string;
  value: string;
  kind: "text" | "skills" | "color" | "email" | "textarea";
  maxLength: number;
};

function fieldsFor(section: TextSection, source: Portfolio[TextSection]) {
  const fields: Field[] = [];
  function visit(value: unknown, path: string) {
    if (value && typeof value === "object") {
      for (const [name, child] of Object.entries(value)) {
        if (section === "contact" && "icon" in value && value.icon === "email" && name !== "label")
          continue;
        visit(child, path ? path + "." + name : name);
      }
      return;
    }
    if (!editable[section].includes(path.replace(/\.\d+/g, ""))) return;
    const key = path.split(".").at(-1)!;
    if (typeof value !== "string") return;
    const long =
      ["body", "intro", "bio", "description", "subtitle", "note"].includes(key) ||
      path.includes(".achievements.");
    const kind =
      key === "email"
        ? "email"
        : ["accent", "dotColor"].includes(key)
          ? "color"
          : long
            ? "textarea"
            : "text";
    fields.push({
      path,
      value: String(value ?? ""),
      kind,
      maxLength: key === "body" ? 32000 : long ? 4000 : 500,
    });
  }
  visit(source, "");
  return fields;
}

function valid(field: Field, value: unknown): value is string {
  if (typeof value !== "string" || value.length > field.maxLength) return false;
  const key = field.path.split(".").at(-1)!;
  if (Object.hasOwn(rules, key)) return rules[key as keyof typeof rules].safeParse(value).success;
  return value.trim().length > 0;
}

export async function getEditor(locale: Locale, section: Section) {
  const { revision, values } = await repository.read(locale, section);
  if (section === "skills") {
    const categories = storedCategories(defaults[locale].skills.categories, values);
    const fields: Field[] = [
      { kind: "skills", path: "categories", value: JSON.stringify(categories), maxLength: 65536 },
    ];
    return { revision, fields };
  }
  const fields = fieldsFor(section, defaults[locale][section]);
  for (const field of fields) {
    const stored = values[field.path];
    if (valid(field, stored)) field.value = stored;
  }
  return { revision, fields };
}

export async function saveSection(
  locale: Locale,
  section: Section,
  revision: string,
  form: FormData
) {
  const values: Record<string, string> = {};
  if (section === "skills") {
    const categories = parseCategories(form.get("categories"));
    if (!categories) return { error: "invalidSkills" as const };
    values.categories = JSON.stringify(categories);
  } else {
    for (const field of fieldsFor(section, defaults[locale][section])) {
      const value = form.get(field.path);
      if (!valid(field, value)) return { error: "invalid" as const, field: field.path };
      if (value !== field.value) values[field.path] = value;
    }
  }
  const saved = await repository.save(locale, section, { revision, values });
  return saved ? null : { error: "conflict" as const };
}

export async function getContent<K extends Section>(
  locale: Locale,
  section: K
): Promise<Portfolio[K]> {
  const data = JSON.parse(JSON.stringify(defaults[locale][section])) as Portfolio[K];
  const { fields } = await getEditor(locale, section);
  // Only paths derived from the typed defaults reach the object graph.
  for (const { path, value, kind } of fields) {
    const parts = path.split(".");
    const key = parts.pop()!;
    let target = data as unknown as Record<string, unknown>;
    for (const part of parts) target = target[part] as Record<string, unknown>;
    target[key] = kind === "skills" ? JSON.parse(value) : value;
  }
  if ("email" in data) {
    const email = data.socialLinks.find((item) => item.icon === "email");
    if (email) {
      email.href = "mailto:" + data.email;
      email.handle = data.email;
    }
  }
  return data;
}
