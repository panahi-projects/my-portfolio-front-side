"use client";

import { useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { TrustedBy } from "@/features/projects/types";

/**
 * Auto-scrolling, looping logo marquee built on Embla. No external autoplay
 * plugin — a lightweight interval advances the carousel, paused on hover/focus.
 */
export function TrustedBySlider({ items }: { items: TrustedBy[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: true,
    containScroll: false,
  });

  const autoplay = useCallback(() => {
    if (!emblaApi) return () => {};
    const id = setInterval(() => {
      if (document.hidden) return;
      emblaApi.scrollNext();
    }, 2200);
    return () => clearInterval(id);
  }, [emblaApi]);

  useEffect(() => autoplay(), [autoplay]);

  return (
    <div
      dir="ltr"
      className="group relative overflow-hidden rounded-lg border py-4"
      style={{ borderColor: "var(--color-border)", background: "var(--color-sidebar-hover)" }}
    >
      {/* edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 start-0 z-10 w-16"
        style={{ background: "linear-gradient(90deg, var(--color-sidebar-hover), transparent)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 end-0 z-10 w-16"
        style={{ background: "linear-gradient(270deg, var(--color-sidebar-hover), transparent)" }}
        aria-hidden="true"
      />

      <div className="overflow-hidden" ref={emblaRef}>
        <ul className="flex items-center" style={{ touchAction: "pan-y" }}>
          {items.map((item) => (
            <li
              key={item.name}
              className="flex shrink-0 grow-0 basis-1/2 items-center justify-center px-4 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small static decorative logo */}
              <img
                src={item.logo}
                alt={item.name}
                height={56}
                className="h-14 w-auto opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                loading="lazy"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
