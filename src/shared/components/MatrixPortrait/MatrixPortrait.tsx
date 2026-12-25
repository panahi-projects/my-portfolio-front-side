"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { FiPause, FiPlay } from "react-icons/fi";
import { createRain, size } from "./rain";

const motionQuery = "(prefers-reduced-motion: reduce)";

export function MatrixPortrait({
  labels,
  className,
  preload = false,
}: {
  labels: { portrait: string; pausePortrait: string; playPortrait: string };
  className: string;
  preload?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useRef<ReturnType<typeof createRain>>(undefined);
  const visible = useInView(canvas);
  const [playing, setPlaying] = useState<boolean | null>(null);

  useEffect(() => {
    const media = window.matchMedia(motionQuery);
    const pause = () => {
      if (media.matches) setPlaying(false);
    };
    media.addEventListener("change", pause);
    return () => media.removeEventListener("change", pause);
  }, []);

  useEffect(() => {
    if (!visible || !playing) return;
    let last = performance.now();
    let frame: number;
    function tick(now: number) {
      const delta = now - last;
      if (delta >= 1000 / 24) {
        draw.current?.(Math.min(delta, 100) / 1000);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible]);

  const label = playing ? labels.pausePortrait : labels.playPortrait;
  const Icon = playing ? FiPause : FiPlay;
  return (
    <div className={`relative aspect-square overflow-hidden ${className}`}>
      <Image
        src="/assets/images/myself.webp"
        width={640}
        height={640}
        alt={labels.portrait}
        preload={preload}
        unoptimized
        className="block size-full"
        onLoad={({ currentTarget }) => {
          if (!canvas.current) return;
          draw.current = createRain(canvas.current, currentTarget);
          if (!draw.current) return;
          draw.current(0);
          setPlaying(!window.matchMedia(motionQuery).matches);
        }}
      />
      <canvas
        ref={canvas}
        width={size}
        height={size}
        aria-hidden
        className="absolute inset-0 size-full"
      />
      {playing !== null && (
        <button
          type="button"
          aria-label={label}
          title={label}
          className="group absolute inset-0 flex cursor-pointer items-end justify-center rounded-[inherit] pb-[7%] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-300"
          onClick={() => setPlaying(!playing)}
        >
          <Icon
            aria-hidden
            className="size-7 rounded-full bg-black/75 p-1.5 text-emerald-200 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity"
          />
        </button>
      )}
    </div>
  );
}
