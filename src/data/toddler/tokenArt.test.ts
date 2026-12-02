import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TOKEN_ART, TOKEN_ID_FOR_EMOJI, tokenArtFor, tokenIdForEmoji } from "./tokenArt";

const root = path.resolve(__dirname, "../../..");

/** VP8X feature flags: bit 4 means the bitstream has an alpha channel. */
function webpHasAlpha(buf: Buffer): boolean {
  if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") return false;
  let i = 12;
  while (i + 8 <= buf.length) {
    const tag = buf.toString("ascii", i, i + 4);
    const size = buf.readUInt32LE(i + 4);
    if (tag === "VP8X") return (buf[i + 8] & 0x10) !== 0;
    i += 8 + size + (size & 1);
  }
  return false;
}

describe("illustrated token art", () => {
  it("registers approved animals and batch-2 objects with files on disk", () => {
    expect(Object.keys(TOKEN_ART).sort()).toEqual([
      "apple",
      "backpack",
      "bowl",
      "bun",
      "bus",
      "cookie",
      "cup",
      "duck",
      "egg",
      "elephant",
      "hat",
      "lion",
      "loaf",
      "monkey",
    ]);
    for (const [id, entry] of Object.entries(TOKEN_ART)) {
      expect(tokenArtFor(id)).toEqual(entry);
      expect(entry.src.startsWith("/art/tokens/")).toBe(true);
      const file = path.join(root, "public", entry.src.replace(/^\//, ""));
      expect(fs.existsSync(file), file).toBe(true);
      expect(fs.statSync(file).size).toBeGreaterThan(8_000);
      expect(webpHasAlpha(fs.readFileSync(file)), `${id} must be a VP8X alpha WebP`).toBe(true);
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

  it("maps Phonics and Counting object emoji to batch-2 tokens", () => {
    expect(tokenIdForEmoji("🚌")).toBe("bus");
    expect(tokenIdForEmoji("🎩")).toBe("hat");
    expect(tokenIdForEmoji("🍞")).toBe("loaf");
    expect(tokenIdForEmoji("🍪")).toBe("cookie");
    expect(tokenIdForEmoji("🥣")).toBe("bowl");
    expect(tokenIdForEmoji("🎒")).toBe("backpack");
    expect(tokenIdForEmoji("🥯")).toBe("bun");
    expect(tokenIdForEmoji("🥤")).toBe("cup");
    expect(tokenIdForEmoji("🥚")).toBe("egg");
    expect(tokenIdForEmoji("🍎")).toBe("apple");
    expect(Object.keys(TOKEN_ID_FOR_EMOJI).sort()).toHaveLength(10);
    const phonics = fs.readFileSync(path.join(root, "src/components/ToddlerPhonicsBoard.tsx"), "utf8");
    const counting = fs.readFileSync(path.join(root, "src/components/ToddlerCountingBoard.tsx"), "utf8");
    expect(phonics).toContain("TokenGlyph");
    expect(counting).toContain("TokenGlyph");
    expect(counting).toContain("TokenGlyphRow");
  });
});
