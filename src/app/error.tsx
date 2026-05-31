"use client";

import { useEffect } from "react";

/**
 * Root error boundary. Catches render/data-fetch failures (e.g. the API being
 * unreachable) and offers a retry instead of crashing the whole app.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-mono text-sm opacity-70">
        {"// something went wrong loading this page"}
      </p>
      <h2 className="text-lg font-semibold" style={{ color: "var(--color-editor-text)" }}>
        Unable to load content
      </h2>
      <button
        type="button"
        onClick={reset}
        className="rounded-md px-4 py-2 font-mono text-sm font-medium"
        style={{ background: "var(--color-accent)", color: "var(--color-editor-bg)" }}
      >
        Try again
      </button>
    </div>
  );
}
