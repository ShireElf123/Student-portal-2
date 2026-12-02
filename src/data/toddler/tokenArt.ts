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
};

export function tokenArtFor(id: string): TokenArtEntry | undefined {
  return TOKEN_ART[id];
}

export function tokenIdForEmoji(emoji: string): string | undefined {
  return TOKEN_ID_FOR_EMOJI[emoji];
}
