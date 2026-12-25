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
    portrait: "تصویر سعید پناهی",
    pausePortrait: "توقف پویانمایی تصویر",
    playPortrait: "پخش پویانمایی تصویر",
  } satisfies Translation<typeof about>,
  skills: {
    title: "مهارت‌ها",
    subtitle:
      "ابزارها و فناوری‌هایی که برای توسعهٔ فول‌استک، از رابط کاربری تا زیرساخت، به کار می‌برم.",
    empty: "هنوز مهارتی منتشر نشده است.",
  } satisfies Translation<typeof skills>,
  experience: {
    title: "سوابق کاری",
    subtitle: "بیش از هشت سال تجربه در توسعهٔ نرم‌افزار برای فین‌تک، مخابرات و تجارت الکترونیک.",
    banner:
      "// experience.ts — بیش از هشت سال تجربه در توسعهٔ نرم‌افزار برای فین‌تک، مخابرات و تجارت الکترونیک.",
    interfaceLine: "از اولین تجربهٔ کاری تا امروز",
    present: "تاکنون",
  } satisfies Translation<typeof experience>,
  projects: {
    title: "پروژه‌ها",
    subtitle: "محصولاتی که ساخته‌ام و پروژه‌هایی که در توسعهٔ آن‌ها مشارکت داشته‌ام.",
    trustedByTitle: "برندهایی که با آن‌ها کار کرده‌ام",
    selectedWork: "پروژه‌های منتخب",
    viewProject: "مشاهدهٔ پروژه",
    pause: "توقف حرکت نشان‌ها",
    play: "پخش حرکت نشان‌ها",
    next: "برندهای بعدی",
    previous: "برندهای قبلی",
    grid: "نمای شبکه‌ای",
    list: "نمای فهرستی",
  } satisfies Translation<typeof projects>,
  hobbies: {
    title: "علاقه‌مندی‌ها",
    subtitle: "زندگی بیرون از محیط برنامه‌نویسی",
    banner: "/* passions.tsx — فراتر از کد 💜 */",
    paintingsTitle: "روی بوم نقاشی",
    paintingsHint: "برای دیدن جزئیات، روی نقاشی بزنید.",
    paintingView: "نما",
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
      emailPlaceholder: "name@example.com",
      messagePlaceholder: "پیام خود را بنویسید",
      submit: "ارسال پیام",
      sending: "در حال ارسال…",
      required: "این فیلد الزامی است",
      invalidEmail: "یک آدرس ایمیل معتبر وارد کنید",
      success: "پیام ارسال شد! به‌زودی پاسخ می‌دهم.",
      draft: "برای ارسال، پیش‌نویس را در برنامهٔ ایمیل خود تأیید کنید.",
      error: "ارسال پیام ممکن نشد. لطفاً مستقیم ایمیل بزنید.",
    },
    footer: "پیام مستقیماً به ایمیل من ارسال می‌شود.",
    mailto: "پیش‌نویس پیام در برنامهٔ ایمیل شما باز می‌شود.",
  } satisfies Translation<typeof contact>,
};
