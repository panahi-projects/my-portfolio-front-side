"use server";

import { cookies } from "next/headers";
import { localeCookie, isLocale } from "@/content/locale";

export async function changeLanguage(form: FormData) {
  const locale = form.get("language");
  if (!isLocale(locale)) return;
  (await cookies()).set(localeCookie, locale, {
    path: "/",
    sameSite: "lax",
    httpOnly: true,
    maxAge: 31536000,
  });
}
