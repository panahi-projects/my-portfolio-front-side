import Link from "next/link";

/** Root 404 page. */
export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-mono text-sm opacity-70">{"// 404 — file not found"}</p>
      <h2 className="text-lg font-semibold" style={{ color: "var(--color-editor-text)" }}>
        This page doesn&apos;t exist
      </h2>
      <Link
        href="/"
        className="rounded-md px-4 py-2 font-mono text-sm font-medium"
        style={{ background: "var(--color-accent)", color: "var(--color-editor-bg)" }}
      >
        Back home
      </Link>
    </div>
  );
}
