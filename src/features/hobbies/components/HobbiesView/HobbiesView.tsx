import { FiHeart, FiHeadphones } from "react-icons/fi";
import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { hobbies } from "@/content/hobbies";
import type { HobbiesData } from "@/features/hobbies/types";
import { HobbiesContent } from "@/features/hobbies/components/HobbiesContent";
import { PageHeader } from "@/shared/components/PageHeader";

export async function HobbiesView({ data, locale = "en" }: { data: HobbiesData; locale?: Locale }) {
  const t = locale === "fa" ? fa.hobbies : hobbies;
  return (
    <div className="@container mx-auto w-full max-w-6xl px-5 pt-4 pb-12 md:px-10">
      <PageHeader title={t.title} subtitle={t.subtitle} icon={FiHeadphones} badge={FiHeart} />
      <HobbiesContent data={data} t={t} />
    </div>
  );
}
