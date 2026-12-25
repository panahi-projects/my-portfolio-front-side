"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { VscCheck, VscError } from "react-icons/vsc";
import emailjs from "@emailjs/browser";
import type { contact } from "@/content/contact";
import type { fa } from "@/content/fa";

/**
 * EmailJS configuration, read from public env vars (safe to expose by design —
 * EmailJS public keys are client-side). See CONTACT_EMAIL_SETUP.md for setup.
 */
const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

const isEmailJsConfigured = () =>
  Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

type Status = "idle" | "success" | "error";

export function ContactForm({
  t,
  recipient,
}: {
  t: typeof contact | typeof fa.contact;
  recipient: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(1, t.form.required),
        email: z.email(t.form.invalidEmail),
        subject: z.string().optional(),
        message: z.string().min(1, t.form.required),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  // Auto-hide the toast a few seconds after it appears.
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  const onSubmit = handleSubmit(async (values) => {
    const subject = values.subject?.trim() || `Portfolio message from ${values.name}`;

    // Fallback when EmailJS isn't configured: open the user's mail client.
    if (!isEmailJsConfigured()) {
      const body = `${values.message}\n\n— ${values.name} (${values.email})`;
      window.location.assign(
        `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      );
      reset();
      setStatus("success");
      return;
    }

    try {
      await emailjs.send(
        EMAILJS.serviceId!,
        EMAILJS.templateId!,
        {
          // Common EmailJS template variables — map these in your template.
          from_name: values.name,
          reply_to: values.email,
          email: values.email,
          subject,
          message: values.message,
          to_email: recipient,
        },
        { publicKey: EMAILJS.publicKey! }
      );
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  });

  const fieldClass =
    "bg-editor w-full rounded-lg border border-[var(--color-border)] px-3 py-2.5 text-sm outline-none placeholder:text-sidebar-fg focus:border-[var(--color-accent)] aria-invalid:border-red-400";
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 @2xl:grid-cols-2">
      {(["name", "email", "subject", "message"] as const).map((field) => {
        const error = errors[field]?.message;
        const props = {
          ...register(field),
          id: "contact-" + field,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? "error-" + field : undefined,
          required: field !== "subject",
          className: fieldClass,
        };
        return (
          <div
            key={field}
            className={field === "subject" || field === "message" ? "@2xl:col-span-2" : ""}
          >
            <label htmlFor={props.id} className="mb-2 block text-sm">
              {t.form[field]}
              {props.required && (
                <span aria-hidden className="text-[var(--color-accent)]">
                  {" "}
                  *
                </span>
              )}
            </label>
            {field === "message" ? (
              <textarea {...props} rows={5} placeholder={t.form.messagePlaceholder} />
            ) : (
              <input
                {...props}
                type={field === "email" ? "email" : "text"}
                dir={field === "email" ? "ltr" : "auto"}
                autoComplete={field === "subject" ? "off" : field}
                placeholder={field === "email" ? t.form.emailPlaceholder : undefined}
              />
            )}
            {error && (
              <p id={"error-" + field} className="mt-1 text-xs text-red-300">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <div className="grid gap-3 @2xl:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono text-sm font-medium transition-opacity disabled:opacity-60"
          style={{ background: "var(--color-accent)", color: "var(--color-editor-bg)" }}
        >
          <span className="rtl:-scale-x-100" aria-hidden="true">
            →
          </span>
          <span>{isSubmitting ? t.form.sending : t.form.submit}</span>
        </button>

        <AnimatePresence>
          {status === "success" && (
            <motion.p
              key="ok"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex items-center gap-2 rounded-md border px-3 py-2 text-xs"
              style={{
                borderColor: "#22c55e",
                background: "rgba(34,197,94,0.1)",
                color: "#22c55e",
              }}
              role="status"
            >
              <VscCheck className="h-4 w-4" aria-hidden="true" />
              {isEmailJsConfigured() ? t.form.success : t.form.draft}
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              key="err"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex items-center gap-2 rounded-md border px-3 py-2 text-xs"
              style={{
                borderColor: "#ef4444",
                background: "rgba(239,68,68,0.1)",
                color: "#ef4444",
              }}
              role="alert"
            >
              <VscError className="h-4 w-4" aria-hidden="true" />
              {t.form.error}
            </motion.p>
          )}
        </AnimatePresence>

        <p className="text-sidebar-fg text-center text-xs">
          {isEmailJsConfigured() ? t.footer : t.mailto}
        </p>
      </div>
    </form>
  );
}
