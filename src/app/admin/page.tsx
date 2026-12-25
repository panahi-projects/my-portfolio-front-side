import type { Metadata } from "next";
import { isLocale } from "@/content/locale";
import { authenticated, configured } from "@/services/admin/session";
import { getEditor } from "@/services/content/content";
import { defaults, isSection } from "@/services/content/defaults";
import { Editor, Login } from "./forms";

export const metadata: Metadata = {
  title: "Portfolio admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  if (!(await authenticated())) return <Login enabled={configured()} />;

  const params = await searchParams;
  const locale = isLocale(params.locale) ? params.locale : "en";
  const section = isSection(params.section) ? params.section : "home";
  const { fields, revision } = await getEditor(locale, section);
  return (
    <Editor
      key={locale + section}
      locale={locale}
      section={section}
      sections={Object.keys(defaults.en)}
      revision={revision}
      fields={fields}
    />
  );
}
