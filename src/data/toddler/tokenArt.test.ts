import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TOKEN_ART, tokenArtFor } from "./tokenArt";

const root = path.resolve(__dirname, "../../..");

describe("illustrated token art", () => {
  it("registers the four pilot animals with files on disk", () => {
    expect(Object.keys(TOKEN_ART).sort()).toEqual(["duck", "elephant", "lion", "monkey"]);
    for (const [id, entry] of Object.entries(TOKEN_ART)) {
      expect(tokenArtFor(id)).toEqual(entry);
      expect(entry.src.startsWith("/art/tokens/")).toBe(true);
      const file = path.join(root, "public", entry.src.replace(/^\//, ""));
      expect(fs.existsSync(file), file).toBe(true);
      expect(fs.statSync(file).size).toBeGreaterThan(8_000);
    }
  });

  it("does not invent art for unregistered ids", () => {
    expect(tokenArtFor("cow")).toBeUndefined();
    expect(tokenArtFor("giraffe")).toBeUndefined();
  });

  it("wires the pilot through QuizGlyph and Safari without replacing Tale photos", () => {
    const quiz = fs.readFileSync(path.join(root, "src/components/ToddlerQuizzesAndGames.tsx"), "utf8");
    const safari = fs.readFileSync(path.join(root, "src/components/ToddlerAnimalSafari.tsx"), "utf8");
    expect(quiz).toContain("IllustratedToken");
    expect(quiz).toContain("tokenArtFor(option.id)");
    expect(safari).toContain("animal.artSrc");
    expect(safari).toContain("tokenArtFor(animal.id)");
    const themes = fs.readFileSync(path.join(root, "src/data/toddler/toddlerWorldPlayThemes.ts"), "utf8");
    expect(themes).toContain('artSrc: "/safari/hen.jpg"');
    expect(themes).toContain('artSrc: "/safari/king.jpg"');
  });
});
