import type { CSSProperties } from "react";
import Image from "next/image";
import { reactForminateLogo } from "@/content/projects";
import {
  FiArrowUpRight,
  FiCheck,
  FiCode,
  FiFileText,
  FiGlobe,
  FiLayout,
  FiMousePointer,
  FiRepeat,
  FiServer,
  FiShoppingBag,
  FiShoppingCart,
  FiSmartphone,
  FiTrendingUp,
  FiUser,
  FiUserPlus,
  FiWifi,
  FiZap,
} from "react-icons/fi";
import { SiBitcoin } from "react-icons/si";
import { LuFactory, LuNetwork, LuRoute, LuSofa, LuWorkflow } from "react-icons/lu";
import type { Project } from "@/features/projects/types";
import styles from "./Projects.module.css";

const symbols = {
  "balinex-wallet": [FiWifi, SiBitcoin],
  "referral-engine": [FiUserPlus, FiUser],
  "telecom-portals": [FiGlobe, FiSmartphone],
  "cafearz-perf": [FiTrendingUp, FiZap],
  "wysiwyg-builder": [FiLayout, FiMousePointer],
  "cpay-taxing": [FiFileText, FiCheck],
  "mpc-storefront": [FiShoppingBag, FiShoppingCart],
  "vscode-portfolio": [FiCode, FiMousePointer],
  "bityek-landing": [FiLayout, SiBitcoin],
  "taci-workflows": [LuRoute, LuWorkflow],
  "tecnotree-migration": [FiServer, FiRepeat],
  "shaygan-living": [LuSofa, FiServer],
  "atishahr-bpms": [LuWorkflow, FiCheck],
  "isfahan-steel": [LuFactory, LuNetwork],
};

function Artwork({ project }: { project: Project }) {
  if (project.image)
    return (
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, 360px"
        className="object-cover"
      />
    );
  if (project.slug === "form-builder") {
    return (
      <Image
        src={reactForminateLogo}
        unoptimized
        alt=""
        width={96}
        height={96}
        className={styles.graphic}
      />
    );
  }
  const [Icon, Badge] = symbols[project.slug as keyof typeof symbols] ?? [FiCode, FiGlobe];
  return (
    <div className={styles.graphic} data-project={project.slug}>
      <div className={styles.panel}>
        <Icon />
      </div>
      <span className={styles.badge}>
        <Badge />
      </span>
      {project.slug === "referral-engine" && (
        <span className={styles.badge}>
          <Badge />
        </span>
      )}
    </div>
  );
}

export function ProjectCard({ project, viewProject }: { project: Project; viewProject: string }) {
  const linked = project.href && project.href !== "#";
  const content = (
    <>
      <div aria-hidden className={styles.cover} dir="ltr">
        <Artwork project={project} />
      </div>
      <div className={styles.details}>
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--tint)]">
          {project.tag}
          {linked && <FiArrowUpRight aria-hidden size={18} />}
        </div>
        <h3 className="mt-1.5 text-lg leading-snug font-semibold">{project.title}</h3>
        <p className="text-sidebar-fg mt-1.5 text-sm leading-relaxed">{project.subtitle}</p>
        {project.tech.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {project.tech.map((tech) => (
              <li
                key={tech}
                dir="ltr"
                className="bg-editor rounded-md border border-[var(--color-border)] px-2 py-1 font-mono text-[11px]"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
  return (
    <article className={styles.card} style={{ "--project": project.accent } as CSSProperties}>
      {linked ? (
        <a href={project.href} title={viewProject} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        content
      )}
    </article>
  );
}
