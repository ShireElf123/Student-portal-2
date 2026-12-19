// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { completionBonusStars, hasFinishedPlay } from "./toddlerPlayRewards";

describe("toddlerPlayRewards", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("gives the full finale the first time and a halved bonus on replay", () => {
    expect(completionBonusStars("animal-quiz", 3)).toBe(3);
    expect(hasFinishedPlay("animal-quiz")).toBe(true);
    expect(completionBonusStars("animal-quiz", 3)).toBe(1);
    expect(completionBonusStars("shape-match", 3)).toBe(3);
  });
});
