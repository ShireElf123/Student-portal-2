/** Illustrated play tokens. Missing ids fall back to emoji in IllustratedToken. */

export type TokenArtEntry = {
  src: string;
  alt: string;
};

export const TOKEN_ART: Record<string, TokenArtEntry> = {
  lion: { src: "/art/tokens/lion.webp", alt: "Lion" },
  elephant: { src: "/art/tokens/elephant.webp", alt: "Elephant" },
  monkey: { src: "/art/tokens/monkey.webp", alt: "Monkey" },
  duck: { src: "/art/tokens/duck.webp", alt: "Duck" },
};

export function tokenArtFor(id: string): TokenArtEntry | undefined {
  return TOKEN_ART[id];
}
