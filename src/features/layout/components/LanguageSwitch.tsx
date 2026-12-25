import { changeLanguage } from "@/app/language";
import type { Locale } from "@/content/locale";
import { VscGlobe } from "react-icons/vsc";

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const target = locale === "en" ? "fa" : "en";
  return (
    <form action={changeLanguage}>
      <button
        type="submit"
        name="language"
        value={target}
        lang={target}
        className="flex h-8 cursor-pointer items-center gap-1.5 rounded px-2 text-xs hover:bg-white/10 md:h-6"
      >
        <VscGlobe aria-hidden="true" />
        {target === "fa" ? "فارسی" : "English"}
      </button>
    </form>
  );
}
