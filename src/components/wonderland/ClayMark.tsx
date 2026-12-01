import React, { useId } from "react";

/** Illustrated clay tokens that replace emoji as the visible object. */
export type ClayToken =
  | "apple"
  | "ball"
  | "banana"
  | "bear"
  | "bee"
  | "bird"
  | "block"
  | "book"
  | "boot"
  | "bunny"
  | "bus"
  | "butterfly"
  | "button"
  | "car"
  | "cat"
  | "circle"
  | "coin"
  | "cookie"
  | "cow"
  | "diamond"
  | "dog"
  | "duck"
  | "egg"
  | "eye"
  | "fish"
  | "flower"
  | "fox"
  | "frog"
  | "hat"
  | "heart"
  | "hourglass"
  | "key"
  | "leaf"
  | "lemon"
  | "lion"
  | "moon"
  | "muscle"
  | "pebble"
  | "pig"
  | "rain"
  | "shoe"
  | "snail"
  | "snow"
  | "square"
  | "star"
  | "sun"
  | "target"
  | "triangle"
  | "turtle"
  | "umbrella"
  | "ear"
  | "cloud"
  | "rainbow"
  | "elephant"
  | "monkey"
  | "giraffe";

const EMOJI_TOKEN: Record<string, ClayToken> = {
  "🍎": "apple",
  "⚽": "ball",
  "🏀": "ball",
  "🍌": "banana",
  "🐻": "bear",
  "🐝": "bee",
  "🐦": "bird",
  "📗": "book",
  "📖": "book",
  "✉️": "book",
  "👢": "boot",
  "🐰": "bunny",
  "🚌": "bus",
  "🦋": "butterfly",
  "🔘": "button",
  "🚗": "car",
  "🚕": "car",
  "🐱": "cat",
  "🔵": "circle",
  "🔴": "circle",
  "⚪": "circle",
  "💰": "coin",
  "🍪": "cookie",
  "🐮": "cow",
  "💎": "diamond",
  "🐶": "dog",
  "🦆": "duck",
  "🥚": "egg",
  "👀": "eye",
  "🐠": "fish",
  "🐟": "fish",
  "🌼": "flower",
  "🌸": "flower",
  "🦊": "fox",
  "🐸": "frog",
  "🎩": "hat",
  "💖": "heart",
  "❤️": "heart",
  "💗": "heart",
  "⏳": "hourglass",
  "🔑": "key",
  "🌿": "leaf",
  "🍋": "lemon",
  "🦁": "lion",
  "🌙": "moon",
  "💪": "muscle",
  "📌": "pebble",
  "🐷": "pig",
  "🌧️": "rain",
  "👟": "shoe",
  "🐌": "snail",
  "❄️": "snow",
  "⬛": "square",
  "📦": "square",
  "⭐": "star",
  "🌟": "star",
  "☀️": "sun",
  "🎯": "target",
  "🔺": "triangle",
  "🐢": "turtle",
  "☂️": "umbrella",
  "🔤": "block",
  "🎲": "block",
  "🔟": "pebble",
  "⚖️": "pebble",
  "🔁": "block",
  "➡️": "block",
  "👂": "ear",
  "☁️": "cloud",
  "🌈": "rainbow",
  "⚡": "star",
  "🐛": "snail",
  "🔊": "ear",
  "😴": "moon",
  "🙂": "flower",
  "🐘": "elephant",
  "🐵": "monkey",
  "🦒": "giraffe",
  "🐄": "cow",
  "🐔": "bird",
  "🐥": "bird",
  "🦜": "bird",
  "🐴": "dog",
  "🐑": "bunny",
  "🐧": "bird",
  "🦉": "bird",
  "🦇": "bird",
  "🐫": "cow",
  "🦓": "dog",
  "🦛": "cow",
  "🦏": "elephant",
  "🐐": "cow",
  "🦌": "fox",
  "🐬": "fish",
  "🐳": "fish",
  "🐋": "fish",
  "🐭": "bunny",
  "🐹": "bunny",
  "🐿️": "bunny",
  "🐕": "dog",
  "🎒": "block",
  "🐜": "snail",
  "🥯": "cookie",
  "🔔": "hat",
  "🛥️": "car",
  "⛴️": "car",
  "🚪": "square",
  "🚶": "pebble",
  "🌫️": "cloud",
  "🍬": "cookie",
  "🏡": "square",
  "🏠": "square",
  "✒️": "pebble",
  "📥": "square",
  "🍯": "cookie",
  "🎈": "ball",
  "👑": "star",
  "💡": "sun",
  "🎀": "flower",
  "🥛": "circle",
  "🍊": "apple",
  "🍇": "apple",
  "🍓": "apple",
  "🍉": "apple",
  "🥕": "leaf",
  "🍅": "apple",
  "🌱": "leaf",
  "🍳": "circle",
  "🤫": "moon",
  "➰": "leaf",
  "⬆️": "pebble",
  "🚐": "bus",
  "👷": "hat",
  "👕": "block",
  "🛒": "bus",
  "🛑": "square",
  "🍽️": "circle",
  "⛵": "triangle",
  "💧": "rain",
  "⭕": "circle",
  "🥤": "circle",
  "🍞": "cookie",
  "🖍️": "pebble",
  "🔢": "pebble",
  "📘": "book",
  "🔶": "diamond",
  "💜": "heart",
  "💛": "heart",
  "💚": "heart",
  "🕐": "circle",
  "🍕": "triangle",
  "🌳": "leaf",
  "🍲": "circle",
  "🧸": "bear",
  "🥣": "circle",
  "🏆": "star",
  "🔥": "sun",
  "🐞": "bee",
  "☕": "cookie",
  "🥜": "cookie",
};

function stripEmojiTone(value: string): string {
  return value.replace(/\uFE0F/g, "");
}

function tokenOf(emoji?: string, token?: string): ClayToken | "ear" | string {
  if (token) return token;
  if (!emoji) return "pebble";
  if (EMOJI_TOKEN[emoji]) return EMOJI_TOKEN[emoji];
  const stripped = stripEmojiTone(emoji);
  const mapped = EMOJI_TOKEN[stripped] || EMOJI_TOKEN[`${stripped}\uFE0F`];
  if (mapped) return mapped;
  return "pebble";
}

function ClaySvg({
  size,
  className,
  children,
}: {
  size: number;
  className?: string;
  children: React.ReactNode;
}) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden
      className={className}
      style={{ filter: "drop-shadow(0 2px 0 rgba(15,23,42,0.12))" }}
    >
      <defs>
        <radialGradient id={`hl-${uid}`} cx="32%" cy="26%" r="68%">
          <stop offset="0%" stopColor="#fffdf7" stopOpacity="0.72" />
          <stop offset="42%" stopColor="#fffdf7" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#fffdf7" stopOpacity="0" />
        </radialGradient>
      </defs>
      {children}
      <ellipse cx="22" cy="18" rx="10" ry="6" fill={`url(#hl-${uid})`} />
    </svg>
  );
}

function body(d: string, fill: string) {
  return <path d={d} fill={fill} />;
}

export function ClayMark({
  emoji,
  token,
  letter,
  className,
  size = 40,
  fill,
}: {
  emoji?: string;
  token?: string;
  letter?: string;
  className?: string;
  size?: number;
  fill?: string;
}) {
  const kind = letter ? "letter" : tokenOf(emoji, token);
  const mappedEmoji = Boolean(
    emoji && (EMOJI_TOKEN[emoji] || EMOJI_TOKEN[stripEmojiTone(emoji)] || EMOJI_TOKEN[`${stripEmojiTone(emoji)}\uFE0F`]),
  );

  if (!letter && !token && emoji && !mappedEmoji) {
    return (
      <span className={className} style={{ fontSize: size, lineHeight: 1 }} aria-hidden>
        {emoji}
      </span>
    );
  }

  if (kind === "letter" && letter) {
    return (
      <ClaySvg size={size} className={className}>
        <rect x="8" y="8" width="48" height="48" rx="14" fill="#fda4af" />
        <rect x="12" y="12" width="40" height="40" rx="11" fill="#fb7185" />
        <text
          x="32"
          y="42"
          textAnchor="middle"
          fontFamily="Fredoka, Nunito, sans-serif"
          fontWeight="800"
          fontSize="28"
          fill="#fffdf7"
        >
          {letter}
        </text>
      </ClaySvg>
    );
  }

  return (
    <ClaySvg size={size} className={className}>
      {glyph(kind, fill)}
    </ClaySvg>
  );
}

export function ClayMarks({
  emoji,
  count,
  size = 28,
  className,
}: {
  emoji: string;
  count: number;
  size?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex flex-wrap items-center justify-center gap-0.5 ${className ?? ""}`}>
      {Array.from({ length: count }, (_, index) => (
        <ClayMark key={index} emoji={emoji} size={size} />
      ))}
    </span>
  );
}

function eyes(x1: number, y1: number, x2?: number, y2?: number, r = 3.4) {
  const one = (x: number, y: number) => (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fffdf7" />
      <circle cx={x + r * 0.15} cy={y + r * 0.1} r={r * 0.52} fill="#1c1917" />
      <circle cx={x - r * 0.3} cy={y - r * 0.32} r={r * 0.28} fill="#fff" />
    </g>
  );
  if (x2 == null || y2 == null) return one(x1, y1);
  return (
    <>
      {one(x1, y1)}
      {one(x2, y2)}
    </>
  );
}

function glyph(kind: string, fill?: string): React.ReactNode {
  const paint = (fallback: string) => fill || fallback;
  switch (kind) {
    case "apple":
      return (
        <>
          {body("M32 16c8-10 20-2 18 10 10 4 12 28-6 34-8 4-18 4-26 0C2 52 6 26 18 24 16 14 26 8 32 16z", "#ef4444")}
          <path d="M32 16c4-8 12-8 14-2" stroke="#166534" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      );
    case "banana":
      return body("M12 40c8 14 32 16 40 2 2-4-6 2-16 2-12 0-22-8-24-4z", "#facc15");
    case "lemon":
      return body("M18 20c14-12 32-8 34 12 2 16-12 26-26 24C12 54 6 32 18 20z", "#fde047");
    case "sun":
      return (
        <>
          {body("M32 16l4 8 8-2-2 8 8 4-8 4 2 8-8-2-4 8-4-8-8 2 2-8-8-4 8-4-2-8 8 2z", "#fbbf24")}
          <circle cx="32" cy="32" r="11" fill="#fde68a" />
        </>
      );
    case "moon":
      return body("M40 12c-14 2-24 16-22 30 2 12 14 20 26 18-10 4-24-2-28-16C12 26 24 12 40 12z", "#fde68a");
    case "star":
      return body("M32 8l6 14 16 2-12 10 4 16-14-8-14 8 4-16-12-10 16-2z", paint("#fbbf24"));
    case "cat":
      return (
        <>
          {body("M14 16l10 14H16z", "#fb923c")}
          {body("M50 16l-10 14h8z", "#fb923c")}
          <ellipse cx="32" cy="38" rx="17" ry="15" fill="#fdba74" />
          {eyes(25, 36, 39, 36, 3.6)}
          <ellipse cx="32" cy="44" rx="3.2" ry="2.2" fill="#fb7185" />
          <path d="M32 46v4" stroke="#9a3412" strokeWidth="1.4" />
        </>
      );
    case "dog":
      return (
        <>
          {body("M12 20c0 10 8 14 12 10z", "#b45309")}
          {body("M52 20c0 10-8 14-12 10z", "#b45309")}
          <ellipse cx="32" cy="38" rx="17" ry="15" fill="#d97706" />
          {eyes(25, 36, 39, 36, 3.6)}
          <ellipse cx="32" cy="44" rx="4" ry="2.6" fill="#fed7aa" />
        </>
      );
    case "fox":
      return (
        <>
          {body("M12 14l14 16H16z", "#ea580c")}
          {body("M52 14L38 30h10z", "#ea580c")}
          <ellipse cx="32" cy="40" rx="16" ry="14" fill="#f97316" />
          <ellipse cx="32" cy="46" rx="7" ry="5" fill="#fff7ed" />
          {eyes(25, 36, 39, 36, 3.4)}
        </>
      );
    case "bear":
      return (
        <>
          <circle cx="16" cy="20" r="8" fill="#b45309" />
          <circle cx="48" cy="20" r="8" fill="#b45309" />
          <ellipse cx="32" cy="38" rx="17" ry="16" fill="#d97706" />
          {eyes(25, 36, 39, 36, 3.6)}
          <ellipse cx="32" cy="46" rx="6" ry="4.2" fill="#fed7aa" />
        </>
      );
    case "bunny":
      return (
        <>
          {body("M22 6c-2 16 4 20 8 18 0-8-2-18-8-18z", "#fecdd3")}
          {body("M42 6c2 16-4 20-8 18 0-8 2-18 8-18z", "#fecdd3")}
          <ellipse cx="32" cy="42" rx="15" ry="14" fill="#fda4af" />
          {eyes(26, 40, 38, 40, 3.4)}
          <ellipse cx="32" cy="48" rx="3" ry="2" fill="#fb7185" />
        </>
      );
    case "frog":
      return (
        <>
          <ellipse cx="32" cy="40" rx="18" ry="14" fill="#4ade80" />
          <circle cx="22" cy="26" r="8" fill="#86efac" />
          <circle cx="42" cy="26" r="8" fill="#86efac" />
          {eyes(22, 26, 42, 26, 3.8)}
          <ellipse cx="32" cy="44" rx="5" ry="3" fill="#166534" opacity="0.35" />
        </>
      );
    case "fish":
      return (
        <>
          {body("M12 32c8-14 32-14 38 0-6 14-30 14-38 0z", "#38bdf8")}
          {body("M50 32l12-10v20z", "#0ea5e9")}
          {eyes(24, 30, undefined, undefined, 3.2)}
        </>
      );
    case "bird":
      return (
        <>
          <ellipse cx="30" cy="38" rx="16" ry="13" fill="#38bdf8" />
          {body("M44 34c8-8 16-2 14 8-8 2-12 0-14-8z", "#0ea5e9")}
          {body("M16 36l-8 2 8 2z", "#f59e0b")}
          {eyes(24, 34, undefined, undefined, 3.2)}
        </>
      );
    case "bus":
      return (
        <>
          <rect x="8" y="18" width="48" height="28" rx="8" fill="#facc15" />
          <rect x="14" y="24" width="12" height="10" rx="2" fill="#e0f2fe" />
          <rect x="30" y="24" width="12" height="10" rx="2" fill="#e0f2fe" />
          <circle cx="20" cy="48" r="5" fill="#1c1917" />
          <circle cx="44" cy="48" r="5" fill="#1c1917" />
        </>
      );
    case "car":
      return (
        <>
          {body("M10 36c2-10 12-16 22-16s20 6 22 16v8H10z", "#fb7185")}
          <circle cx="20" cy="46" r="5" fill="#1c1917" />
          <circle cx="44" cy="46" r="5" fill="#1c1917" />
        </>
      );
    case "hat":
      return (
        <>
          {body("M16 40h32c0 6-8 8-16 8s-16-2-16-8z", "#1c1917")}
          {body("M22 20c0-8 20-8 20 0v20H22z", "#111827")}
        </>
      );
    case "egg":
      return body("M32 10c12 0 18 18 18 28 0 12-8 18-18 18S14 50 14 38C14 28 20 10 32 10z", "#fef3c7");
    case "book":
      return (
        <>
          <rect x="12" y="14" width="40" height="38" rx="4" fill="#16a34a" />
          <rect x="16" y="18" width="32" height="30" rx="2" fill="#dcfce7" />
        </>
      );
    case "coin":
      return <circle cx="32" cy="32" r="16" fill="#fbbf24" />;
    case "cookie":
      return (
        <>
          <circle cx="32" cy="32" r="16" fill="#d97706" />
          <circle cx="24" cy="26" r="2.4" fill="#78350f" />
          <circle cx="38" cy="30" r="2.4" fill="#78350f" />
          <circle cx="28" cy="40" r="2.2" fill="#78350f" />
        </>
      );
    case "boot":
      return body("M18 16h16v22h12c4 0 6 8-2 10H16V16z", "#f59e0b");
    case "button":
      return (
        <>
          <circle cx="32" cy="32" r="16" fill="#a78bfa" />
          <circle cx="26" cy="28" r="2" fill="#ede9fe" />
          <circle cx="38" cy="28" r="2" fill="#ede9fe" />
          <circle cx="26" cy="38" r="2" fill="#ede9fe" />
          <circle cx="38" cy="38" r="2" fill="#ede9fe" />
        </>
      );
    case "key":
      return (
        <>
          <circle cx="22" cy="24" r="10" fill="#fbbf24" />
          <rect x="28" y="21" width="26" height="7" rx="3" fill="#f59e0b" />
        </>
      );
    case "heart":
      return body("M32 54C12 40 8 24 20 16c6-4 12-2 12 4 0-6 6-8 12-4 12 8 8 24-12 38z", paint("#fb7185"));
    case "flower":
      return (
        <>
          <circle cx="22" cy="22" r="9" fill="#fda4af" />
          <circle cx="42" cy="22" r="9" fill="#fda4af" />
          <circle cx="22" cy="42" r="9" fill="#fda4af" />
          <circle cx="42" cy="42" r="9" fill="#fda4af" />
          <circle cx="32" cy="32" r="8" fill="#fde047" />
        </>
      );
    case "circle":
      return <circle cx="32" cy="32" r="18" fill={paint("#38bdf8")} />;
    case "square":
      return <rect x="14" y="14" width="36" height="36" rx="6" fill={paint("#34d399")} />;
    case "triangle":
      return body("M32 12l22 40H10z", paint("#a78bfa"));
    case "diamond":
      return body("M32 8l20 24-20 24L12 32z", paint("#c084fc"));
    case "ball":
      return <circle cx="32" cy="32" r="18" fill={paint("#fb7185")} />;
    case "pebble":
      return <ellipse cx="32" cy="36" rx="16" ry="12" fill="#818cf8" />;
    case "block":
      return <rect x="12" y="12" width="40" height="40" rx="10" fill="#fb7185" />;
    case "leaf":
      return body("M12 44c8-28 32-32 40-8-16 4-28 16-40 8z", "#4ade80");
    case "rain":
      return (
        <>
          <ellipse cx="32" cy="24" rx="18" ry="10" fill="#cbd5e1" />
          <path d="M24 36c0 8 4 14 4 14s4-6 4-14" stroke="#38bdf8" strokeWidth="4" fill="none" />
          <path d="M36 36c0 8 4 14 4 14s4-6 4-14" stroke="#38bdf8" strokeWidth="4" fill="none" />
        </>
      );
    case "umbrella":
      return (
        <>
          {body("M8 32c0-14 10-22 24-22s24 8 24 22H8z", "#fb7185")}
          <path d="M32 32v18" stroke="#9f1239" strokeWidth="4" />
        </>
      );
    case "shoe":
      return body("M12 36c0-8 10-12 22-10 8 2 18 2 20 8 2 8-8 12-20 12H16z", "#0f766e");
    case "snail":
      return (
        <>
          <circle cx="38" cy="32" r="14" fill="#d6d3d1" />
          <circle cx="38" cy="32" r="8" fill="#a8a29e" />
          {body("M10 42c8-6 16-4 24-2 0 8-16 10-24 2z", "#86efac")}
        </>
      );
    case "snow":
      return body("M32 8v48M12 18l40 28M12 46l40-28M8 32h48", "#7dd3fc");
    case "eye":
      return (
        <>
          <ellipse cx="32" cy="32" rx="20" ry="12" fill="#fffdf7" />
          <circle cx="32" cy="32" r="7" fill="#1c1917" />
        </>
      );
    case "hourglass":
      return body("M20 10h24l-10 18 10 18H20l10-18z", "#5eead4");
    case "target":
      return (
        <>
          <circle cx="32" cy="32" r="18" fill="#fb7185" />
          <circle cx="32" cy="32" r="11" fill="#fffdf7" />
          <circle cx="32" cy="32" r="5" fill="#fb7185" />
        </>
      );
    case "muscle":
      return body("M10 36c4-16 18-18 24-8 8-10 22-8 22 8 0 12-16 16-30 12-8 2-16-2-16-12z", "#fb7185");
    case "turtle":
      return (
        <>
          <ellipse cx="32" cy="36" rx="18" ry="14" fill="#16a34a" />
          <ellipse cx="50" cy="34" rx="8" ry="7" fill="#4ade80" />
          {eyes(48, 33, undefined, undefined, 2.6)}
          <path d="M22 32h6M32 28v6M38 32h6" stroke="#14532d" strokeWidth="2" />
        </>
      );
    case "bee":
      return (
        <>
          <ellipse cx="32" cy="38" rx="14" ry="11" fill="#facc15" />
          <rect x="24" y="30" width="5" height="16" fill="#1c1917" />
          <ellipse cx="22" cy="22" rx="8" ry="6" fill="#e0f2fe" />
          {eyes(28, 36, 38, 36, 2.8)}
        </>
      );
    case "lion":
      return (
        <>
          <circle cx="32" cy="34" r="20" fill="#d97706" />
          <circle cx="32" cy="34" r="13" fill="#fde68a" />
          {eyes(27, 32, 37, 32, 3.4)}
          <ellipse cx="32" cy="40" rx="4" ry="3" fill="#f59e0b" />
          <path d="M28 44 Q32 47 36 44" stroke="#92400e" strokeWidth="1.6" fill="none" />
        </>
      );
    case "elephant":
      return (
        <>
          <ellipse cx="32" cy="36" rx="18" ry="16" fill="#94a3b8" />
          {body("M36 40c10 8 8 18-2 18-6 0-8-6-6-12z", "#64748b")}
          <ellipse cx="14" cy="22" rx="6" ry="10" fill="#64748b" />
          <ellipse cx="50" cy="22" rx="6" ry="10" fill="#64748b" />
          {eyes(24, 32, 36, 32, 3.4)}
        </>
      );
    case "monkey":
      return (
        <>
          <circle cx="16" cy="38" r="8" fill="#b45309" />
          <circle cx="48" cy="38" r="8" fill="#b45309" />
          <ellipse cx="32" cy="36" rx="16" ry="15" fill="#d97706" />
          <ellipse cx="32" cy="40" rx="11" ry="10" fill="#fed7aa" />
          {eyes(26, 36, 38, 36, 3.4)}
        </>
      );
    case "giraffe":
      return (
        <>
          <rect x="28" y="8" width="8" height="22" rx="4" fill="#f59e0b" />
          <ellipse cx="32" cy="40" rx="16" ry="14" fill="#fbbf24" />
          <circle cx="24" cy="36" r="3.5" fill="#d97706" />
          <circle cx="40" cy="42" r="3" fill="#d97706" />
          {eyes(26, 14, 36, 14, 2.4)}
        </>
      );
    case "pig":
      return (
        <>
          <ellipse cx="14" cy="28" rx="5" ry="7" fill="#fb7185" />
          <ellipse cx="50" cy="28" rx="5" ry="7" fill="#fb7185" />
          <ellipse cx="32" cy="38" rx="17" ry="15" fill="#fda4af" />
          {eyes(25, 34, 39, 34, 3.4)}
          <ellipse cx="32" cy="44" rx="6" ry="4" fill="#fb7185" />
          <circle cx="30" cy="44" r="1.1" fill="#9f1239" />
          <circle cx="34" cy="44" r="1.1" fill="#9f1239" />
        </>
      );
    case "cow":
      return (
        <>
          <ellipse cx="32" cy="38" rx="17" ry="15" fill="#fffdf7" />
          <circle cx="22" cy="28" r="5" fill="#1c1917" />
          <circle cx="42" cy="44" r="5" fill="#1c1917" />
          {eyes(25, 36, 39, 36, 3.4)}
          <ellipse cx="32" cy="46" rx="5" ry="3" fill="#fda4af" />
        </>
      );
    case "duck":
      return (
        <>
          <ellipse cx="30" cy="40" rx="16" ry="13" fill="#facc15" />
          {body("M44 30c10 0 14 8 8 12h-14z", "#fb923c")}
          {eyes(24, 34, undefined, undefined, 3.4)}
        </>
      );
    case "butterfly":
      return (
        <>
          <ellipse cx="20" cy="24" rx="12" ry="14" fill="#c084fc" />
          <ellipse cx="44" cy="24" rx="12" ry="14" fill="#c084fc" />
          <ellipse cx="20" cy="42" rx="10" ry="10" fill="#a78bfa" />
          <ellipse cx="44" cy="42" rx="10" ry="10" fill="#a78bfa" />
          <rect x="30" y="16" width="4" height="32" rx="2" fill="#1c1917" />
        </>
      );
    case "ear":
      return body("M18 20c-6 8-6 24 4 28 8 4 12-6 10-16 8 4 16-2 14-12-2-10-18-12-28 0z", "#fdba74");
    case "cloud":
      return (
        <>
          <ellipse cx="24" cy="36" rx="12" ry="10" fill="#e0f2fe" />
          <ellipse cx="40" cy="32" rx="14" ry="12" fill="#fffdf7" />
          <ellipse cx="48" cy="38" rx="10" ry="8" fill="#bae6fd" />
        </>
      );
    case "rainbow":
      return (
        <>
          <path d="M12 44a20 20 0 0 1 40 0" stroke="#fb7185" strokeWidth="4" fill="none" />
          <path d="M16 44a16 16 0 0 1 32 0" stroke="#fbbf24" strokeWidth="4" fill="none" />
          <path d="M20 44a12 12 0 0 1 24 0" stroke="#38bdf8" strokeWidth="4" fill="none" />
        </>
      );
    default:
      return (
        <>
          <ellipse cx="32" cy="36" rx="18" ry="16" fill="#fda4af" />
          {eyes(25, 34, 39, 34, 3.6)}
          <path d="M26 44 Q32 48 38 44" stroke="#9f1239" strokeWidth="1.8" fill="none" />
        </>
      );
  }
}

export function DestModeChip({
  active,
  label,
  emoji,
  token,
  onClick,
  tone = "rose",
}: {
  active: boolean;
  label: string;
  emoji?: string;
  token?: string;
  onClick: () => void;
  tone?: "rose" | "indigo" | "teal";
}) {
  return (
    <button type="button" onClick={onClick} className={`dest-mode ${active ? "is-on" : "is-idle"} is-${tone}`}>
      {emoji ? (
        <span className="text-lg leading-none" aria-hidden>
          {emoji}
        </span>
      ) : token ? (
        <ClayMark token={token} size={22} />
      ) : null}
      <span>{label}</span>
    </button>
  );
}
