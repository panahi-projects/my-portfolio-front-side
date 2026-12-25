export type Locale = "en" | "fa";

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "fa";
}

export const localeCookie = "portfolio-language";
