import { homeMock } from "./mock/home.mock";
import { fa } from "@/content/fa";
import { aboutMock } from "./mock/about.mock";
import { skillsMock } from "./mock/skills.mock";
import { projectsMock } from "./mock/projects.mock";
import { hobbiesMock } from "./mock/hobbies.mock";
import { experienceMock } from "./mock/experience.mock";
import { contactMock } from "./mock/contact.mock";

const experience = [
  [
    "توسعه‌دهندهٔ ارشد فرانت‌اند",
    "رمزارز · تمام‌وقت، دورکاری",
    [
      "کمپین‌های دعوت از دوستان را پیاده‌سازی کردم که در یک ماه بیش از ۱۰ هزار کاربر جدید جذب کرد.",
      "رابط کیف پول رمزارزی را با React، Next.js و TypeScript ساختم.",
    ],
  ],
  [
    "توسعه‌دهندهٔ ارشد فرانت‌اند",
    "خدمات پرداخت · پاره‌وقت، حضوری",
    [
      "با بهینه‌سازی شاخص‌های حیاتی وب، سرعت نمایش بزرگ‌ترین بخش صفحه (LCP) را نزدیک به دو برابر کردم.",
      "اجزای رابط کاربری را بازنویسی و کد را بخش‌بندی کردم و در مهاجرت تدریجی سامانه مشارکت داشتم.",
    ],
  ],
  [
    "توسعه‌دهندهٔ ارشد فرانت‌اند",
    "مخابرات · تمام‌وقت، دورکاری",
    [
      "فرم‌سازی با React و Next.js ساختم که زمان ساخت فرم را ۵۰٪ کاهش داد.",
      "با بازبینی کد و انتقال تجربه در تیم، پوشش تست‌ها را به بیش از ۸۰٪ رساندیم.",
      "در پروژه‌های مخابراتی برای MTN، زین، هواوی و کومیوم مشارکت داشتم.",
    ],
  ],
  [
    "توسعه‌دهندهٔ ارشد فرانت‌اند",
    "رمزارز · پاره‌وقت، دورکاری",
    ["صفحات فرود واکنش‌گرا با نرخ تبدیل بالا پیاده‌سازی کردم."],
  ],
  [
    "توسعه‌دهندهٔ فرانت‌اند",
    "فناوری مالی · تمام‌وقت، ترکیبی",
    [
      "روی پروژه‌های یک شرکت فولادی، سامانهٔ مدیریت فرایندهای گردشگری و سامانهٔ مالیاتی سی‌پی کار کردم.",
      "محصولات را با Vue و Nuxt توسعه دادم.",
      "ابزاری برای ساخت بصری رابط کاربری از روی JSON Schema ساختم.",
    ],
  ],
  [
    "توسعه‌دهندهٔ فول‌استک",
    "تجارت الکترونیک · تمام‌وقت، حضوری",
    [
      "بازطراحی یک فروشگاه اینترنتی با ASP.NET، Razor، Express.js، جاوااسکریپت و CSS را هدایت کردم.",
      "بهبود تجربهٔ کاربری و یکپارچه‌سازی خدمات بک‌اند به رشد ۸۰۰ درصدی فروش در شش ماه انجامید.",
      "امنیت فروشگاه را در برابر بدافزارها و تهدیدهای دیگر تقویت کردم.",
    ],
  ],
] satisfies [string, string, string[]][];

const projects = [
  ["کیف پول رمزارزی بالینکس", "رابط کیف پول برای صرافی رمزارز.", "رمزارز"],
  ["سامانهٔ دعوت از دوستان", "جذب بیش از ۱۰ هزار کاربر جدید در یک ماه.", "رشد"],
  ["فرم‌ساز", "ساخت فرم و رابط کاربری از روی اسکیما در نصف زمان قبلی.", "ابزار توسعه"],
  ["پرتال‌های مخابراتی", "رابط‌های کاربری برای MTN، زین، هواوی و کومیوم.", "مخابرات"],
  [
    "خدمات پرداخت کافه‌ارز",
    "بهبود شاخص‌های حیاتی وب و نزدیک به دو برابر شدن سرعت نمایش محتوای اصلی.",
    "کارایی",
  ],
  ["رابط‌ساز بصری", "ساخت رابط کاربری وب از روی JSON Schema.", "کم‌کد"],
  ["سامانهٔ مالیاتی سی‌پی", "سامانهٔ مالیاتی مبتنی بر فرایندهای BPMN.", "فناوری مالی"],
  ["فروشگاه اینترنتی MPC", "رشد ۸۰۰ درصدی فروش پس از بازطراحی فروشگاه.", "تجارت الکترونیک"],
  ["نمونه‌کار به سبک VS Code", "همین وب‌سایت با ظاهری شبیه محیط برنامه‌نویسی من.", "متن‌باز"],
];

const categories = [
  "زبان‌ها",
  "فریم‌ورک‌ها و کتابخانه‌ها",
  "طراحی و رابط کاربری",
  "مدیریت وضعیت و تست",
  "ابزارها و بک‌اند",
];
const labels: Record<string, string> = { Email: "ایمیل", Website: "وب‌سایت" };
function translateLink<T extends { label: string }>(link: T) {
  return { ...link, label: labels[link.label] ?? link.label };
}

export const persian = {
  home: {
    banner: fa.home.banner,
    name: "سعید",
    lastName: "پناهی",
    title: "مهندس ارشد نرم‌افزار",
    tagline: [
      "توسعهٔ فول‌استک برنامه‌های وب",
      "نوشتن کد خوانا و قابل نگهداری",
      "ساخت تجربه‌های کاربری دلپذیر",
      "طراحی API با FastAPI و Nest.js",
      "اتصال React به سرویس‌های پایتون و Node.js",
    ],
    intro:
      "من مهندس ارشد نرم‌افزار و توسعه‌دهندهٔ فول‌استک هستم و بیش از ۷ سال تجربهٔ ساخت برنامه‌های وب دارم. از طراحی رابط با React تا توسعهٔ API با پایتون و Node.js و کار با پایگاه داده در کنار تیم‌ها هستم. در بالینکس روی کیف پول رمزارزی کار می‌کنم.",
    roleChips: homeMock.roleChips.map((chip, i) => ({
      ...chip,
      label: [
        "مهندس ارشد نرم‌افزار",
        "مهندسی توسعهٔ پیشرو",
        "توسعه‌دهندهٔ فول‌استک",
        chip.label,
        "بالینکس",
      ][i],
    })),
    ctaButtons: homeMock.ctaButtons.map((button, i) => ({
      ...button,
      label: ["پروژه‌ها", "دربارهٔ من", "تماس با من"][i],
    })),
    socialLinks: homeMock.socialLinks.map(translateLink),
    stats: [
      { value: "۷+", label: "سال تجربه" },
      { value: "۲۰+", label: "پروژه" },
      { value: "۸۰۰٪", label: "رشد فروش" },
      { value: "∞", label: "کنجکاوی" },
    ],
  } satisfies typeof homeMock,
  about: {
    bio: "من سعید پناهی، مهندس ارشد نرم‌افزار با بیش از ۷ سال تجربه در توسعهٔ برنامه‌های وب هستم. به‌عنوان توسعه‌دهندهٔ فول‌استک، رابط‌های کاربری را با React و Next.js و سرویس‌های وب را با TypeScript، Nest.js، پایتون و FastAPI می‌سازم. برای مدیریت داده‌ها از MongoDB و Redis استفاده می‌کنم. در بالینکس روی کیف پول رمزارزی کار می‌کنم.",
    location: "شیراز، ایران",
    availabilityStatus: "آمادهٔ همکاری و بررسی فرصت‌های شغلی",
    currentFocus: [
      {
        emoji: "⚡",
        title: "کارایی در تمام لایه‌ها",
        description: "بهبود سرعت از پرس‌وجوهای پایگاه داده و پاسخ API تا شاخص‌های حیاتی وب.",
      },
      {
        emoji: "🧩",
        title: "سیستم‌های طراحی و فرم‌سازها",
        description: "ساخت اجزای قابل استفادهٔ مجدد با پوسته‌های مختلف و تولید رابط از روی اسکیما.",
      },
      {
        emoji: "🧪",
        title: "تست و کیفیت",
        description: "توسعهٔ آزمون‌محور با Jest، Vitest و RTL و حفظ پوشش تست بالای ۸۰٪.",
      },
      {
        emoji: "🤖",
        title: "مهندسی با کمک هوش مصنوعی",
        description: "آزمایش مدل‌ها و عامل‌های هوش مصنوعی برای توسعهٔ سریع‌تر نرم‌افزار باکیفیت.",
      },
    ],
    education: [
      {
        institution: "دانشگاه جامع علمی‌کاربردی شیراز",
        degree: "کارشناسی فناوری اطلاعات",
        period: "۲۰۱۶ میلادی",
      },
      {
        institution: "دانشگاه پیشتازان",
        degree: "کاردانی مهندسی نرم‌افزار کامپیوتر",
        period: "۲۰۱۴ میلادی",
      },
    ],
    cvUrl: aboutMock.cvUrl,
  } satisfies typeof aboutMock,
  skills: {
    categories: skillsMock.categories.map((category, i) => ({ ...category, name: categories[i] })),
  },
  experience: {
    experiences: experienceMock.experiences.map((item, i) => {
      const [role, location, achievements] = experience[i];
      return { ...item, role, location, achievements };
    }),
  },
  projects: {
    ...projectsMock,
    projects: projectsMock.projects.map((project, i) => {
      const [title, subtitle, tag] = projects[i];
      return { ...project, title, subtitle, tag };
    }),
  },
  contact: {
    ...contactMock,
    location: "شیراز، ایران",
    socialLinks: contactMock.socialLinks.map(translateLink),
  },
  hobbies: {
    intro:
      "وقتی لپ‌تاپ را می‌بندم، وقت تفریح می‌رسد. برای آرامش نقاشی می‌کنم، دنبال غذاهای خوشمزه در شهر می‌گردم، برای سفر بعدی نقشه می‌کشم و هر چیزی را که کنجکاوم کند امتحان می‌کنم. 💜",
    paintings: hobbiesMock.paintings.map((item, i) => ({
      ...item,
      title: ["رد قلم در غروب", "آبی انتزاعی", "آرامش کوهستان", "شکوفهٔ شب"][i],
    })),
    foods: [
      { name: "پیتزا", emoji: "🍕", note: "همیشه با پنیر اضافه، بی‌چون‌وچرا." },
      { name: "استیک", emoji: "🥩", note: "کبابی، آبدار و نیم‌پز." },
      { name: "قهوه", emoji: "☕", note: "سوخت اصلی برنامه‌نویسی!" },
      { name: "کباب", emoji: "🍢", note: "کباب ایرانی مزهٔ دیگری دارد." },
    ],
    travel: [
      { destination: "کوهستان", emoji: "🏔️", note: "هوای تازه و مسیرهای خلوت." },
      { destination: "ساحل", emoji: "🏖️", note: "موج و آفتاب، بدون هیچ اعلانی." },
      { destination: "شهرهای قدیمی", emoji: "🏛️", note: "هر کوچه‌اش پر از تاریخ است." },
      { destination: "سفر جاده‌ای", emoji: "🚗", note: "موسیقی خوب و جاده‌ای باز." },
    ],
    passions: [
      { emoji: "🎨", title: "نقاشی", description: "رنگ دادن به بوم سفید." },
      { emoji: "📚", title: "مطالعه", description: "فناوری، طراحی و گاهی هم رمان." },
      { emoji: "🎮", title: "بازی", description: "هر مرحله کمی از خستگی‌ام کم می‌کند." },
      { emoji: "🌱", title: "یادگیری", description: "همیشه دنبال تجربه‌ای تازه‌ام." },
      { emoji: "📷", title: "عکاسی", description: "ثبت لحظه‌ای که نور درست می‌تابد." },
      { emoji: "🎧", title: "موسیقی", description: "برای هر کامیت یک آهنگ." },
    ],
  } satisfies typeof hobbiesMock,
};
