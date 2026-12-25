import "server-only";
import { cookies, headers } from "next/headers";
import { cache } from "react";
import { isLocale, localeCookie, type Locale } from "@/content/locale";

export const getLocale = cache(async (): Promise<Locale> => {
  const preference = (await cookies()).get(localeCookie)?.value;
  if (isLocale(preference)) return preference;

  const accepted = (await headers()).get("accept-language") ?? "";
  const languages = accepted.split(",").map((entry) => {
    const [tag, weight = "1"] = entry
      .trim()
      .toLowerCase()
      .split(/;\s*q=/);
    return { language: tag.split("-")[0], weight: Number(weight) };
  });
  const preferred = languages
    .filter(({ language, weight }) => isLocale(language) && weight > 0 && weight <= 1)
    .sort((a, b) => b.weight - a.weight)[0];
  return preferred?.language === "fa" ? "fa" : "en";
});
