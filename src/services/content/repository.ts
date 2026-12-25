import "server-only";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { dirname, join } from "node:path";
import { z } from "zod";
import type { Locale } from "@/content/locale";
import type { Section } from "./defaults";

const documentSchema = z.strictObject({
  revision: z.uuid(),
  values: z.record(z.string(), z.string()),
});

type Snapshot = { revision: string; values: Record<string, string> };

export interface ContentRepository {
  read(locale: Locale, section: Section): Promise<Snapshot>;
  save(locale: Locale, section: Section, changes: Snapshot): Promise<boolean>;
}

function filename(locale: Locale, section: Section) {
  return join(process.env.PORTFOLIO_DATA_DIR || ".portfolio-data", `${locale}-${section}.json`);
}

async function read(locale: Locale, section: Section): Promise<Snapshot> {
  try {
    const json = await readFile(filename(locale, section), "utf8");
    return documentSchema.parse(JSON.parse(json));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { revision: "", values: {} };
    throw error;
  }
}

// Serialize revision checks and atomic replacements in the single Next.js process.
let pending = Promise.resolve();
export const repository: ContentRepository = {
  read,
  save(locale, section, changes) {
    const write = pending.then(async () => {
      const current = await read(locale, section);
      if (current.revision !== changes.revision) return false;
      const path = filename(locale, section);
      const revision = randomUUID();
      const temporary = `${path}.${revision}.tmp`;
      await mkdir(dirname(path), { recursive: true, mode: 0o700 });
      try {
        await writeFile(temporary, JSON.stringify({ revision, values: changes.values }), {
          flag: "wx",
          mode: 0o600,
        });
        await rename(temporary, path);
      } finally {
        await unlink(temporary).catch(() => {});
      }
      return true;
    });
    pending = write.then(
      () => {},
      () => {}
    );
    return write;
  },
};
