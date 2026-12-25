/** Data contract for the Skills page. */

export interface Skill {
  name: string;
  /** Icon slug (devicon-style), e.g. "react", "typescript". */
  icon: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface SkillsData {
  categories: SkillCategory[];
}
