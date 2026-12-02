import React from "react";
import { tokenArtFor } from "../../data/toddler/tokenArt";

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
