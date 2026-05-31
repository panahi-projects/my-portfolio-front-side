"use client";

import { Fragment, type ReactNode } from "react";
import { motion } from "framer-motion";
import { VscCloudDownload } from "react-icons/vsc";
import Image from "next/image";
import { about as t } from "@/content/about";
import type { AboutData } from "@/features/about/types";

/** Keywords highlighted (accent) inside the bio paragraph. */
const BIO_KEYWORDS = [
  "Saeed Panahi",
  "Senior Software Engineer",
  "Balinex",
  "7+ years",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "React.js",
];

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function highlight(text: string, keywords: string[]): ReactNode {
  if (keywords.length === 0) return text;
  const pattern = new RegExp(`(${keywords.map(escapeRegExp).join("|")})`, "gi");
  return text.split(pattern).map((part, i) =>
    keywords.some((k) => k.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} style={{ color: "var(--color-accent)" }} className="font-medium">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

/** Teal section heading, e.g. "CURRENT FOCUS" (VS Code "type" color). */
function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2
      className="font-mono text-sm font-semibold tracking-widest uppercase"
      style={{ color: "#4ec9b0" }}
    >
      {children}
    </h2>
  );
}

const cardStyle = {
  borderColor: "var(--color-border)",
  background: "var(--color-sidebar-hover)",
} as const;

/** Entrance variant reused for cards that fade up as they scroll into view. */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const staggerList = {
  show: { transition: { staggerChildren: 0.08 } },
};

const inViewProps = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "0px 0px -10% 0px" },
} as const;

/** Animated body of the About page: photo reveal, bio card, focus + education
 *  cards that fade up on scroll, and the CV button. */
export function AboutContent({ data }: { data: AboutData }) {
  return (
    <>
      {/* Bio card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mt-8 overflow-hidden rounded-lg border p-5 md:p-6"
        style={cardStyle}
      >
        <motion.div
          className="absolute -top-8 right-4 md:hidden lg:flex"
          initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
          animate={{ opacity: 0.25, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
        >
          <Image
            src={"/assets/images/my-photo-1.png"}
            alt="my-photo"
            width={360}
            height={360}
          />
        </motion.div>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="flex items-center gap-1.5">
            <motion.span
              className="h-2 w-2 rounded-full"
              style={{ background: "#4ade80" }}
              aria-hidden="true"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span style={{ color: "#4ade80" }}>{data.availabilityStatus}</span>
          </span>
          <span className="opacity-40">·</span>
          <span className="opacity-60">{data.location}</span>
        </div>
        <p
          className="text-sm leading-relaxed md:text-base lg:pr-64"
          style={{ color: "var(--color-editor-text)", opacity: 0.85 }}
        >
          {highlight(data.bio, BIO_KEYWORDS)}
        </p>
      </motion.div>

      {/* Current focus */}
      <section className="mt-10">
        <SectionHeading>{t.currentFocus}</SectionHeading>
        <motion.ul
          variants={staggerList}
          {...inViewProps}
          className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {data.currentFocus.map((item) => (
            <motion.li
              key={item.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="flex items-start gap-3 rounded-lg border p-4"
              style={cardStyle}
            >
              <span className="text-lg leading-none" aria-hidden="true">
                {item.emoji}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium" style={{ color: "var(--color-editor-text)" }}>
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed opacity-60">{item.description}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* Education */}
      <section className="mt-10">
        <SectionHeading>{t.education}</SectionHeading>
        <motion.ul variants={staggerList} {...inViewProps} className="mt-4 flex flex-col gap-3">
          {data.education.map((edu) => (
            <motion.li
              key={`${edu.institution}-${edu.period}`}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="flex items-start gap-3 rounded-lg border p-4"
              style={cardStyle}
            >
              <span className="text-lg leading-none" aria-hidden="true">
                🎓
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium" style={{ color: "var(--color-editor-text)" }}>
                  {edu.institution}
                </p>
                <p className="mt-0.5 text-xs opacity-70">{edu.degree}</p>
              </div>
              <span className="shrink-0 text-xs opacity-50">{edu.period}</span>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* Download CV */}
      <motion.div
        className="mt-8"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <motion.a
          href={data.cvUrl}
          download
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium"
          style={{
            background: "var(--color-accent)",
            borderColor: "var(--color-accent)",
            color: "var(--color-editor-bg)",
          }}
        >
          <VscCloudDownload className="h-4 w-4" aria-hidden="true" />
          <span>{t.downloadCv}</span>
        </motion.a>
      </motion.div>
    </>
  );
}
