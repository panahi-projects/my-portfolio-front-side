"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { VscArrowLeft, VscEdit, VscLock, VscSave, VscSignOut } from "react-icons/vsc";
import type { Locale } from "@/content/locale";
import type { Field } from "@/services/content/content";
import { login, logout, publish } from "./actions";
import { SkillsEditor } from "./SkillsEditor";

const button =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded bg-[var(--color-accent)] px-4 py-2 font-semibold text-editor hover:brightness-110 disabled:cursor-default disabled:opacity-50";
const control =
  "w-full rounded border border-[var(--color-border)] bg-editor px-3 py-2 text-sm text-editor-fg focus:outline-2 focus:outline-[var(--color-accent)]";

export function Login({ enabled }: { enabled: boolean }) {
  const [message, action, pending] = useActionState(login, "");
  return (
    <div className="grid min-h-dvh place-items-center px-5">
      <form
        action={action}
        className="bg-sidebar w-full max-w-sm space-y-5 rounded-lg border border-[var(--color-border)] p-7 text-sm"
      >
        <VscLock className="size-7 text-[var(--color-accent)]" aria-hidden />
        <h1 className="text-xl font-semibold">Portfolio admin</h1>
        {enabled ? (
          <>
            <label className="block space-y-2">
              <span>Admin password</span>
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                maxLength={1024}
                className={control}
              />
            </label>
            <button disabled={pending} className={button + " w-full"}>
              {pending ? "Signing in…" : "Sign in"}
            </button>
          </>
        ) : (
          <p>Set ADMIN_PASSWORD to at least 16 characters on the server to enable sign-in.</p>
        )}
        {message && (
          <p role="alert" dir="auto">
            {message}
          </p>
        )}
        <Link className="inline-flex items-center gap-2 hover:underline" href="/">
          <VscArrowLeft /> Back to portfolio
        </Link>
      </form>
    </div>
  );
}

function label(value: string) {
  return value.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());
}

function fieldLabel(path: string) {
  return path
    .split(".")
    .map((part) => (/^\d+$/.test(part) ? Number(part) + 1 : label(part)))
    .join(" ");
}

interface EditorProps {
  locale: Locale;
  section: string;
  sections: string[];
  revision: string;
  fields: Field[];
}

export function Editor({ locale, section, sections, revision, fields }: EditorProps) {
  const [message, action, pending] = useActionState(publish, "");
  const [showResult, setShowResult] = useState(false);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const dirty = fields.some((field) => (edits[field.path] ?? field.value) !== field.value);
  const skills = fields.find((field) => field.kind === "skills");
  const groups = new Map<string, Field[]>();
  for (const field of fields) {
    if (field.kind === "skills") continue;
    const group = field.path.includes(".") ? field.path.split(".")[0] : "overview";
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group)!.push(field);
  }
  function confirmLeave(event: React.SyntheticEvent) {
    if (pending || (dirty && !window.confirm("Discard your unpublished changes?")))
      event.preventDefault();
  }
  return (
    <div className="mx-auto max-w-5xl px-4 text-sm sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] py-5">
        <h1 className="flex items-center gap-2 text-lg font-semibold">
          <VscEdit aria-hidden /> Portfolio admin
        </h1>
        <div className="flex items-center gap-5">
          <Link href="/" className="hover:underline" onClick={confirmLeave}>
            Portfolio
          </Link>
          <form action={logout} onSubmit={confirmLeave}>
            <button className="flex cursor-pointer items-center gap-2 hover:underline">
              <VscSignOut /> Sign out
            </button>
          </form>
        </div>
      </header>
      <div className="grid gap-6 py-6 md:grid-cols-[11rem_1fr]">
        <nav
          aria-label="Portfolio sections"
          className="flex flex-wrap content-start gap-1 md:flex-col"
        >
          {sections.map((name) => (
            <Link
              key={name}
              href={`/admin?section=${name}&locale=${locale}`}
              onClick={confirmLeave}
              aria-current={section === name ? "page" : undefined}
              className="rounded px-3 py-2 hover:bg-white/5 aria-[current=page]:bg-[var(--color-sidebar-hover)] aria-[current=page]:text-[var(--color-accent)]"
            >
              {label(name)}
            </Link>
          ))}
        </nav>
        <form
          action={action}
          onSubmit={() => setShowResult(true)}
          onChange={() => setShowResult(false)}
          className="min-w-0"
        >
          <input type="hidden" name="section" value={section} />
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="revision" value={revision} />
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">{label(section)}</h2>
            <nav
              aria-label="Editing language"
              className="bg-sidebar flex rounded border border-[var(--color-border)] p-1"
            >
              {(["en", "fa"] as const).map((lang) => (
                <Link
                  key={lang}
                  href={`/admin?section=${section}&locale=${lang}`}
                  onClick={confirmLeave}
                  lang={lang}
                  aria-current={locale === lang ? "true" : undefined}
                  className="aria-[current=true]:text-editor rounded px-3 py-1.5 aria-[current=true]:bg-[var(--color-accent)]"
                >
                  {lang === "en" ? "English" : "فارسی"}
                </Link>
              ))}
            </nav>
          </div>
          <fieldset disabled={pending} className="min-w-0 space-y-4 disabled:pointer-events-none">
            {skills && (
              <>
                <input
                  type="hidden"
                  name={skills.path}
                  value={edits[skills.path] ?? skills.value}
                />
                <SkillsEditor
                  initial={skills.value}
                  onChange={(value) => {
                    setShowResult(false);
                    setEdits({ [skills.path]: value });
                  }}
                />
              </>
            )}
            {[...groups].map(([group, items]) => (
              <fieldset
                key={group}
                className="bg-sidebar min-w-0 rounded-lg border border-[var(--color-border)] p-4 sm:p-5"
              >
                <legend className="px-2 font-semibold text-[var(--color-accent)]">
                  {label(group)}
                </legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  {items.map((field) => {
                    const { path, kind, maxLength } = field;
                    const props = {
                      name: path,
                      value: edits[path] ?? field.value,
                      required: true,
                      dir: kind === "email" || path.endsWith(".href") ? "ltr" : "auto",
                      onChange: (
                        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
                      ) => {
                        setEdits({ ...edits, [path]: event.target.value });
                      },
                    };
                    const wide =
                      kind === "textarea" ||
                      path.endsWith(".href") ||
                      group === "tagline" ||
                      path === "banner";
                    return (
                      <label key={path} className={wide ? "sm:col-span-2" : ""}>
                        <span className="mb-1.5 block text-xs">{fieldLabel(path)}</span>
                        {kind === "textarea" ? (
                          <textarea
                            {...props}
                            className={control}
                            rows={path === "body" ? 22 : 4}
                            maxLength={maxLength}
                          />
                        ) : (
                          <input
                            {...props}
                            type={kind}
                            className={
                              control + (kind === "color" ? " h-10 cursor-pointer p-1" : "")
                            }
                            maxLength={maxLength}
                          />
                        )}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </fieldset>
          <div className="bg-editor sticky bottom-0 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-border)] py-4">
            <p className="me-auto text-xs" role="status" dir="auto">
              {pending ? "Saving…" : showResult ? message : dirty ? "Unpublished changes" : ""}
            </p>
            <button className={button} disabled={pending || !dirty}>
              <VscSave aria-hidden />
              Publish changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
