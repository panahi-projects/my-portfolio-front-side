/*
 * First-run seeding.
 *
 * On first startup (when `_meta.seeded` is absent) the database is populated
 * from the project's existing mock layer, then `seeded = true` is recorded so
 * subsequent boots skip seeding. This means the public site shows real data
 * immediately after the first deploy with zero manual data entry.
 *
 * The mock files remain the single source of seed truth; the public pages no
 * longer read them at runtime (they go through the API).
 */
import type Database from "better-sqlite3";

import { homeMock } from "@/services/api/mock/home.mock";
import { aboutMock } from "@/services/api/mock/about.mock";
import { skillsMock } from "@/services/api/mock/skills.mock";
import { experienceMock } from "@/services/api/mock/experience.mock";
import { contactMock } from "@/services/api/mock/contact.mock";
import { common } from "@/content/common";
import { DEFAULT_THEME } from "@/features/theme/constants/themes";

export function seedIfEmpty(db: Database.Database): void {
  const meta = db
    .prepare("SELECT value FROM _meta WHERE key = 'seeded'")
    .get() as { value: string } | undefined;
  if (meta?.value === "true") return;

  const seed = db.transaction(() => {
    // --- profile (singleton) ---------------------------------------------
    db.prepare(
      `INSERT INTO profile (id, name, last_name, title, intro, tagline, role_chips, cta_buttons, social_links, stats)
       VALUES (1, @name, @last_name, @title, @intro, @tagline, @role_chips, @cta_buttons, @social_links, @stats)`
    ).run({
      name: homeMock.name,
      last_name: homeMock.lastName,
      title: homeMock.title,
      intro: homeMock.intro,
      tagline: JSON.stringify(homeMock.tagline),
      role_chips: JSON.stringify(homeMock.roleChips),
      cta_buttons: JSON.stringify(homeMock.ctaButtons),
      social_links: JSON.stringify(homeMock.socialLinks),
      stats: JSON.stringify(homeMock.stats),
    });

    // --- about (singleton) ------------------------------------------------
    db.prepare(
      `INSERT INTO about (id, bio, location, availability_status, current_focus, education, cv_url)
       VALUES (1, @bio, @location, @availability_status, @current_focus, @education, @cv_url)`
    ).run({
      bio: aboutMock.bio,
      location: aboutMock.location,
      availability_status: aboutMock.availabilityStatus,
      current_focus: JSON.stringify(aboutMock.currentFocus),
      education: JSON.stringify(aboutMock.education),
      cv_url: aboutMock.cvUrl,
    });

    // --- contact (singleton) ---------------------------------------------
    db.prepare(
      `INSERT INTO contact (id, email, location, timezone, social_links)
       VALUES (1, @email, @location, @timezone, @social_links)`
    ).run({
      email: contactMock.email,
      location: contactMock.location,
      timezone: contactMock.timezone,
      social_links: JSON.stringify(contactMock.socialLinks),
    });

    // --- settings (singleton) --------------------------------------------
    db.prepare(
      `INSERT INTO settings (id, meta_title, meta_description, default_theme)
       VALUES (1, @meta_title, @meta_description, @default_theme)`
    ).run({
      meta_title: common.app.title,
      meta_description: `${common.app.name} — ${homeMock.title}`,
      default_theme: DEFAULT_THEME,
    });

    // --- skills (collection) — flatten categories, preserve order --------
    const insertSkill = db.prepare(
      `INSERT INTO skills (name, icon, proficiency, category, sort_order)
       VALUES (@name, @icon, @proficiency, @category, @sort_order)`
    );
    let skillOrder = 0;
    for (const category of skillsMock.categories) {
      for (const skill of category.skills) {
        insertSkill.run({
          name: skill.name,
          icon: skill.icon,
          proficiency: skill.proficiency,
          category: category.name,
          sort_order: skillOrder++,
        });
      }
    }

    // --- experience (collection) -----------------------------------------
    const insertExp = db.prepare(
      `INSERT INTO experience (company, role, start_date, end_date, location, current, achievements, tech_stack, sort_order)
       VALUES (@company, @role, @start_date, @end_date, @location, @current, @achievements, @tech_stack, @sort_order)`
    );
    experienceMock.experiences.forEach((exp, index) => {
      insertExp.run({
        company: exp.company,
        role: exp.role,
        start_date: exp.startDate,
        end_date: exp.endDate,
        location: exp.location,
        current: exp.current ? 1 : 0,
        achievements: JSON.stringify(exp.achievements),
        tech_stack: JSON.stringify(exp.techStack),
        sort_order: index,
      });
    });

    db.prepare("INSERT INTO _meta (key, value) VALUES ('seeded', 'true')").run();
  });

  seed();
}
