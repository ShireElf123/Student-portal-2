/**
 * Illustrated play tokens. Missing ids fall back to emoji in IllustratedToken.
 *
 * Art lock: public/art/tokens/{lion,elephant,monkey,duck}.webp are the approved
 * 3D preschool-toy reference. Do not redesign them. New tokens must match that
 * look and be genuine transparent cutouts (see public/art/tokens/README.md).
 */

export type TokenArtEntry = {
  src: string;
  alt: string;
};

export const TOKEN_ART: Record<string, TokenArtEntry> = {
  lion: { src: "/art/tokens/lion.webp", alt: "Lion" },
  elephant: { src: "/art/tokens/elephant.webp", alt: "Elephant" },
  monkey: { src: "/art/tokens/monkey.webp", alt: "Monkey" },
  duck: { src: "/art/tokens/duck.webp", alt: "Duck" },
  bus: { src: "/art/tokens/bus.webp", alt: "Bus" },
  hat: { src: "/art/tokens/hat.webp", alt: "Hat" },
  loaf: { src: "/art/tokens/loaf.webp", alt: "Loaf" },
  cookie: { src: "/art/tokens/cookie.webp", alt: "Cookie" },
  bowl: { src: "/art/tokens/bowl.webp", alt: "Bowl" },
  backpack: { src: "/art/tokens/backpack.webp", alt: "Backpack" },
  bun: { src: "/art/tokens/bun.webp", alt: "Bun" },
  cup: { src: "/art/tokens/cup.webp", alt: "Cup" },
  egg: { src: "/art/tokens/egg.webp", alt: "Egg" },
  apple: { src: "/art/tokens/apple.webp", alt: "Apple" },
  lemon: { src: "/art/tokens/lemon.webp", alt: "Lemon" },
  coin: { src: "/art/tokens/coin.webp", alt: "Coin" },
  boot: { src: "/art/tokens/boot.webp", alt: "Boot" },
  peg: { src: "/art/tokens/peg.webp", alt: "Peg" },
  book: { src: "/art/tokens/book.webp", alt: "Book" },
  star: { src: "/art/tokens/star.webp", alt: "Star" },
  button: { src: "/art/tokens/button.webp", alt: "Button" },
  sun: { src: "/art/tokens/sun.webp", alt: "Sun" },
  moon: { src: "/art/tokens/moon.webp", alt: "Moon" },
  crayon: { src: "/art/tokens/crayon.webp", alt: "Crayon" },
  box: { src: "/art/tokens/box.webp", alt: "Box" },
  shirt: { src: "/art/tokens/shirt.webp", alt: "Shirt" },
  door: { src: "/art/tokens/door.webp", alt: "Door" },
  jam: { src: "/art/tokens/jam.webp", alt: "Jam" },
  sock: { src: "/art/tokens/sock.webp", alt: "Sock" },
  pan: { src: "/art/tokens/pan.webp", alt: "Pan" },
  taxi: { src: "/art/tokens/taxi.webp", alt: "Taxi" },
  pot: { src: "/art/tokens/pot.webp", alt: "Pot" },
  plate: { src: "/art/tokens/plate.webp", alt: "Plate" },
  ferry: { src: "/art/tokens/ferry.webp", alt: "Ferry" },
  key: { src: "/art/tokens/key.webp", alt: "Key" },
  orange: { src: "/art/tokens/orange.webp", alt: "Orange" },
  umbrella: { src: "/art/tokens/umbrella.webp", alt: "Umbrella" },
  van: { src: "/art/tokens/van.webp", alt: "Van" },
  milk: { src: "/art/tokens/milk.webp", alt: "Milk" },
  bell: { src: "/art/tokens/bell.webp", alt: "Bell" },
  lamp: { src: "/art/tokens/lamp.webp", alt: "Lamp" },
  bag: { src: "/art/tokens/bag.webp", alt: "Bag" },
  letter: { src: "/art/tokens/letter.webp", alt: "Letter" },
  ball: { src: "/art/tokens/ball.webp", alt: "Ball" },
  boat: { src: "/art/tokens/boat.webp", alt: "Boat" },
  ink: { src: "/art/tokens/ink.webp", alt: "Ink" },
  seed: { src: "/art/tokens/seed.webp", alt: "Seed" },
  drop: { src: "/art/tokens/drop.webp", alt: "Drop" },
  tomato: { src: "/art/tokens/tomato.webp", alt: "Tomato" },
  can: { src: "/art/tokens/can.webp", alt: "Can" },
  map: { src: "/art/tokens/map.webp", alt: "Map" },
  pen: { src: "/art/tokens/pen.webp", alt: "Pen" },
  bed: { src: "/art/tokens/bed.webp", alt: "Bed" },
  crown: { src: "/art/tokens/crown.webp", alt: "Crown" },
};

/** Phonics/Counting boards key objects by emoji; map those glyphs to token ids. */
export const TOKEN_ID_FOR_EMOJI: Record<string, string> = {
  "🚌": "bus",
  "🎩": "hat",
  "🍞": "loaf",
  "🍪": "cookie",
  "🥣": "bowl",
  "🎒": "backpack",
  "🥯": "bun",
  "🥤": "cup",
  "🥚": "egg",
  "🍎": "apple",
  "🍋": "lemon",
  "💰": "coin",
  "👢": "boot",
  "📌": "peg",
  "📗": "book",
  "⭐": "star",
  "🔘": "button",
  "☀️": "sun",
  "🌙": "moon",
  "🖍️": "crayon",
  "📦": "box",
  "👕": "shirt",
  "🚪": "door",
  "🍯": "jam",
  "👟": "sock",
  "🍳": "pan",
  "🚕": "taxi",
  "🍲": "pot",
  "🍽️": "plate",
  "⛴️": "ferry",
  "🔑": "key",
  "🍊": "orange",
  "☂️": "umbrella",
  "🚐": "van",
  "🥛": "milk",
  "🔔": "bell",
  "💡": "lamp",
  "👜": "bag",
  "✉️": "letter",
  "🏀": "ball",
  "🛥️": "boat",
  "✒️": "ink",
  "🌱": "seed",
  "💧": "drop",
  "🍅": "tomato",
  "🥫": "can",
  "🗺️": "map",
  "🖊️": "pen",
  "🛏️": "bed",
  "👑": "crown",
};

export function tokenArtFor(id: string): TokenArtEntry | undefined {
  return TOKEN_ART[id];
}

export function tokenIdForEmoji(emoji: string): string | undefined {
  return TOKEN_ID_FOR_EMOJI[emoji];
}
