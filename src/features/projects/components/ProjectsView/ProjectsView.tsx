import { VscCode } from "react-icons/vsc";
import type { Locale } from "@/content/locale";
import { fa } from "@/content/fa";
import { projects } from "@/content/projects";
import type { ProjectsData } from "@/features/projects/types";
import { TrustedBySlider } from "../TrustedBySlider";
import { ProjectCard } from "../ProjectCard";
import { ProjectGallery } from "../ProjectGallery";
import styles from "./ProjectsView.module.css";

export function ProjectsView({ data, locale = "en" }: { data: ProjectsData; locale?: Locale }) {
  const t = locale === "fa" ? fa.projects : projects;
  return (
    <div className="@container mx-auto w-full max-w-6xl px-5 pt-4 pb-12 md:px-10">
      <header className="flex min-h-36 items-center justify-between gap-4 py-6 @2xl:min-h-44">
        <div>
          <h1 className="text-4xl font-bold tracking-tight @2xl:text-6xl">
            {t.title}
            <span aria-hidden className="text-[var(--color-accent)]">
              _
            </span>
          </h1>
          <p className="text-sidebar-fg mt-3 max-w-lg text-sm leading-relaxed text-balance @2xl:text-base">
            {t.subtitle}
          </p>
        </div>
        <div aria-hidden className={styles.art} dir="ltr">
          <div className={styles.folder}>
            <span />
            <span />
            <div>
              <VscCode />
            </div>
          </div>
        </div>
      </header>
      <TrustedBySlider items={data.trustedBy} labels={t} />
      <ProjectGallery labels={t}>
        {data.projects.map((project) => (
          <ProjectCard key={project.slug} project={project} viewProject={t.viewProject} />
        ))}
      </ProjectGallery>
    </div>
  );
}
