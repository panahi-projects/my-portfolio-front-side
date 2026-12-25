import Image from "next/image";
import { reactForminateLogo } from "@/content/projects";
import type { IconType } from "react-icons";
import {
  SiAngular,
  SiReacthookform,
  SiThreedotjs,
  SiWebgl,
  SiPwa,
  SiMongoose,
  SiShadcnui,
  SiChakraui,
  SiAntdesign,
  SiRabbitmq,
  SiPrisma,
  SiJsonwebtokens,
  SiTurborepo,
  SiJira,
  SiClaude,
  SiModelcontextprotocol,
  SiTelegram,
  SiNgrok,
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
import {
  LuBox,
  LuAccessibility,
  LuLanguages,
  LuTestTube,
  LuDatabase,
  LuPlug,
  LuWorkflow,
  LuBot,
  LuGitBranch,
} from "react-icons/lu";
import type { Skill } from "../types";

const symbols: Record<string, [IconType, string]> = {
  reacthookform: [SiReacthookform, "text-pink-300"],
  threejs: [SiThreedotjs, "text-slate-300"],
  reactthreefiber: [LuBox, "text-purple-300"],
  webgl: [SiWebgl, "text-red-300"],
  pwa: [SiPwa, "text-violet-300"],
  mongoose: [SiMongoose, "text-red-300"],
  shadcnui: [SiShadcnui, "text-slate-300"],
  chakraui: [SiChakraui, "text-teal-300"],
  antdesign: [SiAntdesign, "text-blue-300"],
  a11y: [LuAccessibility, "text-cyan-300"],
  i18n: [LuLanguages, "text-emerald-300"],
  tdd: [LuTestTube, "text-lime-300"],
  rabbitmq: [SiRabbitmq, "text-orange-300"],
  prisma: [SiPrisma, "text-slate-300"],
  jwt: [SiJsonwebtokens, "text-pink-300"],
  sqlnosql: [LuDatabase, "text-sky-300"],
  rest: [LuPlug, "text-teal-300"],
  n8n: [LuWorkflow, "text-rose-300"],
  turborepo: [SiTurborepo, "text-red-300"],
  jira: [SiJira, "text-blue-300"],
  agents: [LuBot, "text-purple-300"],
  claude: [SiClaude, "text-orange-300"],
  mcp: [SiModelcontextprotocol, "text-slate-300"],
  telegram: [SiTelegram, "text-sky-300"],
  ngrok: [SiNgrok, "text-violet-300"],
  cicd: [LuGitBranch, "text-emerald-300"],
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
      src={icon === "reactforminate" ? reactForminateLogo : `/assets/logos/${icon}.webp`}
      className={`size-full object-contain ${icon === "express" || icon === "nextjs" ? "invert" : ""}`}
    />
  );
}
