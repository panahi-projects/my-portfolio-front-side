import { mkdtemp, rm } from "node:fs/promises";
import { repository } from "../repository";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getContent, getEditor, saveSection } from "../content";
import { defaults, type Section } from "../defaults";
import type { Locale } from "@/content/locale";

const originalDirectory = process.env.PORTFOLIO_DATA_DIR;
let directory: string;

beforeEach(async () => {
  directory = await mkdtemp(join(tmpdir(), "portfolio-content-"));
  process.env.PORTFOLIO_DATA_DIR = directory;
});

afterEach(async () => {
  if (originalDirectory === undefined) delete process.env.PORTFOLIO_DATA_DIR;
  else process.env.PORTFOLIO_DATA_DIR = originalDirectory;
  await rm(directory, { recursive: true, force: true });
});

async function formFor(locale: Locale, section: Section) {
  const { fields, revision } = await getEditor(locale, section);
  const form = new FormData();
  for (const field of fields) form.set(field.path, field.value);
  return { form, revision };
}

it("round-trips the editable fields for every section and locale", async () => {
  for (const locale of ["en", "fa"] as const) {
    for (const section of Object.keys(defaults.en) as Section[]) {
      const { form, revision } = await formFor(locale, section);
      expect(await saveSection(locale, section, revision, form)).toBeNull();
      expect(await getContent(locale, section)).toEqual(defaults[locale][section]);
    }
  }
});

it("edits localized brand descriptions and validates brand links", async () => {
  const { form, revision } = await formFor("en", "projects");
  form.set("trustedBy.0.description", "Exchange platform");
  form.set("trustedBy.0.href", "javascript:alert(1)");
  expect(await saveSection("en", "projects", revision, form)).toMatchObject({ error: "invalid" });
  form.set("trustedBy.0.href", "https://example.com");
  expect(await saveSection("en", "projects", revision, form)).toBeNull();
  expect((await getContent("en", "projects")).trustedBy[0]).toMatchObject({
    description: "Exchange platform",
    href: "https://example.com",
  });
  expect(await getContent("fa", "projects")).toEqual(defaults.fa.projects);
});

it("preserves the other language and rejects a concurrent stale save", async () => {
  const { form, revision } = await formFor("fa", "home");
  form.set("name", "نام جدید");
  form.set("roleChips.0.label", "برنامه‌نویس");
  form.set("roleChips.0.isCompany", "true");
  const results = await Promise.all([
    saveSection("fa", "home", revision, form),
    saveSection("fa", "home", revision, form),
  ]);
  expect(results).toEqual([null, { error: "conflict" }]);
  const home = await getContent("fa", "home");
  expect(home.name).toBe("نام جدید");
  expect(home.roleChips[0].label).toBe("برنامه‌نویس");
  expect(home.roleChips[0].isCompany).toBeUndefined();
  expect(await getContent("en", "home")).toEqual(defaults.en.home);
});

it("rejects unsafe links before writing anything", async () => {
  const { form, revision } = await formFor("en", "home");
  for (const href of ["javascript:alert(1)", "//example.org", "/\\example.org"]) {
    form.set("ctaButtons.0.href", href);
    expect(await saveSection("en", "home", revision, form)).toMatchObject({ error: "invalid" });
  }
  expect(await getContent("en", "home")).toEqual(defaults.en.home);
});

it("keeps legacy names and saves ordered skills and icons independently per locale", async () => {
  await repository.save("en", "skills", {
    revision: "",
    values: {
      "categories.0.name": "Languages I use",
      "categories.0.skills.0.name": "JS",
      "categories.0.skills.0.proficiency": "80",
    },
  });
  const { form, revision } = await formFor("en", "skills");
  const { categories } = await getContent("en", "skills");
  expect(categories[0].name).toBe("Languages I use");
  expect(categories[0].skills[0]).toEqual({ name: "JS", icon: "javascript" });
  categories[0].skills = [
    categories[0].skills[1],
    { name: "Go", icon: "go" },
    categories[0].skills[0],
  ];
  categories[1].skills = [];
  form.set("categories", JSON.stringify(categories));
  expect(await saveSection("en", "skills", revision, form)).toBeNull();
  expect(await getContent("en", "skills")).toEqual({ categories });
  expect(await getContent("fa", "skills")).toEqual(defaults.fa.skills);
  expect(await saveSection("en", "skills", revision, form)).toEqual({ error: "conflict" });
});

it("rejects malformed or duplicate skills and unrecognized icon paths", async () => {
  const { form, revision } = await formFor("en", "skills");
  const { categories } = await getContent("en", "skills");
  for (const invalid of [
    { name: "   ", icon: "generic" },
    { name: "JavaScript", icon: "javascript" },
    { name: "Custom", icon: "../../private" },
  ]) {
    categories[0].skills[1] = invalid;
    form.set("categories", JSON.stringify(categories));
    expect(await saveSection("en", "skills", revision, form)).toMatchObject({
      error: "invalidSkills",
    });
  }
  expect(await getContent("en", "skills")).toEqual(defaults.en.skills);
});
