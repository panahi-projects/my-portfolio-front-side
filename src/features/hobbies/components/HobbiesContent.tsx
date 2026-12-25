"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VscClose } from "react-icons/vsc";
import type { hobbies } from "@/content/hobbies";
import type { HobbiesData, Painting } from "@/features/hobbies/types";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

/** Warm, uppercase section heading with a leading emoji. */
function SectionHeading({ emoji, children }: { emoji: string; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight md:text-2xl">
      <motion.span
        aria-hidden="true"
        animate={{ rotate: [0, -8, 8, -8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 3 }}
      >
        {emoji}
      </motion.span>
      <span style={{ color: "var(--color-editor-text)" }}>{children}</span>
    </h2>
  );
}

export function HobbiesContent({
  data,
  t,
}: {
  data: HobbiesData;
  t: Record<keyof typeof hobbies, string>;
}) {
  const [active, setActive] = useState<Painting | null>(null);

  return (
    <div className="mt-8 flex flex-col gap-14">
      {/* Intro */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl text-base leading-relaxed md:text-lg"
        style={{ color: "var(--color-editor-text)", opacity: 0.9 }}
      >
        {data.intro}
      </motion.p>

      {/* Paintings */}
      <section>
        <SectionHeading emoji="🎨">{t.paintingsTitle}</SectionHeading>
        <p className="mt-1 font-mono text-xs opacity-50">{t.paintingsHint}</p>

        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {data.paintings.map((p, i) => (
            <motion.button
              key={p.title}
              type="button"
              variants={fadeUp}
              onClick={() => setActive(p)}
              whileHover={{ scale: 1.04, rotate: i % 2 === 0 ? 1.5 : -1.5 }}
              whileTap={{ scale: 0.97 }}
              className="group relative aspect-square overflow-hidden rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              style={{ borderColor: "var(--color-border)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static artwork */}
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <span
                className="absolute inset-x-0 bottom-0 translate-y-full p-2 text-start font-mono text-[11px] text-white transition-transform duration-300 group-hover:translate-y-0"
                style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.7), transparent)" }}
              >
                {p.title}
              </span>
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* Foods */}
      <section>
        <SectionHeading emoji="🍕">{t.foodsTitle}</SectionHeading>
        <motion.ul
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {data.foods.map((food) => (
            <motion.li
              key={food.name}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="flex flex-col items-center gap-2 rounded-xl border p-5 text-center"
              style={{
                borderColor: "var(--color-border)",
                background: "var(--color-sidebar-hover)",
              }}
            >
              <motion.span
                className="text-5xl"
                aria-hidden="true"
                whileHover={{ scale: 1.25, rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {food.emoji}
              </motion.span>
              <span className="text-sm font-semibold" style={{ color: "var(--color-editor-text)" }}>
                {food.name}
              </span>
              <span className="text-xs leading-relaxed opacity-60">{food.note}</span>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* Travel */}
      <section>
        <SectionHeading emoji="✈️">{t.travelTitle}</SectionHeading>
        <motion.ul
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {data.travel.map((spot) => (
            <motion.li
              key={spot.destination}
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              className="relative overflow-hidden rounded-xl border p-5"
              style={{
                borderColor: "var(--color-border)",
                background: "var(--color-sidebar-hover)",
              }}
            >
              <span className="text-3xl" aria-hidden="true">
                {spot.emoji}
              </span>
              <p
                className="mt-2 text-sm font-semibold"
                style={{ color: "var(--color-editor-text)" }}
              >
                {spot.destination}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed opacity-60">{spot.note}</p>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* Passions */}
      <section>
        <SectionHeading emoji="💜">{t.passionsTitle}</SectionHeading>
        <motion.ul
          variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3"
        >
          {data.passions.map((passion) => (
            <motion.li
              key={passion.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="flex items-start gap-3 rounded-xl border p-4"
              style={{
                borderColor: "var(--color-border)",
                background: "var(--color-sidebar-hover)",
              }}
            >
              <motion.span
                className="text-2xl leading-none"
                aria-hidden="true"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                {passion.emoji}
              </motion.span>
              <span className="min-w-0">
                <span
                  className="block text-sm font-semibold"
                  style={{ color: "var(--color-editor-text)" }}
                >
                  {passion.title}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed opacity-60">
                  {passion.description}
                </span>
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* Painting lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-black/75 p-6"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border"
              style={{ borderColor: "var(--color-border)", background: "var(--color-sidebar-bg)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static artwork */}
              <img src={active.image} alt={active.title} className="w-full" />
              <div className="flex items-center justify-between p-4">
                <span className="font-mono text-sm" style={{ color: "var(--color-editor-text)" }}>
                  {active.title}
                </span>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label={t.close}
                  className="grid h-8 w-8 place-items-center rounded hover:bg-white/10"
                >
                  <VscClose className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
