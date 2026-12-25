import { VscBeaker, VscCode, VscLayers, VscSymbolColor, VscTools } from "react-icons/vsc";
import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { skills } from "@/content/skills";
import type { SkillsData } from "@/features/skills/types";
import { SkillLogo } from "../SkillLogo";
import styles from "./SkillsView.module.css";

const categories = [
  { Icon: VscCode, color: "text-[var(--color-accent)]" },
  { Icon: VscLayers, color: "text-[var(--color-statusbar-text)]" },
  { Icon: VscSymbolColor, color: "text-pink-300" },
  { Icon: VscBeaker, color: "text-emerald-300" },
  { Icon: VscTools, color: "text-amber-300" },
];

export function SkillsView({ data, locale = "en" }: { data: SkillsData; locale?: Locale }) {
  const t = locale === "fa" ? fa.skills : skills;

  return (
    <div className="@container mx-auto w-full max-w-6xl px-5 pt-4 pb-10 md:px-10">
      <header className="relative flex min-h-36 items-center justify-between gap-4 py-6 @2xl:min-h-44">
        <div className="relative z-10 max-w-lg">
          <h1 className="text-4xl font-bold tracking-tight @2xl:text-6xl">
            {t.title}
            <span aria-hidden className="text-[var(--color-accent)]">
              _
            </span>
          </h1>
          <p className="text-sidebar-fg mt-3 max-w-md text-sm leading-relaxed @2xl:text-base">
            {t.subtitle}
          </p>
        </div>
        <div aria-hidden className={styles.art}>
          <div className={styles.stack}>
            <span />
            <span />
            <span>
              <VscCode />
            </span>
          </div>
        </div>
      </header>

      {data.categories.every((category) => !category.skills.length) && <p>{t.empty}</p>}
      {data.categories.map((category, index) => {
        if (!category.skills.length) return null;
        const { Icon, color } = categories[index] ?? categories[0];
        return (
          <section
            key={index}
            className="grid items-center gap-4 border-t border-[var(--color-border)] py-5 @4xl:grid-cols-[13rem_1fr]"
          >
            <h2 className="flex items-center gap-3 text-base font-semibold wrap-anywhere">
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-lg bg-current/10 ${color}`}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              {category.name}
            </h2>
            <ul className="grid grid-cols-3 gap-2 @sm:grid-cols-4 @lg:grid-cols-5 @2xl:grid-cols-7 @4xl:gap-3">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="group bg-sidebar flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] px-1 py-3 text-center transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-sidebar-hover)]"
                >
                  <span className="size-8 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
                    <SkillLogo skill={skill} />
                  </span>
                  <span dir="auto" className="text-xs font-medium wrap-anywhere">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
