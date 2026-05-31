"use client";

import { motion } from "framer-motion";

/**
 * Subtle animated "aurora" backdrop — three slow-drifting blurred blobs in the
 * theme accent family. Purely decorative; sits behind the page content.
 */
export function ProjectsBackground() {
  const blobs = [
    { color: "var(--color-accent)", x: ["-10%", "20%", "-10%"], y: ["-5%", "15%", "-5%"], size: 420 },
    { color: "#ec4899", x: ["70%", "55%", "70%"], y: ["10%", "30%", "10%"], size: 360 },
    { color: "#38bdf8", x: ["30%", "50%", "30%"], y: ["60%", "45%", "60%"], size: 380 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-20 blur-3xl"
          style={{ width: b.size, height: b.size, background: b.color }}
          animate={{ x: b.x, y: b.y }}
          transition={{ duration: 18 + i * 4, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
