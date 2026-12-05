import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "../..");

describe("Phase 2 destination polish", () => {
  it("puts quiz, shapes, bubbles, and bunny on cream play boards", () => {
    const games = fs.readFileSync(path.join(root, "src/components/ToddlerQuizzesAndGames.tsx"), "utf8");
    expect(games).toContain('data-testid="play-board-quiz"');
    expect(games).toContain('data-testid="play-board-shapes"');
    expect(games).toContain('data-testid="play-board-bubbles"');
    expect(games).toContain('data-testid="play-board-bunny"');
    expect(games).not.toContain("bg-[#141524]");
    expect(games).not.toContain("bg-[#151326]");
    expect(games).not.toContain("bg-[#121320]");
    expect(games).not.toContain("bg-[#131722]");
    expect(games).toContain("shape-glyph-");
    expect(games).toContain("text-6xl sm:text-7xl mb-2 filter drop-shadow-md");
    expect(games).toContain("IllustratedToken");
    expect(games).not.toContain("clipPath");
    expect(games).not.toContain("<ClayMark");
  });

  it("keeps dest-board play tokens as illustrated emoji, not ClayMark glyphs", () => {
    const phonics = fs.readFileSync(path.join(root, "src/components/ToddlerPhonicsBoard.tsx"), "utf8");
    const counting = fs.readFileSync(path.join(root, "src/components/ToddlerCountingBoard.tsx"), "utf8");
    const chips = fs.readFileSync(path.join(root, "src/components/wonderland/ClayMark.tsx"), "utf8");
    expect(phonics).not.toContain("<ClayMark");
    expect(counting).not.toContain("<ClayMark");
    expect(counting).not.toContain("<ClayMarks");
    expect(chips).toContain("{emoji}");
    expect(chips).toMatch(/dest-mode[\s\S]*\{emoji \?/);
  });

  it("keeps My Buddy as a paper studio, not a dark generator", () => {
    const buddy = fs.readFileSync(path.join(root, "src/components/BuddyAvatarStudio.tsx"), "utf8");
    expect(buddy).toContain('data-testid="buddy-studio"');
    expect(buddy).toContain("dest-buddy");
    expect(buddy).not.toContain("bg-[#14121f]");
    expect(buddy).toContain("ARCHETYPES");
    expect(buddy).toContain("handleSaveBuddy");
  });

  it("reads world hub titles on a paper plate over the cover", () => {
    const worlds = fs.readFileSync(path.join(root, "src/components/ToddlerWorldsNavigator.tsx"), "utf8");
    expect(worlds).toContain("world-hub-titleplate");
    expect(worlds).toContain("world-hub-scrim");
    expect(worlds).not.toContain("bg-slate-950/28");
  });
});
