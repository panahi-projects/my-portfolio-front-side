import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { projects } from "@/content/projects";
import type { ProjectsData } from "@/features/projects/types";
import { TrustedBySlider } from "@/features/projects/components/TrustedBySlider";
import { ProjectsBackground } from "@/features/projects/components/ProjectsBackground";
import { ProjectCard } from "@/features/projects/components/ProjectCard";

export async function ProjectsView({
  data,
  locale = "en",
}: {
  data: ProjectsData;
  locale?: Locale;
}) {
  const t = locale === "fa" ? fa.projects : projects;
  return (
    <div className="relative">
      <ProjectsBackground />

      <div className="mx-auto w-full max-w-6xl px-6 py-8 md:px-10 md:py-12">
        {/* JS code-comment banner */}
        <p className="font-mono text-sm text-green-400 md:text-base">{t.banner}</p>

        {/* Heading + subtitle */}
        <h1
          className="mt-4 text-4xl font-bold tracking-tight md:text-6xl"
          style={{ color: "var(--color-editor-text)" }}
        >
          {t.title}
        </h1>
        <p className="mt-2 font-mono text-sm opacity-50 md:text-base">{`// ${t.subtitle}`}</p>

        {/* Trusted-by slider */}
        <section className="mt-10">
          <h2
            className="text-2xl font-bold tracking-tight md:text-3xl"
            style={{ color: "var(--color-editor-text)" }}
          >
            {t.trustedByTitle}
          </h2>
          <p className="mt-1 mb-4 font-mono text-xs opacity-50">{t.trustedBySubtitle}</p>
          <TrustedBySlider items={data.trustedBy} />
        </section>

        {/* Project cards grid */}
        <section className="mt-12">
          <h2
            className="font-mono text-sm font-semibold tracking-widest uppercase"
            style={{ color: "var(--color-accent)" }}
          >
            {t.selectedWork}
          </h2>
          <div className="mt-2 h-px" style={{ background: "var(--color-border)" }} />

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.projects.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                actionLabel={t.viewProject}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
