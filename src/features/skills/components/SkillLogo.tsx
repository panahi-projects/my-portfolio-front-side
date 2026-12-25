import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiAngular,
  SiDjango,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiGo,
  SiGraphql,
  SiKubernetes,
  SiLinux,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiRust,
  SiSvelte,
} from "react-icons/si";
import type { Skill } from "../types";

const symbols: Record<string, [IconType, string]> = {
  python: [SiPython, "text-yellow-300"],
  fastapi: [SiFastapi, "text-teal-400"],
  go: [SiGo, "text-cyan-400"],
  rust: [SiRust, "text-orange-300"],
  postgresql: [SiPostgresql, "text-sky-400"],
  graphql: [SiGraphql, "text-pink-400"],
  kubernetes: [SiKubernetes, "text-blue-400"],
  mysql: [SiMysql, "text-sky-300"],
  django: [SiDjango, "text-emerald-400"],
  angular: [SiAngular, "text-red-400"],
  svelte: [SiSvelte, "text-orange-500"],
  linux: [SiLinux, "text-yellow-300"],
  figma: [SiFigma, "text-purple-400"],
  firebase: [SiFirebase, "text-orange-400"],
};

export function SkillLogo({ skill }: { skill: Skill }) {
  const { icon, name } = skill;
  if (icon === "generic") {
    return (
      <span
        aria-hidden
        className="grid size-full place-items-center rounded-md bg-[var(--color-sidebar-hover)] font-semibold text-[var(--color-accent)]"
      >
        {Array.from(name.trim())[0]?.toUpperCase() || "+"}
      </span>
    );
  }
  if (Object.hasOwn(symbols, icon)) {
    const [Symbol, color] = symbols[icon];
    return <Symbol aria-hidden className={`size-full ${color}`} />;
  }
  return (
    <Image
      alt=""
      width={36}
      height={36}
      unoptimized
      src={`/assets/logos/${icon}.webp`}
      className={`size-full object-contain ${icon === "express" || icon === "nextjs" ? "invert" : ""}`}
    />
  );
}
