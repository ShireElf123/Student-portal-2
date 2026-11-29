import React, { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BuddyCompanionConfig, BuddyColor } from "../types";
import { CHARACTER_ART } from "../data/toddler/toddlerArt";

interface BuddyCompanionBadgeProps {
  buddy?: BuddyCompanionConfig;
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
  className?: string;
  onClick?: () => void;
}

const COLOR_MAP: Record<BuddyColor, { body: string; dark: string; light: string; glow: string; mid: string }> = {
  pink: { body: "#ec4899", dark: "#9d174d", light: "#fbcfe8", mid: "#f472b6", glow: "rgba(236,72,153,0.32)" },
  blue: { body: "#0ea5e9", dark: "#075985", light: "#bae6fd", mid: "#38bdf8", glow: "rgba(14,165,233,0.32)" },
  lime: { body: "#65a30d", dark: "#3f6212", light: "#d9f99d", mid: "#84cc16", glow: "rgba(132,204,22,0.32)" },
  amber: { body: "#d97706", dark: "#92400e", light: "#fde68a", mid: "#fbbf24", glow: "rgba(245,158,11,0.32)" },
  purple: { body: "#7c3aed", dark: "#4c1d95", light: "#ddd6fe", mid: "#a78bfa", glow: "rgba(109,40,217,0.38)" },
  coral: { body: "#ea580c", dark: "#9a3412", light: "#fed7aa", mid: "#fb923c", glow: "rgba(249,115,22,0.32)" },
};

function isSculptedPip(buddy: BuddyCompanionConfig) {
  return buddy.archetype === "monster" && buddy.color === "purple" && buddy.eyeStyle === "cyclops";
}

export function BuddyCompanionBadge({
  buddy,
  size = "md",
  animated = true,
  className = "",
  onClick,
}: BuddyCompanionBadgeProps) {
  const current = buddy || {
    id: "default",
    name: "Pip",
    archetype: "monster",
    color: "purple",
    eyeStyle: "cyclops",
    hat: "none",
    accessory: "none",
    catchphrase: "Ready for adventure!",
  };

  const colors = COLOR_MAP[current.color] || COLOR_MAP.purple;
  const reduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const bob = animated && !reduceMotion;

  const sizePx = {
    sm: 40,
    md: 64,
    lg: 120,
    xl: 200,
  }[size];

  const frame = (
    <motion.div
      data-testid="wonder-pip"
      data-pip-size={size}
      whileHover={onClick && !reduceMotion ? { scale: 1.08 } : undefined}
      whileTap={onClick ? { scale: 0.95 } : undefined}
      onClick={onClick}
      className={`relative select-none flex items-center justify-center ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
      style={{ width: sizePx, height: sizePx }}
      animate={bob ? { y: [0, -3, 0] } : undefined}
      transition={bob ? { repeat: Infinity, duration: 3.4, ease: "easeInOut" } : undefined}
    >
      {isSculptedPip(current) ? (
        <>
          <img
            src={CHARACTER_ART.pip}
            alt=""
            width={sizePx}
            height={sizePx}
            decoding="async"
            className="w-full h-full object-contain pointer-events-none"
          />
          {(current.hat && current.hat !== "none") || (current.accessory && current.accessory !== "none") ? (
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" aria-hidden>
              {current.hat === "explorer" && (
                <g>
                  <ellipse cx="50" cy="18" rx="28" ry="6" fill="#3f6212" />
                  <path d="M34 17 Q37 4 50 3 Q63 4 66 17 Z" fill="#65a30d" />
                  <rect x="36" y="13" width="28" height="3.5" rx="1" fill="#92400e" />
                </g>
              )}
              {current.hat === "party" && <path d="M38 20 L50 2 L62 20 Z" fill="#f43f5e" />}
              {current.hat === "crown" && (
                <path d="M32 18 L36 6 L44 14 L50 4 L56 14 L64 6 L68 18 Z" fill="#facc15" />
              )}
              {current.hat === "wizard" && (
                <g>
                  <ellipse cx="50" cy="20" rx="24" ry="5" fill="#4338ca" />
                  <path d="M36 20 Q46 2 62 4 Q52 14 64 20 Z" fill="#6366f1" />
                </g>
              )}
              {current.hat === "astronaut" && (
                <circle cx="50" cy="48" r="36" fill="none" stroke="#e2e8f0" strokeWidth="4" opacity="0.7" />
              )}
              {current.hat === "baker" && (
                <g>
                  <ellipse cx="50" cy="18" rx="20" ry="7" fill="#fff7ed" />
                  <ellipse cx="50" cy="10" rx="12" ry="8" fill="#fff" />
                </g>
              )}
              {current.hat === "rain" && (
                <g>
                  <path d="M30 20 L50 4 L70 20 Z" fill="#1d4ed8" />
                  <ellipse cx="50" cy="20" rx="22" ry="4" fill="#2563eb" />
                </g>
              )}
              {current.hat === "sailor" && (
                <g>
                  <rect x="32" y="10" width="36" height="10" rx="2" fill="#1e3a8a" />
                  <rect x="26" y="18" width="48" height="4" fill="#e2e8f0" />
                </g>
              )}
              {current.accessory === "bowtie" && (
                <g>
                  <polygon points="42,78 50,81 42,84" fill="#ef4444" />
                  <polygon points="58,78 50,81 58,84" fill="#ef4444" />
                  <circle cx="50" cy="81" r="2.2" fill="#fbbf24" />
                </g>
              )}
              {current.accessory === "medal" && (
                <g>
                  <circle cx="50" cy="86" r="4.5" fill="#f59e0b" />
                </g>
              )}
              {current.accessory === "balloon" && (
                <ellipse cx="78" cy="22" rx="8" ry="11" fill="#ec4899" />
              )}
              {current.accessory === "letter" && (
                <rect x="68" y="62" width="18" height="12" rx="1" fill="#fef3c7" />
              )}
              {current.accessory === "lantern" && (
                <rect x="72" y="58" width="12" height="16" rx="2" fill="#f59e0b" />
              )}
            </svg>
          ) : null}
        </>
      ) : (
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full overflow-visible"
        aria-hidden
      >
        <defs>
          <radialGradient id={`clay-${uid}`} cx="32%" cy="26%" r="78%">
            <stop offset="0%" stopColor={colors.light} />
            <stop offset="42%" stopColor={colors.mid} />
            <stop offset="100%" stopColor={colors.body} />
          </radialGradient>
          <radialGradient id={`spec-${uid}`} cx="30%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#fffdf7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fffdf7" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="94" rx="22" ry="5" fill="rgba(15,23,42,0.18)" />

        {/* ACCESSORY: CAPE (BEHIND) */}
        {current.accessory === "cape" && (
          <path
            d="M 30 55 C 20 85, 20 95, 28 98 C 45 92, 55 92, 72 98 C 80 95, 80 85, 70 55 Z"
            fill="#e11d48"
            stroke="#9f1239"
            strokeWidth="2"
          />
        )}

        {/* BODY SHAPES PER ARCHETYPE */}
        {current.archetype === "monster" && (
          <g>
            <ellipse cx="22" cy="28" rx="7" ry="10" fill={colors.dark} transform="rotate(-18 22 28)" />
            <ellipse cx="78" cy="28" rx="7" ry="10" fill={colors.dark} transform="rotate(18 78 28)" />
            <path d="M44 14 q6-10 12 0 q-2 8-6 8 q-4 0-6-8z" fill={colors.mid} />
            <ellipse cx="50" cy="58" rx="36" ry="34" fill={`url(#clay-${uid})`} />
            <ellipse cx="38" cy="46" rx="14" ry="11" fill={`url(#spec-${uid})`} />
            <ellipse cx="28" cy="78" rx="9" ry="7" fill={colors.dark} opacity="0.55" />
            <ellipse cx="72" cy="78" rx="9" ry="7" fill={colors.dark} opacity="0.55" />
            <ellipse cx="36" cy="90" rx="10" ry="6" fill={colors.dark} />
            <ellipse cx="64" cy="90" rx="10" ry="6" fill={colors.dark} />
          </g>
        )}

        {current.archetype === "alien" && (
          <g>
            {/* Antenna with glowing orb */}
            <path d="M 50 28 L 50 12" stroke={colors.dark} strokeWidth="3" strokeLinecap="round" />
            <circle cx="50" cy="10" r="5" fill="#38bdf8" stroke="white" strokeWidth="1.5" />
            {/* Tear-drop Alien Head */}
            <ellipse cx="50" cy="55" rx="35" ry="32" fill={`url(#clay-${uid})`} />
            <path d="M 30 75 Q 50 88 70 75 Q 50 92 30 75" fill={colors.dark} opacity="0.4" />
            {/* Floating saucer rim or little feet */}
            <ellipse cx="50" cy="85" rx="26" ry="6" fill="#0284c7" opacity="0.8" />
          </g>
        )}

        {current.archetype === "robot" && (
          <g>
            {/* Antenna & Ear bolts */}
            <rect x="47" y="14" width="6" height="12" fill="#64748b" />
            <circle cx="50" cy="12" r="4" fill="#ef4444" />
            <rect x="12" y="44" width="6" height="12" rx="2" fill="#94a3b8" />
            <rect x="82" y="44" width="6" height="12" rx="2" fill="#94a3b8" />
            {/* Squircle Robotic Head */}
            <rect x="18" y="26" width="64" height="58" rx="16" fill={`url(#clay-${uid})`} stroke={colors.dark} strokeWidth="2" />
            {/* Screen border */}
            <rect x="25" y="34" width="50" height="42" rx="10" fill="#0f172a" />
          </g>
        )}

        {current.archetype === "forest-bunny" && (
          <g>
            {/* Long Floppy Bunny Ears */}
            <ellipse cx="32" cy="22" rx="8" ry="18" fill={`url(#clay-${uid})`} transform="rotate(-12 32 22)" />
            <ellipse cx="32" cy="23" rx="4" ry="12" fill="#fbcfe8" transform="rotate(-12 32 23)" />
            <ellipse cx="68" cy="22" rx="8" ry="18" fill={`url(#clay-${uid})`} transform="rotate(12 68 22)" />
            <ellipse cx="68" cy="23" rx="4" ry="12" fill="#fbcfe8" transform="rotate(12 68 23)" />
            {/* Round Chubby Bunny Face */}
            <ellipse cx="50" cy="60" rx="35" ry="30" fill={`url(#clay-${uid})`} />
            {/* Rosy Cheeks */}
            <circle cx="28" cy="68" r="6" fill="#f43f5e" opacity="0.4" />
            <circle cx="72" cy="68" r="6" fill="#f43f5e" opacity="0.4" />
            {/* Whiskers */}
            <line x1="22" y1="67" x2="8" y2="65" stroke={colors.dark} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="22" y1="71" x2="8" y2="73" stroke={colors.dark} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="78" y1="67" x2="92" y2="65" stroke={colors.dark} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="78" y1="71" x2="92" y2="73" stroke={colors.dark} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {/* EYES STYLES */}
        {current.eyeStyle === "cyclops" && (
          <g className={bob ? "wonder-buddy-eye" : undefined}>
            <ellipse cx="50" cy="52" rx="22" ry="20" fill="#fde68a" />
            <ellipse cx="50" cy="52" rx="19" ry="17" fill="#fffdf7" />
            <circle cx="51" cy="53" r="12" fill="#22d3ee" />
            <circle cx="51" cy="53" r="8" fill="#0e7490" />
            <circle cx="51" cy="53" r="4.2" fill="#0f172a" />
            <circle cx="55" cy="48" r="3.2" fill="#fffdf7" />
            <circle cx="47" cy="50" r="1.4" fill="#fffdf7" opacity="0.8" />
          </g>
        )}

        {current.eyeStyle === "happy" && (
          <g>
            <circle cx="38" cy="52" r="8" fill="white" stroke="#1e293b" strokeWidth="2" />
            <circle cx="39" cy="52" r="4.5" fill="#1e293b" />
            <circle cx="41" cy="50" r="2" fill="white" />

            <circle cx="62" cy="52" r="8" fill="white" stroke="#1e293b" strokeWidth="2" />
            <circle cx="63" cy="52" r="4.5" fill="#1e293b" />
            <circle cx="65" cy="50" r="2" fill="white" />
          </g>
        )}

        {current.eyeStyle === "starry" && (
          <g>
            <circle cx="38" cy="52" r="9" fill="white" stroke="#1e293b" strokeWidth="2" />
            <text x="38" y="56" textAnchor="middle" fontSize="10" fill="#f59e0b">⭐</text>
            <circle cx="62" cy="52" r="9" fill="white" stroke="#1e293b" strokeWidth="2" />
            <text x="62" y="56" textAnchor="middle" fontSize="10" fill="#f59e0b">⭐</text>
          </g>
        )}

        {current.eyeStyle === "wink" && (
          <g>
            {/* Open Starry Eye */}
            <circle cx="38" cy="52" r="8.5" fill="white" stroke="#1e293b" strokeWidth="2" />
            <circle cx="39" cy="52" r="5" fill="#0284c7" />
            <circle cx="41" cy="50" r="2" fill="white" />
            {/* Playful Wink Arch */}
            <path d="M 55 53 Q 63 46 71 53" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        )}

        {current.eyeStyle === "goggles" && (
          <g>
            {/* Golden Steampunk / Explorer Goggles */}
            <rect x="25" y="44" width="22" height="18" rx="8" fill="#38bdf8" opacity="0.8" stroke="#ca8a04" strokeWidth="3" />
            <rect x="53" y="44" width="22" height="18" rx="8" fill="#38bdf8" opacity="0.8" stroke="#ca8a04" strokeWidth="3" />
            <line x1="47" y1="53" x2="53" y2="53" stroke="#ca8a04" strokeWidth="3" />
            <line x1="14" y1="53" x2="25" y2="53" stroke="#854d0e" strokeWidth="2.5" />
            <line x1="75" y1="53" x2="86" y2="53" stroke="#854d0e" strokeWidth="2.5" />
          </g>
        )}

        {/* SMILE / MOUTH */}
        <path
          d="M 43 68 Q 50 75 57 68"
          stroke="#1e293b"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* HATS & HEADWEAR */}
        {current.hat === "explorer" && (
          <g>
            <ellipse cx="50" cy="28" rx="32" ry="7" fill="#3f6212" />
            <ellipse cx="50" cy="26.5" rx="30" ry="6" fill="#4d7c0f" />
            <path d="M33 26 Q36 9 50 8 Q64 9 67 26 Z" fill="#65a30d" />
            <path d="M38 14 Q50 10 62 14 Q58 22 50 23 Q42 22 38 14 Z" fill="#a3e635" opacity="0.45" />
            <rect x="34" y="21" width="32" height="4" rx="1.5" fill="#92400e" />
            <circle cx="50" cy="23" r="2.4" fill="#facc15" />
          </g>
        )}

        {current.hat === "party" && (
          <g>
            <path d="M 38 27 L 50 3 L 62 27 Z" fill="#f43f5e" stroke="#881337" strokeWidth="1.5" />
            <circle cx="50" cy="3" r="4" fill="#facc15" />
            <line x1="42" y1="20" x2="58" y2="20" stroke="#facc15" strokeWidth="2" />
            <line x1="44" y1="12" x2="56" y2="12" stroke="#38bdf8" strokeWidth="2" />
          </g>
        )}

        {current.hat === "wizard" && (
          <g>
            <ellipse cx="50" cy="28" rx="28" ry="6" fill="#4338ca" stroke="#312e81" strokeWidth="1.5" />
            <path d="M 34 27 Q 45 6 62 4 Q 52 14 66 27 Z" fill="#6366f1" stroke="#312e81" strokeWidth="1.5" />
            <text x="46" y="20" fontSize="8" fill="#fde047">✨</text>
          </g>
        )}

        {current.hat === "astronaut" && (
          <g>
            <circle cx="50" cy="50" r="38" fill="none" stroke="#e2e8f0" strokeWidth="4" opacity="0.6" />
            <ellipse cx="38" cy="30" rx="6" ry="2" fill="white" opacity="0.8" transform="rotate(-25 38 30)" />
          </g>
        )}

        {current.hat === "crown" && (
          <g>
            <path d="M 32 25 L 36 12 L 44 20 L 50 8 L 56 20 L 64 12 L 68 25 Z" fill="#facc15" stroke="#a16207" strokeWidth="1.5" />
            <circle cx="36" cy="12" r="2" fill="#ef4444" />
            <circle cx="50" cy="8" r="2.5" fill="#3b82f6" />
            <circle cx="64" cy="12" r="2" fill="#10b981" />
          </g>
        )}

        {current.hat === "baker" && (
          <g>
            <ellipse cx="50" cy="26" rx="22" ry="8" fill="#fff7ed" stroke="#a8a29e" strokeWidth="1.5" />
            <ellipse cx="50" cy="16" rx="14" ry="10" fill="#fff" stroke="#d6d3d1" strokeWidth="1.5" />
          </g>
        )}

        {current.hat === "rain" && (
          <g>
            <path d="M 28 28 L 50 8 L 72 28 Z" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="1.5" />
            <ellipse cx="50" cy="28" rx="26" ry="5" fill="#2563eb" />
          </g>
        )}

        {current.hat === "sailor" && (
          <g>
            <rect x="30" y="16" width="40" height="12" rx="2" fill="#1e3a8a" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="24" y="26" width="52" height="5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1" />
            <rect x="46" y="16" width="8" height="12" fill="#f8fafc" />
          </g>
        )}

        {/* ACCESSORY: FRONT */}
        {current.accessory === "bowtie" && (
          <g>
            <polygon points="42,80 50,83 42,86" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
            <polygon points="58,80 50,83 58,86" fill="#ef4444" stroke="#991b1b" strokeWidth="1" />
            <circle cx="50" cy="83" r="2.5" fill="#fbbf24" />
          </g>
        )}

        {current.accessory === "medal" && (
          <g>
            <path d="M 44 80 L 48 87 L 50 85" stroke="#3b82f6" strokeWidth="2" fill="none" />
            <path d="M 56 80 L 52 87 L 50 85" stroke="#ef4444" strokeWidth="2" fill="none" />
            <circle cx="50" cy="88" r="4.5" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
            <text x="50" y="90" fontSize="5" textAnchor="middle" fill="#78350f">★</text>
          </g>
        )}

        {current.accessory === "balloon" && (
          <g>
            <path d="M 78 70 Q 82 50 78 35" stroke="#94a3b8" strokeWidth="1" fill="none" strokeDasharray="2,2" />
            <ellipse cx="78" cy="28" rx="8" ry="11" fill="#ec4899" />
            <polygon points="77,39 79,39 78,41" fill="#be185d" />
          </g>
        )}

        {current.accessory === "letter" && (
          <g>
            <rect x="68" y="62" width="18" height="12" rx="1" fill="#fef3c7" stroke="#b45309" strokeWidth="1.2" />
            <path d="M 68 62 L 77 68 L 86 62" fill="none" stroke="#b45309" strokeWidth="1.2" />
          </g>
        )}

        {current.accessory === "lantern" && (
          <g>
            <rect x="72" y="58" width="12" height="16" rx="2" fill="#f59e0b" stroke="#92400e" strokeWidth="1.2" />
            <rect x="75" y="54" width="6" height="4" fill="#78350f" />
            <circle cx="78" cy="66" r="3" fill="#fde68a" />
          </g>
        )}
      </svg>
      )}
    </motion.div>
  );
  return frame;
}
