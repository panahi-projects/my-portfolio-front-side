/**
 * Entity "records" — the canonical objects the repository layer returns and
 * the API exposes as `data`. They are camelCase, have JSON columns parsed into
 * real arrays/objects, real booleans, and carry `id` + timestamps.
 *
 * Field-level content types (RoleChip, FocusItem, …) are reused from the
 * existing frontend type contracts so the data shape stays in lockstep.
 */
import type {
  RoleChip,
  CtaButton,
  HomeSocialLink,
  HomeStat,
} from "@/features/home/types";
import type { FocusItem, EducationItem } from "@/features/about/types";
import type { ContactSocialLink } from "@/features/contact/types";

export interface Timestamps {
  createdAt: string;
  updatedAt: string;
}

export interface ProfileRecord extends Timestamps {
  id: number;
  name: string;
  lastName: string;
  title: string;
  intro: string;
  tagline: string[];
  roleChips: RoleChip[];
  ctaButtons: CtaButton[];
  socialLinks: HomeSocialLink[];
  stats: HomeStat[];
}

export interface AboutRecord extends Timestamps {
  id: number;
  bio: string;
  location: string;
  availabilityStatus: string;
  currentFocus: FocusItem[];
  education: EducationItem[];
  cvUrl: string;
}

export interface ContactRecord extends Timestamps {
  id: number;
  email: string;
  location: string;
  timezone: string;
  socialLinks: ContactSocialLink[];
}

export interface SettingsRecord extends Timestamps {
  id: number;
  metaTitle: string;
  metaDescription: string;
  defaultTheme: string;
}

export interface SkillRecord extends Timestamps {
  id: number;
  name: string;
  icon: string;
  proficiency: number;
  category: string;
  sortOrder: number;
}

export interface ExperienceRecord extends Timestamps {
  id: number;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  location: string;
  current: boolean;
  achievements: string[];
  techStack: string[];
  sortOrder: number;
}

export interface MessageRecord extends Timestamps {
  id: number;
  name: string;
  email: string;
  subject: string | null;
  message: string;
}

// --- Create / Update DTOs (post-validation, pre-persistence) -------------

export type ProfileUpdateDTO = Partial<
  Omit<ProfileRecord, "id" | keyof Timestamps>
>;
export type AboutUpdateDTO = Partial<Omit<AboutRecord, "id" | keyof Timestamps>>;
export type ContactUpdateDTO = Partial<
  Omit<ContactRecord, "id" | keyof Timestamps>
>;
export type SettingsUpdateDTO = Partial<
  Omit<SettingsRecord, "id" | keyof Timestamps>
>;

export type SkillCreateDTO = Omit<
  SkillRecord,
  "id" | "sortOrder" | keyof Timestamps
> & { sortOrder?: number };
export type SkillUpdateDTO = Partial<SkillCreateDTO>;

export type ExperienceCreateDTO = Omit<
  ExperienceRecord,
  "id" | "endDate" | "sortOrder" | keyof Timestamps
> & { endDate?: string | null; sortOrder?: number };
export type ExperienceUpdateDTO = Partial<ExperienceCreateDTO>;

export type MessageCreateDTO = Omit<MessageRecord, "id" | keyof Timestamps>;
