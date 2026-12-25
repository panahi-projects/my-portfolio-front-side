import type { CSSProperties } from "react";
import Image from "next/image";
import { FiBriefcase, FiGitBranch } from "react-icons/fi";
import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { experience } from "@/content/experience";
import type { ExperienceData } from "@/features/experience/types";
import { PageHeader } from "@/shared/components/PageHeader";
import brands from "@/features/projects/components/Brands.module.css";

export async function ExperienceView({
  data,
  locale = "en",
}: {
  data: ExperienceData;
  locale?: Locale;
}) {
  const t = locale === "fa" ? fa.experience : experience;
  const formatter = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const formatMonth = (value: string) => formatter.format(new Date(value + "-15T00:00:00Z"));
  return (
    <div className="@container mx-auto w-full max-w-6xl px-5 pt-4 pb-12 md:px-10">
      <PageHeader title={t.title} subtitle={t.subtitle} icon={FiBriefcase} badge={FiGitBranch} />
      <ol className="border-t border-[var(--color-border)] pt-6">
        {data.experiences.map(({ brand, ...job }) => (
          <li
            key={job.startDate}
            className="relative grid gap-3 ps-5 pb-6 @3xl:grid-cols-[11rem_1fr] @3xl:gap-5 @3xl:ps-7"
          >
            <div
              aria-hidden
              className="absolute start-1 top-2 bottom-0 border-s border-[var(--color-border)] @3xl:top-7"
            />
            <span
              aria-hidden
              className={`absolute start-0 top-1.5 size-[9px] rounded-full ring-4 ring-[var(--color-editor-bg)] @3xl:top-6 ${job.current ? "bg-emerald-300" : "bg-[var(--color-accent)]"}`}
            />
            <div className="text-sidebar-fg flex flex-wrap gap-1.5 text-xs @3xl:mt-5 @3xl:block @3xl:text-sm">
              <time dateTime={job.startDate}>{formatMonth(job.startDate)}</time>
              {" – "}
              {job.endDate ? (
                <time dateTime={job.endDate}>{formatMonth(job.endDate)}</time>
              ) : (
                <span className="text-emerald-300">{t.present}</span>
              )}
            </div>
            <article className="bg-sidebar min-w-0 rounded-2xl border border-[var(--color-border)] p-4 transition-colors hover:border-[var(--color-accent)] @2xl:p-6">
              <div className="flex items-center gap-3">
                {brand && (
                  <span
                    dir="ltr"
                    className={brands.logo}
                    style={{ "--surface": brand.surface } as CSSProperties}
                  >
                    <Image src={brand.logo} unoptimized width={72} height={40} alt="" />
                  </span>
                )}
                <div className="min-w-0">
                  <h2
                    className="text-lg font-bold wrap-anywhere @xl:text-xl"
                    style={{ color: brand?.color }}
                  >
                    <bdi>{job.company}</bdi>
                  </h2>
                  <p className="text-sidebar-fg mt-1 text-xs leading-relaxed">{job.location}</p>
                </div>
              </div>
              <h3 className="mt-5 font-semibold @xl:text-lg">{job.role}</h3>
              <ul className="text-sidebar-fg mt-3 list-disc space-y-2 ps-5 text-sm leading-relaxed marker:text-[var(--color-accent)]">
                {job.achievements.map((text, i) => (
                  <li key={i}>{text}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {job.techStack.map((tech, i) => (
                  <li
                    key={i}
                    dir="auto"
                    className="bg-editor rounded-md border border-[var(--color-border)] px-2 py-1 text-xs"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
