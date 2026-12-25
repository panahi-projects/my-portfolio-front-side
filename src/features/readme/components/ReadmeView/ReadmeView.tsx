import { FiBookOpen, FiHash } from "react-icons/fi";
import { readme } from "@/content/readme";
import { Markdown } from "@/features/readme/components/Markdown";
import { PageHeader } from "@/shared/components/PageHeader";

export async function ReadmeView({
  data: t = readme,
}: { data?: { banner: string; body: string } } = {}) {
  return (
    <div className="@container mx-auto w-full max-w-6xl px-5 pt-4 pb-12 md:px-10">
      <PageHeader title={readme.title} subtitle={t.banner} icon={FiBookOpen} badge={FiHash} />
      <article className="bg-sidebar rounded-2xl border border-[var(--color-border)] p-5 wrap-anywhere @xl:px-9 @xl:py-7">
        <Markdown content={t.body} />
      </article>
    </div>
  );
}
