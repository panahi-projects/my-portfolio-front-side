import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { hobbies } from "@/content/hobbies";
import type { HobbiesData } from "@/features/hobbies/types";
import { HobbiesContent } from "@/features/hobbies/components/HobbiesContent";

export async function HobbiesView({ data, locale = "en" }: { data: HobbiesData; locale?: Locale }) {
  const t = locale === "fa" ? fa.hobbies : hobbies;
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-8 md:px-10 md:py-12">
      {/* Comment banner */}
      <p className="font-mono text-sm text-green-400 md:text-base">{t.banner}</p>

      {/* Heading + subtitle */}
      <h1
        className="mt-4 text-4xl font-bold tracking-tight md:text-6xl"
        style={{ color: "var(--color-editor-text)" }}
      >
        {t.title}
      </h1>
      <p className="mt-2 font-mono text-sm opacity-50 md:text-base">{`// ${t.subtitle}`}</p>

      <HobbiesContent data={data} t={t} />
    </div>
  );
}
