"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isLocale } from "@/content/locale";
import { getLocale } from "@/services/locale";
import { authenticated, signIn, signOut } from "@/services/admin/session";
import { isSection } from "@/services/content/defaults";
import { saveSection } from "@/services/content/content";

const messages = {
  en: {
    disabled: "Admin access is disabled. Configure ADMIN_PASSWORD on the server.",
    denied: "Sign-in failed. Check your password.",
    limited: "Too many attempts. Try again in a minute.",
    expired: "Your session expired. Reload and sign in again.",
    invalid: "Check the field value. Links must use HTTPS, mailto or a local path.",
    invalidSkills: "Give every skill a name and remove duplicate names within each category.",
    conflict: "This section changed since you opened it. Reload before editing again.",
    error: "Could not save your changes. Check the data directory and try again.",
    saved: "Changes published.",
  },
  fa: {
    disabled: "دسترسی مدیریت غیرفعال است. ADMIN_PASSWORD را روی سرور تنظیم کنید.",
    denied: "ورود ناموفق بود. رمز عبور را بررسی کنید.",
    limited: "تعداد تلاش‌ها بیش از حد مجاز است. یک دقیقه دیگر تلاش کنید.",
    expired: "نشست شما پایان یافته است. صفحه را تازه کنید و دوباره وارد شوید.",
    invalid:
      "مقدار این فیلد را بررسی کنید. برای پیوند از HTTPS، mailto یا مسیر داخلی استفاده کنید.",
    invalidSkills: "نام هر مهارت را وارد کنید و نام‌های تکراری هر دسته را حذف کنید.",
    conflict: "این بخش تغییر کرده است. قبل از ویرایش دوباره، صفحه را تازه کنید.",
    error: "ذخیره انجام نشد. پوشهٔ داده‌ها را بررسی کنید و دوباره تلاش کنید.",
    saved: "تغییرات منتشر شد.",
  },
};

async function sameOrigin() {
  const request = await headers();
  const origin = request.get("origin");
  if (!origin || origin === "null") return false;
  const host = request.get("x-forwarded-host")?.split(",")[0].trim() ?? request.get("host");
  return URL.canParse(origin) && new URL(origin).host === host;
}

export async function login(_: string, form: FormData) {
  const t = messages[await getLocale()];
  if (!(await sameOrigin()) || !(form instanceof FormData)) return t.denied;
  const error = await signIn(form.get("password"));
  if (error) return t[error];
  redirect("/admin");
}

export async function logout() {
  if (await sameOrigin()) await signOut();
  redirect("/admin");
}

export async function publish(_: string, form: FormData) {
  const t = messages[await getLocale()];
  if (!(await sameOrigin()) || !(await authenticated())) return t.expired;
  if (!(form instanceof FormData)) return t.invalid;
  const section = form.get("section");
  const locale = form.get("locale");
  const revision = form.get("revision");
  if (!isSection(section) || !isLocale(locale) || typeof revision !== "string") return t.invalid;
  try {
    const result = await saveSection(locale, section, revision, form);
    if (result) return result.field ? `${t.invalid} (${result.field})` : t[result.error];
  } catch {
    return t.error;
  }
  revalidatePath(section === "home" ? "/" : "/" + section);
  revalidatePath("/admin");
  return t.saved;
}
