import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { about } from "@/content/about";
import type { AboutData } from "@/features/about/types";
import { AboutContent } from "@/features/about/components/AboutContent";

export async function AboutView({ data, locale = "en" }: { data: AboutData; locale?: Locale }) {
  const t = locale === "fa" ? fa.about : about;

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 md:px-10 md:py-12">
      {/* HTML-comment banner */}
      <p className="font-mono text-sm text-green-400 md:text-base">{t.banner}</p>

      {/* Heading + subtitle */}
      <h1
        className="mt-4 text-4xl font-bold tracking-tight md:text-6xl"
        style={{ color: "var(--color-editor-text)" }}
      >
        {t.title}
      </h1>
      <p className="mt-2 font-mono text-sm opacity-50 md:text-base">{`// ${t.subtitle}`}</p>

      {/* Animated body: photo reveal, bio, focus + education cards, CV button */}
      <AboutContent data={data} t={t} />
    </div>
  );
}
