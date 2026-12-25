"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { useInView } from "framer-motion";
import Image from "next/image";
import { VscChevronLeft, VscChevronRight, VscDebugPause, VscPlay } from "react-icons/vsc";
import type { TrustedBy, ProjectLabels } from "@/features/projects/types";
import styles from "./Brands.module.css";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useBrandRail(direction: "forward" | "backward", running: boolean) {
  const [ref, api] = useEmblaCarousel({ loop: true, dragFree: true, align: "start" }, [
    AutoScroll({ direction, speed: 0.55, startDelay: 400, playOnInit: false }),
  ]);
  useEffect(() => {
    if (!api) return;
    const sync = () => {
      const scroll = api.plugins().autoScroll;
      if (running) scroll.play();
      else scroll.stop();
    };
    sync();
    api.on("reInit", sync);
    return () => {
      api.off("reInit", sync);
    };
  }, [api, running]);
  return [ref, api] as const;
}

function BrandRow({ items }: { items: TrustedBy[] }) {
  return (
    <ul className="flex touch-pan-y">
      {items.map((item) => (
        <li
          key={item.logo}
          className={styles.slide}
          style={{ "--brand": item.color, "--surface": item.surface } as CSSProperties}
        >
          <a
            className={styles.brand}
            href={item.href === "#" ? undefined : item.href}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
          >
            <span className={styles.logo}>
              <Image width={72} height={40} unoptimized src={item.logo} alt="" draggable={false} />
            </span>
            <span className="min-w-0">
              <bdi>{item.name}</bdi>
              <span
                dir="auto"
                className="text-sidebar-fg mt-0.5 block text-xs leading-snug font-normal tracking-normal"
              >
                {item.description}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function TrustedBySlider({ items, labels }: { items: TrustedBy[]; labels: ProjectLabels }) {
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section);
  const reduced = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false
  );
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [hovering, setHovering] = useState(false);
  const enabled = playing ?? !reduced;
  const running = visible && enabled && !hovering;
  const [top, first] = useBrandRail("forward", running);
  const [bottom, second] = useBrandRail("backward", running);
  const middle = Math.ceil(items.length / 2);

  function step(next: boolean) {
    setPlaying(false);
    for (const api of [first, second]) {
      api?.plugins().autoScroll.stop();
      if (next) api?.scrollNext(reduced);
      else api?.scrollPrev(reduced);
    }
  }

  return (
    <section
      ref={section}
      aria-labelledby="brands-heading"
      className="border-t border-[var(--color-border)] pt-5"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 id="brands-heading" className="text-base font-semibold @lg:text-xl">
          {labels.trustedByTitle}
        </h2>
        <div dir="ltr" className={styles.controls}>
          <button type="button" aria-label={labels.previous} onClick={() => step(false)}>
            <VscChevronLeft />
          </button>
          <button
            type="button"
            aria-label={enabled ? labels.pause : labels.play}
            onClick={() => setPlaying(!enabled)}
          >
            {enabled ? <VscDebugPause /> : <VscPlay />}
          </button>
          <button type="button" aria-label={labels.next} onClick={() => step(true)}>
            <VscChevronRight />
          </button>
        </div>
      </div>
      <div
        dir="ltr"
        className={styles.rails}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onPointerDown={() => setPlaying(false)}
        onFocusCapture={() => setPlaying(false)}
      >
        <div ref={top} className="overflow-hidden">
          <BrandRow items={items.slice(0, middle)} />
        </div>
        <div ref={bottom} className="overflow-hidden">
          <BrandRow items={items.slice(middle)} />
        </div>
      </div>
    </section>
  );
}
