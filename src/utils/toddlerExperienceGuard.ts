/**
 * Toddler Wonderland is the only child-facing product until the owner
 * reactivates Primary / Educator. Keep those implementations in the tree;
 * this module is the single navigation boundary.
 */
import type { LearningStage, NavigationTab } from "../types";

export const TODDLER_EXPERIENCE_LOCKED = true;

export const TODDLER_STAGE: LearningStage = "toddler";
export const TODDLER_TAB: NavigationTab = "toddler";

export const LEARNING_STAGE_STORAGE_KEY = "my_student_portal_learning_stage";
export const WONDERLAND_BOOT_STORAGE_KEY = "wonderland_boot_v1";

export function isDormantLearningStage(stage: string | null | undefined): boolean {
  return stage === "primary" || stage === "educator";
}

export function isDormantNavigationTab(tab: string | null | undefined): boolean {
  return Boolean(tab) && tab !== TODDLER_TAB;
}

export function coerceLearningStage(stage?: string | null): LearningStage {
  if (!TODDLER_EXPERIENCE_LOCKED && (stage === "primary" || stage === "educator" || stage === "toddler")) {
    return stage;
  }
  return TODDLER_STAGE;
}

export function coerceNavigationTab(tab?: string | null): NavigationTab {
  if (!TODDLER_EXPERIENCE_LOCKED && tab) {
    return tab as NavigationTab;
  }
  return TODDLER_TAB;
}

/** Boot / refresh always land in Wonderland. Does not wipe stars or world progress. */
export function persistToddlerExperience(): void {
  try {
    localStorage.setItem(WONDERLAND_BOOT_STORAGE_KEY, "1");
    localStorage.setItem(LEARNING_STAGE_STORAGE_KEY, TODDLER_STAGE);
  } catch {
    // private mode
  }
}

export function readBootLearningStage(): LearningStage {
  try {
    persistToddlerExperience();
    const saved = localStorage.getItem(LEARNING_STAGE_STORAGE_KEY);
    return coerceLearningStage(saved);
  } catch {
    return TODDLER_STAGE;
  }
}

export function readBootNavigationTab(): NavigationTab {
  return coerceNavigationTab(TODDLER_TAB);
}
