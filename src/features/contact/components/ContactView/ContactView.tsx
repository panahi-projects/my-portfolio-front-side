import { FiArrowUpRight, FiMail, FiSend, FiMapPin } from "react-icons/fi";
import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { contact } from "@/content/contact";
import type { ContactData } from "@/features/contact/types";
import { getIcon } from "@/features/home/constants/icons";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { PageHeader } from "@/shared/components/PageHeader";

export async function ContactView({ data, locale = "en" }: { data: ContactData; locale?: Locale }) {
  const t = locale === "fa" ? fa.contact : contact;
  return (
    <div className="@container mx-auto w-full max-w-6xl px-5 pt-4 pb-12 md:px-10">
      <PageHeader title={t.title} subtitle={t.subtitle} icon={FiMail} badge={FiSend} />
      <div className="grid items-start gap-6 border-t border-[var(--color-border)] pt-6 @3xl:grid-cols-[2fr_3fr]">
        <section className="min-w-0">
          <h2 className="mb-4 text-xl font-semibold">{t.findMeOn}</h2>
          <div className="grid gap-3">
            {data.socialLinks
              .filter((link) => link.href !== "#")
              .map((link) => {
                const Icon = getIcon(link.icon);
                return (
                  <a
                    key={link.icon}
                    href={link.href}
                    target={link.href.startsWith("https:") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group bg-sidebar flex items-center gap-3 rounded-xl border border-[var(--color-border)] p-3 transition-colors hover:border-[var(--color-accent)]"
                  >
                    {Icon && (
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[var(--color-sidebar-hover)] text-xl text-[var(--color-accent)]">
                        <Icon aria-hidden />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="text-sm font-semibold">{link.label}</span>
                      <bdi className="text-sidebar-fg mt-1 block text-xs wrap-anywhere">
                        {link.handle}
                      </bdi>
                    </span>
                    <FiArrowUpRight
                      className="text-sidebar-fg ms-auto shrink-0 group-hover:text-[var(--color-accent)]"
                      aria-hidden
                    />
                  </a>
                );
              })}
          </div>
          <p className="text-sidebar-fg mt-5 flex flex-wrap items-center gap-2 text-xs">
            <FiMapPin aria-hidden />
            {data.location}
            <bdi>{data.timezone}</bdi>
          </p>
        </section>
        <section className="bg-sidebar min-w-0 rounded-2xl border border-[var(--color-border)] p-5 @2xl:p-6">
          <h2 className="mb-5 text-xl font-semibold">{t.sendMessage}</h2>
          <ContactForm t={t} recipient={data.email} />
        </section>
      </div>
    </div>
  );
}
