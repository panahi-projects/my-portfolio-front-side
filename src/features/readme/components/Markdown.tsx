"use client";

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/** VS Code-flavored renderers for the markdown primitives. */
const components: Components = {
  h1: ({ children }) => (
    <h2
      className="mb-4 text-2xl font-bold tracking-tight @2xl:text-3xl"
      style={{ color: "var(--color-editor-text)" }}
    >
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2
      className="mt-8 mb-3 border-b pb-3 text-lg font-semibold before:me-2 before:text-[var(--color-accent)] before:content-['#'] @2xl:text-xl"
      style={{ color: "var(--color-editor-text)", borderColor: "var(--color-border)" }}
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-6 mb-2 text-lg font-semibold" style={{ color: "var(--color-accent)" }}>
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="my-3 text-sm leading-relaxed md:text-base" style={{ opacity: 0.88 }}>
      {children}
    </p>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium underline decoration-dotted underline-offset-2 hover:opacity-80"
      style={{ color: "var(--color-accent)" }}
    >
      {children}
    </a>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold" style={{ color: "var(--color-editor-text)" }}>
      {children}
    </strong>
  ),
  ul: ({ children }) => (
    <ul className="my-3 ms-5 list-disc space-y-1.5 text-sm md:text-base">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-3 ms-5 list-decimal space-y-1.5 text-sm md:text-base">{children}</ol>
  ),
  li: ({ children }) => <li style={{ opacity: 0.88 }}>{children}</li>,
  blockquote: ({ children }) => (
    <blockquote
      className="bg-editor my-5 rounded-lg border-s-2 px-5 py-1 text-sm"
      style={{ borderColor: "var(--color-accent)", opacity: 0.8 }}
    >
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-6" style={{ borderColor: "var(--color-border)" }} />,
  code: ({ className, children }) => {
    const isBlock = Boolean(className);
    if (isBlock) {
      return <code className={`${className} font-mono text-[13px]`}>{children}</code>;
    }
    return (
      <code
        className="rounded px-1.5 py-0.5 font-mono text-[13px]"
        style={{ background: "var(--color-copilot-input-bg)", color: "var(--color-accent)" }}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre
      dir="ltr"
      className="my-4 overflow-x-auto rounded-xl border p-4 font-mono text-[13px] leading-relaxed"
      style={{
        background: "var(--color-copilot-input-bg)",
        borderColor: "var(--color-border)",
        color: "var(--color-editor-text)",
      }}
    >
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto rounded-lg">
      <table
        className="w-full min-w-[32rem] border-collapse text-sm"
        style={{ color: "var(--color-editor-text)" }}
      >
        {children}
      </table>
    </div>
  ),
  th: ({ children }) => (
    <th
      className="border px-3 py-2 text-start text-xs font-semibold tracking-wide uppercase"
      style={{ borderColor: "var(--color-border)", background: "var(--color-sidebar-hover)" }}
    >
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border px-3 py-2" style={{ borderColor: "var(--color-border)", opacity: 0.88 }}>
      {children}
    </td>
  ),
};

export function Markdown({ content }: { content: string }) {
  return (
    <div className="max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
