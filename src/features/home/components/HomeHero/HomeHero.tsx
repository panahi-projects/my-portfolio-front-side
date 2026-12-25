import { MatrixPortrait } from "@/shared/components/MatrixPortrait/MatrixPortrait";
import Link from "next/link";
import { FiArrowUpRight, FiCode, FiDownload } from "react-icons/fi";
import { SiReact, SiPython } from "react-icons/si";
import { resumeHref } from "@/content/resume";
import type { Locale } from "@/content/locale";
import { about } from "@/content/about";
import { fa } from "@/content/fa";
import type { HomeData } from "@/features/home/types";
import { getIcon } from "@/features/home/constants/icons";
import { TypingTagline } from "@/features/home/components/TypingTagline";
import styles from "./HomeHero.module.css";

export async function HomeHero({ data, locale = "en" }: { data: HomeData; locale?: Locale }) {
  const labels = locale === "fa" ? fa.about : about;
  return (
    <div className="@container mx-auto w-full max-w-6xl px-5 py-8 md:px-10">
      <section className="grid items-center gap-x-6 gap-y-5 @3xl:grid-cols-[1fr_32%] @3xl:py-5">
        <div className="min-w-0">
          <p className="text-sm text-emerald-300">{data.banner}</p>
          <h1 className="mt-3 text-[clamp(2.25rem,9cqi,4.75rem)] leading-tight font-bold tracking-tight">
            <span>{data.name}</span>{" "}
            <span className="text-[var(--color-accent)]">{data.lastName}</span>
          </h1>
          <div className="text-sidebar-fg mt-2 min-h-10 @xl:min-h-7">
            <TypingTagline phrases={data.tagline} />
          </div>
        </div>
        <div className={styles.portrait} dir="ltr">
          <MatrixPortrait labels={labels} className="w-full rounded-full" preload />
          <span aria-hidden>
            <SiReact />
          </span>
          <span aria-hidden>
            <FiCode />
          </span>
          <span aria-hidden>
            <SiPython />
          </span>
        </div>
        <div className="min-w-0">
          <ul className="flex flex-wrap gap-2">
            {data.roleChips.map((chip, i) => (
              <li
                key={i}
                className="bg-sidebar flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-2.5 py-1.5 text-xs wrap-anywhere"
              >
                {chip.isCompany ? (
                  <span className="text-[var(--color-accent)]">@</span>
                ) : (
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 rounded-full"
                    style={{ background: chip.dotColor }}
                  />
                )}
                <bdi>{chip.label}</bdi>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-2xl text-sm leading-7 @2xl:text-base @2xl:leading-7">
            {data.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {data.ctaButtons.map((button, i) => {
              const Icon = getIcon(button.icon);
              const className =
                button.variant === "filled"
                  ? "bg-[var(--color-accent)] text-[var(--color-editor-bg)] hover:brightness-110"
                  : "bg-sidebar border border-[var(--color-border)] hover:border-[var(--color-accent)]";
              return (
                <Link
                  key={i}
                  href={button.href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-2.5 text-xs font-semibold transition-colors @xl:gap-2 @xl:px-4 @xl:text-sm ${className}`}
                >
                  {Icon && <Icon aria-hidden />}
                  {button.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <dl className="bg-sidebar mt-6 grid grid-cols-2 gap-y-6 rounded-2xl border border-[var(--color-border)] py-5 @2xl:grid-cols-4">
        {data.stats.map((stat, i) => (
          <div
            key={i}
            className="flex flex-col-reverse justify-end gap-1 border-[var(--color-border)] px-4 even:border-s @2xl:not-first:border-s @3xl:px-6"
          >
            <dt className="text-sidebar-fg text-xs leading-relaxed">{stat.label}</dt>
            <dd dir="ltr" className="text-2xl font-bold text-[var(--color-accent)] rtl:text-right">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {data.socialLinks
          .filter((link) => link.href !== "#")
          .map((link) => {
            const Icon = getIcon(link.icon);
            return (
              <a
                key={link.icon}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                className="text-sidebar-fg inline-flex items-center gap-1.5 rounded-lg p-2 text-sm hover:bg-[var(--color-sidebar-hover)] hover:text-[var(--color-accent)]"
              >
                {Icon && <Icon aria-hidden className="size-5" />}
                <span className="hidden @2xl:inline">{link.label}</span>
                <FiArrowUpRight aria-hidden className="hidden @2xl:inline" />
              </a>
            );
          })}
        <a
          href={resumeHref}
          download
          className="ms-auto inline-flex items-center gap-2 py-2 text-sm text-[var(--color-accent)] hover:underline"
        >
          <FiDownload aria-hidden />
          {labels.downloadCv}
        </a>
      </div>
    </div>
  );
}
