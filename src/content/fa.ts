import type { about } from "./about";
import type { skills } from "./skills";
import type { experience } from "./experience";
import type { projects } from "./projects";
import type { contact } from "./contact";
import type { hobbies } from "./hobbies";

type Translation<T> = { [K in keyof T]: T[K] extends string ? string : Translation<T[K]> };

export const fa = {
  home: { banner: "// سلام دنیا، به وب‌سایت من خوش آمدید" },
  about: {
    title: "دربارهٔ من",
    subtitle: "من کی هستم و روی چه چیزهایی کار می‌کنم",
    banner: "<!-- about.html · سعید پناهی -->",
    currentFocus: "این روزها روی چه کار می‌کنم؟",
    education: "تحصیلات",
    downloadCv: "دانلود رزومه",
  } satisfies Translation<typeof about>,
  skills: {
    title: "مهارت‌ها",
    subtitle: "فناوری‌ها و ابزارهایی که استفاده می‌کنم",
    banner: "// skills.json — فناوری‌ها و ابزارهای من",
    jsonSubtitle: '{ "وضعیت": "همیشه در حال یادگیری", "اشتیاق": "بی‌اندازه" }',
  } satisfies Translation<typeof skills>,
  experience: {
    title: "سوابق کاری",
    subtitle: "مسیر حرفه‌ای من",
    banner: "// experience.ts — مسیر حرفه‌ای من",
    interfaceLine: "از اولین تجربهٔ کاری تا امروز",
    present: "تاکنون",
  } satisfies Translation<typeof experience>,
  projects: {
    title: "پروژه‌ها",
    subtitle: "محصولاتی که طراحی کرده‌ام، ساخته‌ام و منتشر کرده‌ام",
    banner: "// projects.js — نمونه‌کارهای من",
    trustedByTitle: "شرکت‌هایی که به من اعتماد کردند",
    trustedBySubtitle: "// مشتریان و تیم‌هایی که با آن‌ها کار کرده‌ام",
    selectedWork: "پروژه‌های منتخب",
    viewProject: "مشاهدهٔ پروژه",
  } satisfies Translation<typeof projects>,
  hobbies: {
    title: "علاقه‌مندی‌ها",
    subtitle: "زندگی بیرون از محیط برنامه‌نویسی",
    banner: "/* passions.tsx — فراتر از کد 💜 */",
    paintingsTitle: "روی بوم نقاشی",
    paintingsHint: "// برای دیدن تصویر بزرگ‌تر، روی نقاشی بزنید",
    foodsTitle: "برای این‌ها تا آن سر شهر هم می‌روم",
    travelTitle: "مقصدهای مورد علاقه‌ام",
    passionsTitle: "دلخوشی‌های دیگر",
    close: "بستن",
  } satisfies Translation<typeof hobbies>,
  contact: {
    title: "تماس با من",
    subtitle: "برای فرصت‌های شغلی، همکاری و گپ‌وگفت آماده‌ام",
    banner: "/* contact.css — بیایید با هم چیزی بسازیم */",
    findMeOn: "راه‌های ارتباطی",
    sendMessage: "ارسال پیام",
    form: {
      name: "نام شما",
      email: "ایمیل شما",
      subject: "موضوع",
      message: "پیام",
      stringPlaceholder: "متن",
      messagePlaceholder: "پیام خود را بنویسید",
      submit: "ارسال پیام",
      sending: "در حال ارسال…",
      required: "این فیلد الزامی است",
      invalidEmail: "یک آدرس ایمیل معتبر وارد کنید",
      success: "پیام ارسال شد! به‌زودی پاسخ می‌دهم.",
      draft: "برای ارسال، پیش‌نویس را در برنامهٔ ایمیل خود تأیید کنید.",
      error: "ارسال پیام ممکن نشد. لطفاً مستقیم ایمیل بزنید.",
    },
    footer: "// ارسال مستقیم به ایمیل من ✉️",
    mailto: "// ارسال از طریق برنامهٔ ایمیل شما",
  } satisfies Translation<typeof contact>,
};
