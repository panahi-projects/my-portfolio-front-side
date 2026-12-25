import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { about } from "@/content/about";
import { FiUser, FiCode } from "react-icons/fi";
import { PageHeader } from "@/shared/components/PageHeader";
import type { AboutData } from "@/features/about/types";
import { AboutContent } from "@/features/about/components/AboutContent";

export async function AboutView({ data, locale = "en" }: { data: AboutData; locale?: Locale }) {
  const t = locale === "fa" ? fa.about : about;
  return (
    <div className="@container mx-auto w-full max-w-6xl px-5 pt-4 pb-12 md:px-10">
      <PageHeader title={t.title} subtitle={t.subtitle} icon={FiUser} badge={FiCode} />
      <AboutContent data={data} t={t} />
    </div>
  );
}
