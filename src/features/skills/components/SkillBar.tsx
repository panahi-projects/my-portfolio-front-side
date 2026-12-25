"use client";

import { SiFastapi, SiPython } from "react-icons/si";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SkillBarProps {
  name: string;
  /** 0–100. */
  proficiency: number | null;
  locale?: "en" | "fa";
  color: string;
  /** Icon slug → /assets/logos/<icon>.svg. Optional; falls back to no logo. */
  icon?: string;
}

/** A single skill row: logo · name · animated progress bar · percentage.
 *  The bar fills from 0 → proficiency the first time it scrolls into view. */
export function SkillBar({ name, proficiency, color, icon, locale = "en" }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  const Logo = icon === "python" ? SiPython : icon === "fastapi" ? SiFastapi : null;

  return (
    <div ref={ref} className="flex items-center gap-3">
      {icon ? (
        <span
          className="grid h-7 w-7 shrink-0 place-items-center rounded-md p-1"
          style={{ background: "#f4f4f5", boxShadow: "0 0 0 1px var(--color-border)" }}
          aria-hidden="true"
        >
          {Logo ? (
            <Logo className="h-full w-full" color={icon === "python" ? "#3776ab" : "#00897b"} />
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element -- small static decorative logo */
            <img
              src={`/assets/logos/${icon}.svg`}
              alt=""
              width={20}
              height={20}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          )}
        </span>
      ) : null}

      <span
        className="w-20 shrink-0 text-xs leading-tight md:w-28 md:text-sm"
        style={{ color: "var(--color-editor-text)", opacity: 0.85 }}
      >
        {name}
      </span>

      {proficiency !== null && (
        <>
          <div
            className="relative h-0.5 flex-1 rounded-full"
            style={{ background: "var(--color-border)" }}
            role="progressbar"
            aria-valuenow={proficiency}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={name}
          >
            <motion.div
              className="absolute inset-y-0 start-0 rounded-full"
              style={{ background: color }}
              initial={{ width: 0 }}
              animate={{ width: inView ? `${proficiency}%` : 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          </div>

          <span className="w-9 shrink-0 text-end text-xs font-medium" style={{ color }}>
            {new Intl.NumberFormat(locale, { style: "percent" }).format(proficiency / 100)}
          </span>
        </>
      )}
    </div>
  );
}
