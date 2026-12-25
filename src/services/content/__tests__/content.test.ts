import { mkdtemp, rm } from "node:fs/promises";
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

it("rejects unsafe links and invalid ratings before writing anything", async () => {
  const { form, revision } = await formFor("en", "home");
  for (const href of ["javascript:alert(1)", "//example.org", "/\\example.org"]) {
    form.set("ctaButtons.0.href", href);
    expect(await saveSection("en", "home", revision, form)).toMatchObject({ error: "invalid" });
  }
  const skills = await formFor("en", "skills");
  skills.form.set("categories.0.skills.0.proficiency", "101");
  expect(await saveSection("en", "skills", skills.revision, skills.form)).toMatchObject({
    error: "invalid",
  });
  expect(await getContent("en", "home")).toEqual(defaults.en.home);
});
