"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiMaximize2, FiX } from "react-icons/fi";
import type { hobbies } from "@/content/hobbies";
import type { HobbiesData, Painting } from "@/features/hobbies/types";

export function HobbiesContent({
  data,
  t,
}: {
  data: HobbiesData;
  t: Record<keyof typeof hobbies, string>;
}) {
  const [active, setActive] = useState<Painting | null>(null);
  const [view, setView] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const collections = [
    { title: t.foodsTitle, items: data.foods.map((item) => ({ ...item, title: item.name })) },
    {
      title: t.travelTitle,
      items: data.travel.map((item) => ({ ...item, title: item.destination })),
    },
  ];
  return (
    <>
      <p className="border-t border-[var(--color-border)] pt-5 text-sm leading-7 @2xl:text-base @2xl:leading-7">
        {data.intro}
      </p>
      <section className="mt-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">{t.paintingsTitle}</h2>
          <p className="text-sidebar-fg text-xs">{t.paintingsHint}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
          {data.paintings.map((p) => (
            <button
              type="button"
              key={p.images[0]}
              aria-haspopup="dialog"
              onClick={() => {
                setActive(p);
                setView(0);
                dialog.current?.showModal();
              }}
              className="group bg-sidebar overflow-hidden rounded-xl border border-[var(--color-border)] text-start hover:border-[var(--color-accent)]"
            >
              <span className="relative block aspect-square">
                <Image
                  src={p.images[0]}
                  fill
                  sizes="(max-width: 720px) 45vw, 256px"
                  alt=""
                  className="object-contain"
                />
                <span
                  aria-hidden
                  className="to-editor/60 pointer-events-none absolute inset-0 bg-linear-to-br from-[var(--color-accent)]/30 group-hover:opacity-0 group-focus-visible:opacity-0 group-active:opacity-0 motion-safe:transition-opacity motion-safe:duration-300"
                />
              </span>
              <span className="flex items-center justify-between gap-2 p-3 text-xs font-medium @xl:text-sm">
                {p.title}
                <FiMaximize2 className="text-sidebar-fg shrink-0" aria-hidden />
              </span>
            </button>
          ))}
        </div>
      </section>
      <div className="mt-8 grid gap-5 @xl:grid-cols-2">
        {collections.map((group) => (
          <section
            key={group.title}
            className="bg-sidebar rounded-2xl border border-[var(--color-border)] px-5 pt-5 pb-1"
          >
            <h2 className="mb-2 text-lg font-semibold">{group.title}</h2>
            <ul className="divide-y divide-[var(--color-border)]">
              {group.items.map((item, i) => (
                <li key={i} className="flex items-center gap-4 py-3">
                  <span className="text-2xl" aria-hidden>
                    {item.emoji}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="text-sidebar-fg mt-1 text-xs leading-relaxed">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <h2 className="mt-8 mb-4 text-xl font-semibold">{t.passionsTitle}</h2>
      <ul className="grid gap-3 @sm:grid-cols-2 @3xl:grid-cols-3">
        {data.passions.map((item, i) => (
          <li key={i} className="bg-sidebar rounded-xl border border-[var(--color-border)] p-4">
            <h3 className="flex items-center gap-3 text-sm font-semibold">
              <span aria-hidden className="text-xl">
                {item.emoji}
              </span>
              {item.title}
            </h3>
            <p className="text-sidebar-fg mt-2 text-sm leading-relaxed">{item.description}</p>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-labelledby="painting-title"
        onClose={() => setActive(null)}
        className="bg-sidebar text-editor-fg m-auto w-[90vw] max-w-3xl rounded-2xl p-4 backdrop:bg-black/80"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 id="painting-title">{active?.title}</h2>
          <button
            type="button"
            className="rounded-lg p-2 hover:bg-[var(--color-sidebar-hover)]"
            aria-label={t.close}
            onClick={() => dialog.current?.close()}
          >
            <FiX aria-hidden />
          </button>
        </div>
        {active && (
          <>
            <div className="relative h-[min(82vw,65dvh,46rem)]">
              <Image
                alt={active.title}
                src={active.images[view]}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            {active.images.length > 1 && (
              <div className="mt-3 flex justify-center gap-2">
                {active.images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`${t.paintingView} ${index + 1}`}
                    aria-pressed={view === index}
                    onClick={() => setView(index)}
                    className="relative size-14 overflow-hidden rounded-lg border-2 border-transparent aria-pressed:border-[var(--color-accent)]"
                  >
                    <Image src={src} alt="" fill sizes="56px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
