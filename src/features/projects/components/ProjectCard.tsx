"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { VscArrowRight, VscLinkExternal } from "react-icons/vsc";
import type { Project } from "@/features/projects/types";

/** Max tilt in degrees applied on pointer move. */
const TILT = 6;

/**
 * A single project card with a pointer-tracking 3D tilt and an accent glow that
 * follows the cursor. Image on top, title + subtitle + tech chips below.
 */
export function ProjectCard({
  project,
  index,
  actionLabel,
}: {
  project: Project;
  index: number;
  actionLabel: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Cursor position within the card, as a percentage (0–100).
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  // Tilt angles, spring-smoothed for a natural feel.
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });

  const glow = useMotionTemplate`radial-gradient(240px circle at ${mx}% ${my}%, ${project.accent}22, transparent 65%)`;

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mx.set(nx * 100);
    my.set(ny * 100);
    ry.set((nx - 0.5) * 2 * TILT);
    rx.set(-(ny - 0.5) * 2 * TILT);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
    mx.set(50);
    my.set(50);
  };

  const external = project.href.startsWith("http");

  return (
    <motion.a
      ref={ref}
      href={project.href || "#"}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: "easeOut" }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
    >
      <span
        className="absolute inset-0 rounded-xl"
        style={{
          border: "1px solid var(--color-border)",
          background: "var(--color-sidebar-hover)",
        }}
        aria-hidden="true"
      />
      {/* cursor-follow glow */}
      <motion.span
        className="pointer-events-none absolute inset-0 z-10 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
        aria-hidden="true"
      />

      {/* cover image */}
      <div className="relative z-0 aspect-[16/10] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- static project cover */}
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span
          className="absolute top-3 z-10 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-white backdrop-blur-sm"
          style={{ insetInlineStart: "0.75rem", background: project.accent + "cc" }}
        >
          {project.tag}
        </span>
      </div>

      {/* body */}
      <div className="relative z-10 flex flex-1 flex-col p-4">
        <h3
          className="flex items-center gap-1.5 text-base font-semibold"
          style={{ color: "var(--color-editor-text)" }}
        >
          {project.title}
          {external ? (
            <VscLinkExternal
              className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-60"
              aria-hidden="true"
            />
          ) : null}
        </h3>
        <p className="mt-1 text-xs leading-relaxed opacity-60">{project.subtitle}</p>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded border px-1.5 py-0.5 font-mono text-[10px]"
              style={{
                borderColor: "var(--color-border)",
                background: "var(--color-editor-bg)",
                color: "var(--color-editor-text)",
                opacity: 0.8,
              }}
            >
              {tech}
            </li>
          ))}
        </ul>

        <span
          className="mt-4 flex items-center gap-1 font-mono text-xs font-medium"
          style={{ color: project.accent }}
        >
          {actionLabel}
          <VscArrowRight
            className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </motion.a>
  );
}
