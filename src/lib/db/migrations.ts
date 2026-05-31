/**
 * Schema definition (DDL).
 *
 * All `CREATE TABLE IF NOT EXISTS` / index statements live here and run on
 * first `getDb()` call. Conventions:
 *   - INTEGER PRIMARY KEY AUTOINCREMENT for ids
 *   - Arrays/objects stored as JSON TEXT (parsed/serialized in repositories)
 *   - created_at / updated_at TEXT defaulting to datetime('now')
 *   - Singletons (profile, about, contact, settings) pin a single row at id = 1
 */
import type Database from "better-sqlite3";

const TIMESTAMPS = `
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
`;

export function runMigrations(db: Database.Database): void {
  db.exec(`
    -- Seed/migration bookkeeping --------------------------------------------
    CREATE TABLE IF NOT EXISTS _meta (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    -- Profile (home hero) — singleton at id = 1 -----------------------------
    CREATE TABLE IF NOT EXISTS profile (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      name         TEXT NOT NULL,
      last_name    TEXT NOT NULL,
      title        TEXT NOT NULL,
      intro        TEXT NOT NULL,
      tagline      TEXT NOT NULL DEFAULT '[]',   -- JSON string[]
      role_chips   TEXT NOT NULL DEFAULT '[]',   -- JSON RoleChip[]
      cta_buttons  TEXT NOT NULL DEFAULT '[]',   -- JSON CtaButton[]
      social_links TEXT NOT NULL DEFAULT '[]',   -- JSON HomeSocialLink[]
      stats        TEXT NOT NULL DEFAULT '[]',   -- JSON HomeStat[]
      ${TIMESTAMPS}
    );

    -- About — singleton at id = 1 -------------------------------------------
    CREATE TABLE IF NOT EXISTS about (
      id                  INTEGER PRIMARY KEY AUTOINCREMENT,
      bio                 TEXT NOT NULL,
      location            TEXT NOT NULL,
      availability_status TEXT NOT NULL,
      current_focus       TEXT NOT NULL DEFAULT '[]', -- JSON FocusItem[]
      education           TEXT NOT NULL DEFAULT '[]', -- JSON EducationItem[]
      cv_url              TEXT NOT NULL,
      ${TIMESTAMPS}
    );

    -- Contact info — singleton at id = 1 ------------------------------------
    CREATE TABLE IF NOT EXISTS contact (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      email        TEXT NOT NULL,
      location     TEXT NOT NULL,
      timezone     TEXT NOT NULL,
      social_links TEXT NOT NULL DEFAULT '[]', -- JSON ContactSocialLink[]
      ${TIMESTAMPS}
    );

    -- Site settings — singleton at id = 1 -----------------------------------
    CREATE TABLE IF NOT EXISTS settings (
      id               INTEGER PRIMARY KEY AUTOINCREMENT,
      meta_title       TEXT NOT NULL,
      meta_description TEXT NOT NULL,
      default_theme    TEXT NOT NULL,
      ${TIMESTAMPS}
    );

    -- Skills — collection ----------------------------------------------------
    CREATE TABLE IF NOT EXISTS skills (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL,
      icon        TEXT NOT NULL,
      proficiency INTEGER NOT NULL,
      category    TEXT NOT NULL,
      sort_order  INTEGER NOT NULL DEFAULT 0,
      ${TIMESTAMPS}
    );
    CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
    CREATE INDEX IF NOT EXISTS idx_skills_sort ON skills(sort_order);

    -- Experience — collection ------------------------------------------------
    CREATE TABLE IF NOT EXISTS experience (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      company      TEXT NOT NULL,
      role         TEXT NOT NULL,
      start_date   TEXT NOT NULL,
      end_date     TEXT,                       -- NULL when current
      location     TEXT NOT NULL,
      current      INTEGER NOT NULL DEFAULT 0, -- 0/1 boolean
      achievements TEXT NOT NULL DEFAULT '[]', -- JSON string[]
      tech_stack   TEXT NOT NULL DEFAULT '[]', -- JSON string[]
      sort_order   INTEGER NOT NULL DEFAULT 0,
      ${TIMESTAMPS}
    );
    CREATE INDEX IF NOT EXISTS idx_experience_current ON experience(current);
    CREATE INDEX IF NOT EXISTS idx_experience_start ON experience(start_date);

    -- Contact messages — collection (public submissions) ---------------------
    CREATE TABLE IF NOT EXISTS messages (
      id      INTEGER PRIMARY KEY AUTOINCREMENT,
      name    TEXT NOT NULL,
      email   TEXT NOT NULL,
      subject TEXT,
      message TEXT NOT NULL,
      ${TIMESTAMPS}
    );
    CREATE INDEX IF NOT EXISTS idx_messages_created ON messages(created_at);
  `);
}
