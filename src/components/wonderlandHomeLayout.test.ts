import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TODDLER_SPACE_TABS } from "../data/toddler/toddlerSpaceTabs";

const root = path.resolve(__dirname, "../..");

describe("Toddler Wonderland home composition", () => {
  const view = fs.readFileSync(path.join(root, "src/components/ToddlerWorldView.tsx"), "utf8");
  const nav = fs.readFileSync(path.join(root, "src/components/ToddlerSpaceNav.tsx"), "utf8");
  const css = fs.readFileSync(path.join(root, "src/index.css"), "utf8");

  it("keeps eight scattered toys on the meadow", () => {
    expect(TODDLER_SPACE_TABS.map((tab) => tab.label)).toEqual([
      "Worlds",
      "Stories",
      "Games",
      "Focus",
      "Playhouse",
      "Phonics",
      "Counting",
      "My Buddy",
    ]);
    expect(nav).toContain('data-testid="toddler-space-nav"');
    expect(nav).toContain("DESTINATION_ICON");
    expect(nav).toContain("wonder-launch-icon--hero");
    expect(nav).toContain("wonder-picture-card");
    expect(nav).toContain("flex flex-col");
    expect(nav).not.toContain("speakText");
    expect(nav).not.toContain("is-named");
    expect(nav).toContain("is-opening");
    expect(css).toContain("wonderToyOpen");
    expect(css).toContain("border: 4px solid #fde68a");
    expect(css).toContain(".wonder-place-mark");
    expect(css).toContain("background: transparent");
    expect(css).toContain(".wonder-place-stage");
    expect(css).toContain(".wonder-home-stage");
    expect(css).toContain(".wonder-launcher--playroom");
    expect(css).toContain("--toy-rot");
    expect(css).toContain(".wonder-launch-icon--hero");
    expect(css).toContain("orientation: landscape");
    expect(view).toContain("HOME_ART.teddy");
    expect(view).not.toContain("HOME_ART.tree");
    expect(view).not.toContain("HOME_ART.butterfly");
    expect(view).toContain("min-h-dvh");
    expect(css).toContain(".wonder-home-sky");
    expect(css).toContain(".wonder-home-meadow");
    expect(css).toContain("100dvh");
    expect(css).toContain("rotate: var(--toy-rot");
    expect(css).toContain("/art/places/worlds.jpg");
    expect(css).toContain("/art/places/phonics.jpg");
    expect(css).toContain("/art/places/playhouse.jpg");
    expect(nav).not.toMatch(/games-dock|Games dock|worlds tabs/i);
    const app = fs.readFileSync(path.join(root, "src/App.tsx"), "utf8");
    const guard = fs.readFileSync(path.join(root, "src/utils/toddlerExperienceGuard.ts"), "utf8");
    expect(guard).toContain("wonderland_boot_v1");
    expect(app).toContain("readBootLearningStage");
    expect(app).toContain("h-dvh");
    expect(app).toContain("coerceNavigationTab");
  });

  it("groups rewards in a treasure tray and utilities in a dedicated rail", () => {
    expect(css).toContain(".wonder-treasure-tray");
    expect(css).toContain(".wonder-clay");
    expect(css).toContain(".wonder-brand-title");
    expect(css).toContain(".wonder-companion-band");
    expect(css).toContain(".play-board");
    expect(css).toContain(".play-theme-safari");
    expect(css).toContain(".play-theme-quiz");
    expect(css).toContain(".dest-buddy");
    expect(css).toContain(".world-hub-titleplate");
    expect(css).toContain(".wonder-home-teddy");
    expect(view).toContain('data-testid="wonder-treasure-tray"');
    expect(view).toContain('data-testid="wonder-companion-band"');
    expect(view).toContain('data-testid="wonder-utility-rail"');
    expect(view).toContain('data-testid="wonder-buddy-stage"');
    expect(view).toContain('data-testid="hud-champion-chip"');
    expect(view).toContain('data-testid="hud-star-count"');
    expect(view).toContain('data-testid="hud-sticker-count"');
    expect(view).toContain("wonder-brand-title");
    expect(view).toContain("wonder-home-playroom");
    expect(view).toContain("wonder-home-stage");
    expect(view).toContain('data-testid="wonder-home-tip"');
    expect(view.indexOf("wonder-home-playroom")).toBeLessThan(view.indexOf('data-testid="wonder-companion-band"'));
  });

  it("sizes landscape Home tiles from remaining viewport height", () => {
    expect(css).toContain("--wonder-tile: clamp(5.5rem");
    expect(css).toContain(".wonder-home-root");
    expect(view).toContain("wonder-home-root");
  });

  it("grows Home tiles on tall desktop landscape so the meadow is not empty", () => {
    expect(css).toContain("min-height: 700px");
    expect(css).toContain("--wonder-tile: clamp(11rem");
  });

  it("uses a 4-by-2 home launcher on landscape and desktop, not eight tiny tiles", () => {
    expect(css).not.toMatch(/flex-basis:\s*11(\.5|\.8)?%/);
    expect(css).toContain("flex: 0 0 calc(25% - 1.05rem)");
    expect(css).toContain("flex: 0 0 calc(25% - 0.55rem)");
    expect(css).toContain("aspect-ratio: 1 / 1.05");
    const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
    const manifest = fs.readFileSync(path.join(root, "public/manifest.webmanifest"), "utf8");
    expect(html).toContain("/manifest.webmanifest");
    expect(manifest).toContain('"orientation": "landscape"');
    expect(view).not.toMatch(/screen\.orientation\.lock/);
    expect(css).not.toContain("rotate: 90deg");
  });

  it("places clay Fox on Stories and Little Bear on Focus", () => {
    expect(view).toContain("CHARACTER_ART.fox");
    expect(view).toContain("A story in a box");
    const focus = fs.readFileSync(path.join(root, "src/components/ToddlerFocusBoard.tsx"), "utf8");
    expect(focus).toContain("CHARACTER_ART.littleBear");
    expect(focus).toContain("Little Bear");
    expect(css).toContain(".dest-intro");
  });

  it("keeps star digits on .count-num and does not hide rewards", () => {
    expect(view).toMatch(/className="count-num"[^>]*>\{starsCount\}/);
    expect(view).toMatch(/hud-sticker-count"[\s\S]{0,80}\{unlockedStickersCount\}\/\{TODDLER_STICKERS\.length\}/);
    expect(view).toContain("Star jar");
    expect(view).toContain("Stickers");
    expect(view).toContain("Quests");
    expect(view).toContain("{currentRank.title}");
  });
});
