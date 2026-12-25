import { MatrixPortrait } from "@/shared/components/MatrixPortrait/MatrixPortrait";
import { FiDownload, FiMapPin } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import type { about } from "@/content/about";
import type { AboutData } from "@/features/about/types";

export function AboutContent({
  data,
  t,
}: {
  data: AboutData;
  t: Record<keyof typeof about, string>;
}) {
  return (
    <>
      <section className="bg-sidebar grid items-center gap-5 rounded-2xl border border-[var(--color-border)] p-5 @xl:grid-cols-[10rem_1fr] @2xl:gap-8 @2xl:p-7 @3xl:grid-cols-[12rem_1fr]">
        <MatrixPortrait labels={t} className="mx-auto w-36 rounded-2xl @xl:w-full" />
        <div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span className="inline-flex items-center gap-2 text-emerald-300">
              <span className="size-2 rounded-full bg-current" />
              {data.availabilityStatus}
            </span>
            <span className="text-sidebar-fg inline-flex items-center gap-2">
              <FiMapPin aria-hidden />
              {data.location}
            </span>
          </div>
          <p className="mt-3 text-sm leading-7 @3xl:text-base @3xl:leading-7">{data.bio}</p>
          <a
            href={data.cvUrl}
            download
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-editor-bg)] hover:brightness-110"
          >
            <FiDownload aria-hidden />
            {t.downloadCv}
          </a>
        </div>
      </section>
      <h2 className="mt-8 mb-4 text-xl font-semibold">{t.currentFocus}</h2>
      <ul className="grid gap-3 @xl:grid-cols-2">
        {data.currentFocus.map((item, i) => (
          <li
            key={i}
            className="group bg-sidebar flex gap-4 rounded-xl border border-[var(--color-border)] p-5 hover:border-[var(--color-accent)]"
          >
            <span
              aria-hidden
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--color-sidebar-hover)] text-xl motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
            >
              {item.emoji}
            </span>
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sidebar-fg mt-1.5 text-sm leading-relaxed">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <h2 className="mt-8 mb-4 text-xl font-semibold">{t.education}</h2>
      {data.education.map((edu, i) => (
        <div key={i} className="flex items-start gap-4 border-t border-[var(--color-border)] py-5">
          <LuGraduationCap
            className="mt-0.5 size-6 shrink-0 text-[var(--color-accent)]"
            aria-hidden
          />
          <div className="flex flex-1 flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-semibold">{edu.degree}</h3>
              <p className="text-sidebar-fg mt-1 text-sm">{edu.institution}</p>
            </div>
            <span className="text-sm text-[var(--color-accent)]">{edu.period}</span>
          </div>
        </div>
      ))}
    </>
  );
}
