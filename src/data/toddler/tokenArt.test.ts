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
  it("registers approved animals and object tokens with files on disk", () => {
    expect(Object.keys(TOKEN_ART).sort()).toEqual([
      "ant",
      "apple",
      "ay",
      "backpack",
      "bag",
      "ball",
      "balloon",
      "banana",
      "bat",
      "bead",
      "bear",
      "bed",
      "bee",
      "bee-letter",
      "beetle",
      "bell",
      "bench",
      "berry",
      "bike",
      "bird",
      "boat",
      "book",
      "boot",
      "bowl",
      "box",
      "bread",
      "brush",
      "bun",
      "bunny",
      "bus",
      "butterfly",
      "button",
      "camel",
      "can",
      "car",
      "carrot",
      "castle",
      "cat",
      "cave",
      "chick",
      "circle",
      "clock",
      "cloud",
      "coin",
      "cookie",
      "cow",
      "crayon",
      "cricket",
      "crown",
      "cup",
      "deer",
      "dog",
      "dolphin",
      "door",
      "dot",
      "dragon",
      "dragonfly",
      "drop",
      "drum",
      "duck",
      "egg",
      "elephant",
      "ess",
      "ferry",
      "fish",
      "flake",
      "fountain",
      "fox",
      "frog",
      "gem",
      "giraffe",
      "goat",
      "gorilla",
      "grape",
      "grapes",
      "gum",
      "hat",
      "heart",
      "heli",
      "hen",
      "hippo",
      "horse",
      "house",
      "igloo",
      "ink",
      "jam",
      "key",
      "king",
      "ladybug",
      "lamp",
      "leaf",
      "lemon",
      "leopard",
      "letter",
      "lights",
      "lily",
      "lion",
      "loaf",
      "log",
      "map",
      "milk",
      "monkey",
      "moon",
      "mop",
      "moth",
      "mouse",
      "mug",
      "mushroom",
      "net",
      "note",
      "nut",
      "orange",
      "oven",
      "owl",
      "paint",
      "pan",
      "parrot",
      "peg",
      "pen",
      "penguin",
      "pig",
      "pine",
      "pizza",
      "plane",
      "plate",
      "pot",
      "rain",
      "rainbow",
      "reed",
      "rhino",
      "ribbon",
      "rooster",
      "rope",
      "scissors",
      "seal",
      "seed",
      "sheep",
      "shirt",
      "sloth",
      "slug",
      "smile",
      "snail",
      "snake",
      "soap",
      "sock",
      "sowbug",
      "spider",
      "spoon",
      "square",
      "squirrel",
      "star",
      "sticker",
      "stop",
      "sun",
      "tag",
      "tap",
      "taxi",
      "teddy",
      "ten",
      "tiger",
      "tomato",
      "towel",
      "train",
      "triangle",
      "trophy",
      "turtle",
      "umbrella",
      "van",
      "wagon",
      "watermelon",
      "whale",
      "window",
      "worm",
      "zebra",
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
    expect(tokenArtFor("otter")).toBeUndefined();
    expect(tokenArtFor("snow")).toBeUndefined();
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

  it("maps Phonics and Counting object emoji to illustrated tokens", () => {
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
    expect(tokenIdForEmoji("🍋")).toBe("lemon");
    expect(tokenIdForEmoji("💰")).toBe("coin");
    expect(tokenIdForEmoji("👢")).toBe("boot");
    expect(tokenIdForEmoji("📌")).toBe("peg");
    expect(tokenIdForEmoji("📗")).toBe("book");
    expect(tokenIdForEmoji("⭐")).toBe("star");
    expect(tokenIdForEmoji("🔘")).toBe("button");
    expect(tokenIdForEmoji("☀️")).toBe("sun");
    expect(tokenIdForEmoji("🌙")).toBe("moon");
    expect(tokenIdForEmoji("🖍️")).toBe("crayon");
    expect(tokenIdForEmoji("📦")).toBe("box");
    expect(tokenIdForEmoji("👕")).toBe("shirt");
    expect(tokenIdForEmoji("🚪")).toBe("door");
    expect(tokenIdForEmoji("🍯")).toBe("jam");
    expect(tokenIdForEmoji("👟")).toBe("sock");
    expect(tokenIdForEmoji("🍳")).toBe("pan");
    expect(tokenIdForEmoji("🚕")).toBe("taxi");
    expect(tokenIdForEmoji("🍲")).toBe("pot");
    expect(tokenIdForEmoji("🍽️")).toBe("plate");
    expect(tokenIdForEmoji("⛴️")).toBe("ferry");
    expect(tokenIdForEmoji("🔑")).toBe("key");
    expect(tokenIdForEmoji("🍊")).toBe("orange");
    expect(tokenIdForEmoji("☂️")).toBe("umbrella");
    expect(tokenIdForEmoji("🚐")).toBe("van");
    expect(tokenIdForEmoji("🥛")).toBe("milk");
    expect(tokenIdForEmoji("🔔")).toBe("bell");
    expect(tokenIdForEmoji("💡")).toBe("lamp");
    expect(tokenIdForEmoji("👜")).toBe("bag");
    expect(tokenIdForEmoji("✉️")).toBe("letter");
    expect(tokenIdForEmoji("🏀")).toBe("ball");
    expect(tokenIdForEmoji("🛥️")).toBe("boat");
    expect(tokenIdForEmoji("✒️")).toBe("ink");
    expect(tokenIdForEmoji("🌱")).toBe("seed");
    expect(tokenIdForEmoji("💧")).toBe("drop");
    expect(tokenIdForEmoji("🍅")).toBe("tomato");
    expect(tokenIdForEmoji("🥫")).toBe("can");
    expect(tokenIdForEmoji("🗺️")).toBe("map");
    expect(tokenIdForEmoji("🖊️")).toBe("pen");
    expect(tokenIdForEmoji("🛏️")).toBe("bed");
    expect(tokenIdForEmoji("👑")).toBe("crown");
    expect(tokenIdForEmoji("🛑")).toBe("stop");
    expect(tokenIdForEmoji("🍉")).toBe("watermelon");
    expect(tokenIdForEmoji("🥜")).toBe("nut");
    expect(tokenIdForEmoji("🥅")).toBe("net");
    expect(tokenIdForEmoji("🗑️")).toBe("mop");
    expect(tokenIdForEmoji("🎀")).toBe("ribbon");
    expect(tokenIdForEmoji("🍬")).toBe("gum");
    expect(tokenIdForEmoji("🎈")).toBe("balloon");
    expect(tokenIdForEmoji("🛒")).toBe("wagon");
    expect(tokenIdForEmoji("☕")).toBe("mug");
    expect(tokenIdForEmoji("🏡")).toBe("house");
    expect(tokenIdForEmoji("🌧️")).toBe("rain");
    expect(tokenIdForEmoji("➰")).toBe("rope");
    expect(tokenIdForEmoji("🏷️")).toBe("tag");
    expect(tokenIdForEmoji("🥄")).toBe("spoon");
    expect(tokenIdForEmoji("🚰")).toBe("tap");
    expect(tokenIdForEmoji("✂️")).toBe("scissors");
    expect(tokenIdForEmoji("🏆")).toBe("trophy");
    expect(tokenIdForEmoji("🧸")).toBe("teddy");
    expect(tokenIdForEmoji("🌳")).toBe("log");
    expect(tokenIdForEmoji("🐷")).toBe("pig");
    expect(tokenIdForEmoji("🐔")).toBe("hen");
    expect(tokenIdForEmoji("🐱")).toBe("cat");
    expect(tokenIdForEmoji("🦊")).toBe("fox");
    expect(tokenIdForEmoji("🐕")).toBe("dog");
    expect(tokenIdForEmoji("🐶")).toBe("dog");
    expect(tokenIdForEmoji("🐰")).toBe("bunny");
    expect(tokenIdForEmoji("🐟")).toBe("fish");
    expect(tokenIdForEmoji("🐞")).toBe("ladybug");
    expect(tokenIdForEmoji("🐜")).toBe("ant");
    expect(tokenIdForEmoji("🐭")).toBe("mouse");
    expect(tokenIdForEmoji("🐝")).toBe("bee");
    expect(tokenIdForEmoji("🦋")).toBe("butterfly");
    expect(tokenIdForEmoji("🦉")).toBe("owl");
    expect(tokenIdForEmoji("🐆")).toBe("leopard");
    expect(tokenIdForEmoji("🦗")).toBe("cricket");
    expect(tokenIdForEmoji("🐌")).toBe("snail");
    expect(tokenIdForEmoji("🦇")).toBe("bat");
    expect(tokenIdForEmoji("🕷️")).toBe("spider");
    expect(tokenIdForEmoji("🐉")).toBe("dragon");
    expect(tokenIdForEmoji("🍄")).toBe("mushroom");
    expect(tokenIdForEmoji("🌸")).toBe("lily");
    expect(tokenIdForEmoji("🌾")).toBe("reed");
    expect(tokenIdForEmoji("🌲")).toBe("pine");
    expect(tokenIdForEmoji("🍂")).toBe("leaf");
    expect(tokenIdForEmoji("🚗")).toBe("car");
    expect(tokenIdForEmoji("✈️")).toBe("plane");
    expect(tokenIdForEmoji("🚂")).toBe("train");
    expect(tokenIdForEmoji("🚲")).toBe("bike");
    expect(tokenIdForEmoji("🚁")).toBe("heli");
    expect(tokenIdForEmoji("🚦")).toBe("lights");
    expect(tokenIdForEmoji("🏰")).toBe("castle");
    expect(tokenIdForEmoji("⛲")).toBe("fountain");
    expect(tokenIdForEmoji("🔥")).toBe("oven");
    expect(tokenIdForEmoji("🎨")).toBe("paint");
    expect(tokenIdForEmoji("🥁")).toBe("drum");
    expect(tokenIdForEmoji("🖌️")).toBe("brush");
    expect(tokenIdForEmoji("🎵")).toBe("note");
    expect(tokenIdForEmoji("🌟")).toBe("sticker");
    expect(tokenIdForEmoji("🛁")).toBe("soap");
    expect(tokenIdForEmoji("❤️")).toBe("heart");
    expect(tokenIdForEmoji("🅰️")).toBe("ay");
    expect(tokenIdForEmoji("🅱️")).toBe("bee-letter");
    expect(tokenIdForEmoji("🔟")).toBe("ten");
    expect(tokenIdForEmoji("🔵")).toBe("dot");
    expect(tokenIdForEmoji("😊")).toBe("smile");
    expect(tokenIdForEmoji("💎")).toBe("gem");
    expect(tokenIdForEmoji("🕳️")).toBe("cave");
    expect(tokenIdForEmoji("🐫")).toBe("camel");
    expect(tokenIdForEmoji("🦛")).toBe("hippo");
    expect(tokenIdForEmoji("🐬")).toBe("dolphin");
    expect(tokenIdForEmoji("🦏")).toBe("rhino");
    expect(tokenIdForEmoji("🦌")).toBe("deer");
    expect(tokenIdForEmoji("🐓")).toBe("rooster");
    expect(tokenIdForEmoji("🍌")).toBe("banana");
    expect(tokenIdForEmoji("🥕")).toBe("carrot");
    expect(tokenIdForEmoji("🌈")).toBe("rainbow");
    expect(tokenIdForEmoji("🍇")).toBe("grapes");
    expect(tokenIdForEmoji("☁️")).toBe("cloud");
    expect(tokenIdForEmoji("🍓")).toBe("berry");
    expect(tokenIdForEmoji("🍕")).toBe("pizza");
    expect(tokenIdForEmoji("🕐")).toBe("clock");
    expect(tokenIdForEmoji("🔺")).toBe("triangle");
    expect(Object.keys(TOKEN_ID_FOR_EMOJI).sort()).toHaveLength(133);
    const phonics = fs.readFileSync(path.join(root, "src/components/ToddlerPhonicsBoard.tsx"), "utf8");
    const counting = fs.readFileSync(path.join(root, "src/components/ToddlerCountingBoard.tsx"), "utf8");
    expect(phonics).toContain("TokenGlyph");
    expect(counting).toContain("TokenGlyph");
    expect(counting).toContain("TokenGlyphRow");
  });
});
;
