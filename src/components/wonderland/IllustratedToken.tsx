import React from "react";
import { tokenArtFor, tokenIdForEmoji } from "../../data/toddler/tokenArt";

export function IllustratedToken({
  id,
  alt,
  emoji,
  size = 80,
  className = "",
}: {
  id: string;
  alt?: string;
  emoji?: string;
  size?: number;
  className?: string;
}) {
  const token = tokenArtFor(id);
  if (!token) {
    if (!emoji) return null;
    return (
      <span className={`filter drop-shadow-md ${className}`.trim()} style={{ fontSize: Math.round(size * 0.72), lineHeight: 1 }} aria-hidden>
        {emoji}
      </span>
    );
  }

  return (
    <img
      src={token.src}
      alt={alt ?? token.alt}
      width={size}
      height={size}
      draggable={false}
      data-testid={`illustrated-token-${id}`}
      className={`object-contain object-center select-none ${className}`.trim()}
      style={{ width: size, height: size, maxWidth: "100%" }}
    />
  );
}

/** Phonics/Counting still store emoji; illustrated tokens win when registered. */
export function TokenGlyph({
  emoji,
  size = 40,
  className = "",
}: {
  emoji: string;
  size?: number;
  className?: string;
}) {
  const id = tokenIdForEmoji(emoji);
  if (id && tokenArtFor(id)) {
    return <IllustratedToken id={id} size={size} className={className} />;
  }
  return (
    <span className={className} aria-hidden>
      {emoji}
    </span>
  );
}

/** Prefer a registered token id (circle/square/triangle) over the emoji glyph. */
export function PlayToken({
  id,
  emoji,
  alt,
  size = 40,
  className = "",
}: {
  id?: string;
  emoji?: string;
  alt?: string;
  size?: number;
  className?: string;
}) {
  if (id && tokenArtFor(id)) {
    return <IllustratedToken id={id} alt={alt} size={size} className={className} />;
  }
  if (emoji) {
    return <TokenGlyph emoji={emoji} size={size} className={className} />;
  }
  return null;
}

export function TokenGlyphRow({
  emoji,
  count,
  size = 28,
  className = "",
}: {
  emoji: string;
  count: number;
  size?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex flex-wrap items-center justify-center gap-0.5 ${className}`.trim()}>
      {Array.from({ length: count }, (_, index) => (
        <TokenGlyph key={index} emoji={emoji} size={size} />
      ))}
    </span>
  );
}
