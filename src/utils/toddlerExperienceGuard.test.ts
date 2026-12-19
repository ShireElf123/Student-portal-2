// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import {
  LEARNING_STAGE_STORAGE_KEY,
  TODDLER_STAGE,
  TODDLER_TAB,
  WONDERLAND_BOOT_STORAGE_KEY,
  coerceLearningStage,
  coerceNavigationTab,
  isDormantLearningStage,
  isDormantNavigationTab,
  persistToddlerExperience,
  readBootLearningStage,
  readBootNavigationTab,
} from "./toddlerExperienceGuard";

describe("toddlerExperienceGuard", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("treats Primary and Educator as dormant stages", () => {
    expect(isDormantLearningStage("primary")).toBe(true);
    expect(isDormantLearningStage("educator")).toBe(true);
    expect(isDormantLearningStage("toddler")).toBe(false);
  });

  it("treats every non-toddler tab as a dormant route", () => {
    expect(isDormantNavigationTab("homework")).toBe(true);
    expect(isDormantNavigationTab("primary-lab")).toBe(true);
    expect(isDormantNavigationTab("assessment")).toBe(true);
    expect(isDormantNavigationTab("parent")).toBe(true);
    expect(isDormantNavigationTab("odyssey")).toBe(true);
    expect(isDormantNavigationTab("toddler")).toBe(false);
  });

  it("coerces saved Primary/Educator state to toddler", () => {
    expect(coerceLearningStage("primary")).toBe(TODDLER_STAGE);
    expect(coerceLearningStage("educator")).toBe(TODDLER_STAGE);
    expect(coerceNavigationTab("homework")).toBe(TODDLER_TAB);
    expect(coerceNavigationTab("assessment")).toBe(TODDLER_TAB);
    expect(coerceNavigationTab("primary-lab")).toBe(TODDLER_TAB);
  });

  it("cold-starts Wonderland even when localStorage still says primary", () => {
    localStorage.setItem(WONDERLAND_BOOT_STORAGE_KEY, "1");
    localStorage.setItem(LEARNING_STAGE_STORAGE_KEY, "primary");
    expect(readBootLearningStage()).toBe(TODDLER_STAGE);
    expect(readBootNavigationTab()).toBe(TODDLER_TAB);
    expect(localStorage.getItem(LEARNING_STAGE_STORAGE_KEY)).toBe(TODDLER_STAGE);
  });

  it("refresh after an old educator session still boots Wonderland", () => {
    localStorage.setItem(LEARNING_STAGE_STORAGE_KEY, "educator");
    persistToddlerExperience();
    expect(readBootLearningStage()).toBe("toddler");
  });
});
