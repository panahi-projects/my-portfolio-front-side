/**
 * Zod request-body schemas for every write endpoint.
 *
 * Free-text fields are sanitized (trimmed + HTML/script-stripped) and then
 * validated for non-emptiness, so `<script>` payloads collapse to "" and fail
 * the required check. URL/icon/color fields are trimmed but not tag-stripped.
 */
import { z } from "zod";
import { sanitizeText } from "@/lib/middleware/validate";

// --- Reusable field helpers ----------------------------------------------
const sanitized = z.string().transform(sanitizeText);
const requiredText = sanitized.refine((s) => s.length > 0, {
  message: "This field is required.",
});
const trimmed = z.string().transform((s) => s.trim());
const requiredTrimmed = trimmed.refine((s) => s.length > 0, {
  message: "This field is required.",
});
const dateMonth = z
  .string()
  .transform((s) => s.trim())
  .refine((s) => /^\d{4}-\d{2}(-\d{2})?$/.test(s), {
    message: "Date must be in YYYY-MM or YYYY-MM-DD format.",
  });

// --- Profile (home hero) ---------------------------------------------------
const roleChipSchema = z.object({
  label: requiredText,
  dotColor: trimmed.optional(),
  isCompany: z.boolean().optional(),
});
const ctaButtonSchema = z.object({
  label: requiredText,
  href: requiredTrimmed,
  variant: z.enum(["filled", "outline"]),
  icon: trimmed.optional(),
});
const homeSocialLinkSchema = z.object({
  label: requiredText,
  href: requiredTrimmed,
  icon: requiredTrimmed,
});
const homeStatSchema = z.object({
  value: requiredText,
  label: requiredText,
});

export const profileUpdateSchema = z.object({
  name: requiredText,
  lastName: requiredText,
  title: requiredText,
  intro: requiredText,
  tagline: z.array(requiredText).min(1),
  roleChips: z.array(roleChipSchema),
  ctaButtons: z.array(ctaButtonSchema),
  socialLinks: z.array(homeSocialLinkSchema),
  stats: z.array(homeStatSchema),
});

// --- About -----------------------------------------------------------------
const focusItemSchema = z.object({
  emoji: requiredTrimmed,
  title: requiredText,
  description: requiredText,
});
const educationItemSchema = z.object({
  institution: requiredText,
  degree: requiredText,
  period: requiredText,
});

export const aboutUpdateSchema = z.object({
  bio: requiredText,
  location: requiredText,
  availabilityStatus: requiredText,
  currentFocus: z.array(focusItemSchema),
  education: z.array(educationItemSchema),
  cvUrl: requiredTrimmed,
});

// --- Contact ---------------------------------------------------------------
const contactSocialLinkSchema = z.object({
  label: requiredText,
  href: requiredTrimmed,
  icon: requiredTrimmed,
  handle: sanitized.optional(),
});

export const contactUpdateSchema = z.object({
  email: z.email("A valid email is required."),
  location: requiredText,
  timezone: requiredText,
  socialLinks: z.array(contactSocialLinkSchema),
});

// --- Settings --------------------------------------------------------------
export const settingsUpdateSchema = z.object({
  metaTitle: requiredText,
  metaDescription: requiredText,
  defaultTheme: requiredTrimmed,
});

// --- Skills ----------------------------------------------------------------
export const skillCreateSchema = z.object({
  name: requiredText,
  icon: requiredTrimmed,
  proficiency: z.number().int().min(0).max(100),
  category: requiredText,
  sortOrder: z.number().int().min(0).optional(),
});
export const skillUpdateSchema = skillCreateSchema; // PUT = full update

// --- Experience ------------------------------------------------------------
export const experienceCreateSchema = z.object({
  company: requiredText,
  role: requiredText,
  startDate: dateMonth,
  endDate: z.union([dateMonth, z.null()]).optional(),
  location: requiredText,
  current: z.boolean(),
  achievements: z.array(requiredText),
  techStack: z.array(requiredText),
  sortOrder: z.number().int().min(0).optional(),
});
export const experienceUpdateSchema = experienceCreateSchema; // PUT = full update

// --- Messages (public submission) ------------------------------------------
export const messageCreateSchema = z.object({
  name: requiredText,
  email: z.email("A valid email is required."),
  subject: sanitized.optional(),
  message: requiredText,
});

// --- Auth ------------------------------------------------------------------
export const loginSchema = z.object({
  email: z.email("A valid email is required."),
  password: z.string().min(1, "Password is required."),
});
