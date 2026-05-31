"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { VscWindow, VscCheck } from "react-icons/vsc";
import { common } from "@/content/common";

const STORAGE_KEY = "portfolio-desktop-suggest-dismissed";
/** Auto-dismiss after this many ms if the user doesn't act. */
const AUTO_DISMISS_MS = 8000;

/**
 * Mobile-only nudge suggesting the desktop experience: a blurred overlay + a
 * playful spring-in card with a wobbling monitor emoji.
 *
 * Persistence is intentional and only happens on the explicit action button:
 * - `acknowledge()` (button) writes to localStorage → never shown again.
 * - `hide()` (auto-timeout or overlay tap) just closes it for now → it reappears
 *   on the next page load until the user actually acknowledges.
 *
 * The auto-dismiss countdown starts on page load and is driven by a
 * requestAnimationFrame loop, so the progress bar animates from the first frame.
 * Pressing/touching the card pauses both the countdown and the bar; releasing
 * resumes from exactly where they left off.
 *
 * Desktop is excluded two ways: the `md:hidden` wrapper (CSS) and an early
 * width check (so the timer/overlay never even mount on large screens).
 */
export function DesktopSuggestPopup() {
  const t = common.desktopSuggest;
  const [show, setShow] = useState(false);
  const [paused, setPaused] = useState(false);
  /** Remaining fraction of the countdown, 1 → full bar, 0 → expired. */
  const [fraction, setFraction] = useState(1);

  const remainingRef = useRef(AUTO_DISMISS_MS);

  // Soft close — hides for this page view but does NOT persist.
  const hide = useCallback(() => setShow(false), []);

  // Hard dismiss — persists so the popup never shows again. Button-only.
  const acknowledge = useCallback(() => {
    setShow(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* localStorage unavailable */
    }
  }, []);

  // One-time reveal: mobile-width viewports that haven't dismissed before.
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (!isMobile) return;

    let dismissed = false;
    try {
      dismissed = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      /* localStorage unavailable */
    }
    if (dismissed) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional one-time post-mount reveal after the localStorage check
    setShow(true);
  }, []);

  // Countdown driver: a rAF loop that runs while the popup is visible and not
  // paused. It decrements the banked remaining time and updates the bar each
  // frame. Pausing/closing cancels the loop but keeps `remainingRef`, so the
  // next run continues seamlessly. Soft close on expiry — not persisted.
  useEffect(() => {
    if (!show || paused) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      remainingRef.current = Math.max(0, remainingRef.current - dt);
      setFraction(remainingRef.current / AUTO_DISMISS_MS);

      if (remainingRef.current <= 0) {
        hide();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [show, paused, hide]);

  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);

  return (
    <div className="md:hidden">
      <AnimatePresence>
        {show && (
          <>
            {/* Blurred overlay */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm"
              onClick={hide}
              aria-hidden="true"
            />

            {/* Popup card */}
            <motion.div
              key="card"
              initial={{ opacity: 0, y: 60, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              // Pause the countdown while pressed; resume on release / cancel.
              onPointerDown={pause}
              onPointerUp={resume}
              onPointerCancel={resume}
              onPointerLeave={resume}
              className="fixed inset-x-4 bottom-6 z-[71] overflow-hidden rounded-2xl border p-5 shadow-2xl"
              style={{
                background: "var(--color-sidebar-bg)",
                borderColor: "var(--color-border)",
                color: "var(--color-editor-text)",
              }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="desktop-suggest-title"
            >
              {/* playful glow */}
              <div
                className="pointer-events-none absolute -top-10 -end-10 h-32 w-32 rounded-full opacity-30 blur-3xl"
                style={{ background: "var(--color-accent)" }}
                aria-hidden="true"
              />

              <div className="relative flex items-start gap-3">
                <motion.span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl"
                  style={{ background: "var(--color-sidebar-hover)" }}
                  aria-hidden="true"
                  animate={{ rotate: [0, -12, 12, -8, 8, 0], y: [0, -3, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2 }}
                >
                  🖥️
                </motion.span>

                <div className="min-w-0 flex-1">
                  <h2
                    id="desktop-suggest-title"
                    className="flex items-center gap-1.5 text-sm font-semibold"
                  >
                    <VscWindow
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--color-accent)" }}
                      aria-hidden="true"
                    />
                    {t.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed opacity-75">{t.body}</p>

                  <button
                    type="button"
                    onClick={acknowledge}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium transition-opacity active:opacity-80"
                    style={{ background: "var(--color-accent)", color: "var(--color-editor-bg)" }}
                  >
                    <VscCheck className="h-4 w-4" aria-hidden="true" />
                    {t.dismiss}
                  </button>
                </div>
              </div>

              {/* auto-dismiss progress bar — width tracks the rAF countdown, so
                  it freezes while paused and resumes on release */}
              <div
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left"
                style={{ background: "var(--color-accent)", transform: `scaleX(${fraction})` }}
                aria-hidden="true"
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
