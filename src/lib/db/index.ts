/*
 * SQLite connection singleton + auto-migration + auto-seed.
 *
 * LIARA DEPLOYMENT:
 *   Mount a Liara Disk to the path: /app/db
 *   This ensures portfolio.db persists across deploys and restarts.
 *   In the Liara dashboard: App → Disks → Create Disk → Mount at /app/db
 *   No separate database service is needed.
 *
 * The DB file resolves to `<cwd>/db/portfolio.db`. In production `next start`
 * runs from /app, so the file lands at /app/db/portfolio.db — i.e. on the disk.
 */
import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import { runMigrations } from "./migrations";
import { seedIfEmpty } from "./seed";

const DB_DIR = path.join(process.cwd(), "db");
const DB_PATH = path.join(DB_DIR, "portfolio.db");

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!_db) {
    // Ensure the directory exists (locally; on Liara it's the mounted disk).
    fs.mkdirSync(DB_DIR, { recursive: true });

    _db = new Database(DB_PATH);
    _db.pragma("journal_mode = WAL");
    _db.pragma("foreign_keys = ON");

    runMigrations(_db);
    seedIfEmpty(_db);
  }
  return _db;
}
