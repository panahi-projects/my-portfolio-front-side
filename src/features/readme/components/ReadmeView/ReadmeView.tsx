import { readme } from "@/content/readme";
import { Markdown } from "@/features/readme/components/Markdown";

export async function ReadmeView({
  data: t = readme,
}: { data?: { banner: string; body: string } } = {}) {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-8 md:px-10 md:py-12">
      {/* Markdown-comment banner */}
      <p className="font-mono text-sm text-green-400 md:text-base">{t.banner}</p>

      {/* Rendered markdown inside an editor-like "file" surface */}
      <article
        className="mt-6 rounded-lg border p-6 md:p-8"
        style={{ borderColor: "var(--color-border)", background: "var(--color-sidebar-hover)" }}
      >
        <Markdown content={t.body} />
      </article>
    </div>
  );
}
