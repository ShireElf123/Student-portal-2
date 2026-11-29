import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, RotateCcw, Volume2, Star } from "lucide-react";
import { soundEffects } from "../utils/soundEffects";
import { speakText } from "../utils/speechUtils";
import { triggerCelebrationConfetti } from "../utils/gamification";
import { recordLearningEvent, getActiveLearnerId } from "../utils/learnerBrain";
import { payDailyMissionIfMatches } from "../data/toddler/toddlerDailyAdventure";
import type { MixFlavor } from "../data/toddler/toddlerWorldPlayThemes";

interface ColorDrop {
  id: "red" | "yellow" | "blue" | "white";
  name: string;
  emoji: string;
  colorClass: string;
  glowColor: string;
}

const PRIMARY_COLORS: ColorDrop[] = [
  { id: "red", name: "Ruby Red", emoji: "🔴", colorClass: "from-red-500 to-rose-600", glowColor: "shadow-red-500/50" },
  { id: "yellow", name: "Sunny Yellow", emoji: "💛", colorClass: "from-yellow-400 to-amber-400", glowColor: "shadow-yellow-500/50" },
  { id: "blue", name: "Ocean Blue", emoji: "🔵", colorClass: "from-blue-500 to-indigo-600", glowColor: "shadow-blue-500/50" },
  { id: "white", name: "Cloud White", emoji: "⚪", colorClass: "from-white to-slate-200", glowColor: "shadow-white/50" },
];

interface MixResult {
  title: string;
  colorName: string;
  bgGradient: string;
  emoji: string;
  phrase: string;
}

const RECIPES: Record<string, MixResult> = {
  "red+yellow": { title: "Magical Orange!", colorName: "Orange", bgGradient: "from-amber-400 to-orange-500", emoji: "🍊", phrase: "Red plus Yellow creates sparkling sweet Orange!" },
  "yellow+red": { title: "Magical Orange!", colorName: "Orange", bgGradient: "from-amber-400 to-orange-500", emoji: "🍊", phrase: "Yellow plus Red creates sparkling sweet Orange!" },
  "blue+yellow": { title: "Emerald Green!", colorName: "Green", bgGradient: "from-emerald-400 to-teal-500", emoji: "🌱", phrase: "Blue plus Yellow magically mixes into fresh Green!" },
  "yellow+blue": { title: "Emerald Green!", colorName: "Green", bgGradient: "from-emerald-400 to-teal-500", emoji: "🌱", phrase: "Yellow plus Blue magically mixes into fresh Green!" },
  "red+blue": { title: "Royal Purple!", colorName: "Purple", bgGradient: "from-purple-500 to-indigo-600", emoji: "🍇", phrase: "Red plus Blue creates deep royal Purple!" },
  "blue+red": { title: "Royal Purple!", colorName: "Purple", bgGradient: "from-purple-500 to-indigo-600", emoji: "🍇", phrase: "Blue plus Red creates deep royal Purple!" },
  "red+white": { title: "Soft Pink!", colorName: "Pink", bgGradient: "from-pink-300 to-rose-400", emoji: "🌸", phrase: "Red plus White makes a soft morning Pink!" },
  "white+red": { title: "Soft Pink!", colorName: "Pink", bgGradient: "from-pink-300 to-rose-400", emoji: "🌸", phrase: "White plus Red makes a soft morning Pink!" },
  "yellow+white": { title: "Warm Cream!", colorName: "Cream", bgGradient: "from-amber-100 to-yellow-200", emoji: "🍦", phrase: "Yellow plus White stirs into Warm Cream!" },
  "white+yellow": { title: "Warm Cream!", colorName: "Cream", bgGradient: "from-amber-100 to-yellow-200", emoji: "🍦", phrase: "White plus Yellow stirs into Warm Cream!" },
  "blue+white": { title: "Sky Blue!", colorName: "Sky", bgGradient: "from-sky-200 to-blue-400", emoji: "🌤️", phrase: "Blue plus White opens into Sky Blue!" },
  "white+blue": { title: "Sky Blue!", colorName: "Sky", bgGradient: "from-sky-200 to-blue-400", emoji: "🌤️", phrase: "White plus Blue opens into Sky Blue!" },
};

const PAINT_COLORS = ["#ef4444", "#f59e0b", "#facc15", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899", "#78350f", "#111827"];

function PaintCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState(PAINT_COLORS[0]);
  const [brushSize, setBrushSize] = useState(22);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const previous = document.createElement("canvas");
      previous.width = canvas.width;
      previous.height = canvas.height;
      previous.getContext("2d")?.drawImage(canvas, 0, 0);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#fffdf7";
      ctx.fillRect(0, 0, rect.width, rect.height);
      if (previous.width && previous.height) {
        ctx.drawImage(previous, 0, 0, previous.width, previous.height, 0, 0, rect.width, rect.height);
      }
    };
    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const pointFromEvent = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const startPaint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    lastPoint.current = pointFromEvent(event);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx && lastPoint.current) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(lastPoint.current.x, lastPoint.current.y, brushSize / 2, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  const paint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!lastPoint.current) return;
    const next = pointFromEvent(event);
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
    ctx.lineTo(next.x, next.y);
    ctx.stroke();
    lastPoint.current = next;
  };
  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = "#fffdf7";
    ctx.fillRect(0, 0, rect.width, rect.height);
  };

  return (
    <section className="mt-5 rounded-[1.75rem] border-2 border-pink-300 bg-white p-3 sm:p-4 text-left" aria-label="Paint studio">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h4 className="text-xl font-black text-slate-900">Little Paint Studio</h4>
          <p className="text-sm text-slate-600">Pick a colour. Draw on the big paper.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={clearCanvas} className="rounded-xl bg-slate-100 px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-200">Clear</button>
          <button
            type="button"
            onClick={() => {
              const canvas = canvasRef.current;
              if (!canvas) return;
              const link = document.createElement("a");
              link.download = "my-color-studio-picture.png";
              link.href = canvas.toDataURL("image/png");
              link.click();
            }}
            className="rounded-xl bg-pink-500 px-3 py-2.5 text-sm font-bold text-white hover:bg-pink-400"
          >
            Save
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 mb-3" role="group" aria-label="Paint colors">
        {PAINT_COLORS.map((paintColor, index) => (
          <button
            key={paintColor}
            type="button"
            aria-label={`Paint color ${index + 1}`}
            aria-pressed={color === paintColor}
            onClick={() => setColor(paintColor)}
            className={`h-11 w-11 sm:h-12 sm:w-12 rounded-full border-2 ${color === paintColor ? "border-white ring-2 ring-white/50 scale-110" : "border-white/40"}`}
            style={{ backgroundColor: paintColor }}
          />
        ))}
        <label className="flex items-center gap-2 text-sm font-bold text-slate-800 min-w-[9rem]">
          Brush
          <input
            aria-label="Brush size"
            type="range"
            min="8"
            max="48"
            value={brushSize}
            onChange={(event) => setBrushSize(Number(event.target.value))}
            className="w-28"
          />
        </label>
      </div>
      <canvas
        ref={canvasRef}
        className="block w-full touch-none rounded-[1.5rem] border-[6px] border-amber-100/90 bg-[#fffdf7] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] min-h-[18rem] h-[min(62vh,34rem)]"
        onPointerDown={startPaint}
        onPointerMove={paint}
        onPointerUp={() => { lastPoint.current = null; }}
        onPointerCancel={() => { lastPoint.current = null; }}
        aria-label="Blank paper for drawing"
      />
    </section>
  );
}

/** Worlds Color Magic missions name a colour. Free-play labs omit this. */
export function mixTargetFromActivity(activity: {
  id?: string;
  title?: string;
  learningObjective?: string;
  cluePrompt?: string;
}): string | undefined {
  const blob = `${activity.id ?? ""} ${activity.title ?? ""} ${activity.learningObjective ?? ""} ${activity.cluePrompt ?? ""}`.toLowerCase();
  if (blob.includes("orange") || blob.includes("red and yellow") || blob.includes("red into sunny yellow")) return "Orange";
  if (blob.includes("purple") || blob.includes("red and blue") || blob.includes("red jam plus blue")) return "Purple";
  if (blob.includes("green") || blob.includes("blue and yellow") || blob.includes("yellow and blue") || blob.includes("the leaf")) return "Green";
  return undefined;
}

export function ToddlerColorLab({
  onAddStar,
  mixFlavor,
  targetColor,
  spokenPrompt,
  closedKit = false,
  missionSurface = "games",
}: {
  onAddStar?: (amt?: number) => void;
  mixFlavor?: MixFlavor;
  targetColor?: string;
  spokenPrompt?: string;
  closedKit?: boolean;
  /** Worlds play already pays a worlds mission — do not also pay Games. */
  missionSurface?: "games" | "off";
}) {
  const recipes: Record<string, MixResult> = {
    "red+yellow": { ...RECIPES["red+yellow"], ...(mixFlavor?.orange ?? {}) },
    "yellow+red": { ...RECIPES["yellow+red"], ...(mixFlavor?.orange ?? {}) },
    "blue+yellow": { ...RECIPES["blue+yellow"], ...(mixFlavor?.green ?? {}) },
    "yellow+blue": { ...RECIPES["yellow+blue"], ...(mixFlavor?.green ?? {}) },
    "red+blue": { ...RECIPES["red+blue"], ...(mixFlavor?.purple ?? {}) },
    "blue+red": { ...RECIPES["blue+red"], ...(mixFlavor?.purple ?? {}) },
    "red+white": RECIPES["red+white"],
    "white+red": RECIPES["white+red"],
    "yellow+white": RECIPES["yellow+white"],
    "white+yellow": RECIPES["white+yellow"],
    "blue+white": RECIPES["blue+white"],
    "white+blue": RECIPES["white+blue"],
  };
  const [selectedDrops, setSelectedDrops] = useState<ColorDrop[]>([]);
  const [currentResult, setCurrentResult] = useState<MixResult | null>(null);
  const [mixHint, setMixHint] = useState<string | null>(null);
  const rewardPaid = useRef(false);
  const resolutionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      speakText(
        spokenPrompt ||
          (targetColor
            ? `Mix two colours until you make ${targetColor}!`
            : "Welcome to Color Magic! Tap two primary color droplets to blend a magical new color!"),
        { pitch: 1.25, closedKit },
      );
    }, 150);

    return () => clearTimeout(timer);
  }, [spokenPrompt, targetColor, closedKit]);

  useEffect(() => () => {
    if (resolutionTimer.current) clearTimeout(resolutionTimer.current);
  }, []);

  const handleSelectColor = (drop: ColorDrop) => {
    if (selectedDrops.length >= 2) return;
    soundEffects.playPop();

    const next = [...selectedDrops, drop];
    setSelectedDrops(next);
    if (next.length === 1) setMixHint(null);
    speakText(drop.name, { pitch: 1.3, closedKit });

    if (next.length === 2) {
      const key = `${next[0].id}+${next[1].id}`;
      const result = recipes[key];

      if (result) {
        resolutionTimer.current = setTimeout(() => {
          resolutionTimer.current = null;
          const matchesTarget = !targetColor || result.colorName.toLowerCase() === targetColor.toLowerCase();
          if (!matchesTarget) {
            // Named Worlds mix: a wrong pair must not look like a win, and
            // drops must unlock so the child can mix again without hunting Reset.
            soundEffects.playGentleBoing();
            speakText(`That made ${result.colorName}. We need ${targetColor}. Mix again!`, { pitch: 1.2, closedKit });
            setCurrentResult(null);
            setSelectedDrops([]);
            setMixHint(`That made ${result.colorName}. We need ${targetColor}. Mix again!`);
            return;
          }
          setMixHint(null);
          setCurrentResult(result);
          soundEffects.playSuccessChime();
          triggerCelebrationConfetti();
          speakText(result.phrase, { pitch: 1.3, closedKit });
          if (!rewardPaid.current) {
            rewardPaid.current = true;
            onAddStar?.(1);
            try {
              if (missionSurface === "games") payDailyMissionIfMatches("games", "color-magic");
            } catch {
              // ignore
            }
          }

          try {
            recordLearningEvent({
              learnerId: getActiveLearnerId(),
              activityId: "toddler-color-magic",
              experienceId: "color-magic",
              contentId: `mixed-${result.colorName.toLowerCase()}`,
              eventType: "creative_interaction",
              activityType: "toddler-color-lab",
              activityTitle: `Color Magic: Mixed ${result.colorName}`,
              domain: "general",
              gradeBand: "toddler",
              result: "explored",
              difficulty: "easy",
              attempts: 1,
              hintsUsed: 0,
            });
          } catch (error) {
            console.error("Failed to record color-mixing engagement:", error);
          }
        }, 500);
      } else {
        // Same color mixed
        speakText(`Two ${next[0].name}s! Pick a different color to mix magic!`, { pitch: 1.2, closedKit });
        setMixHint(`Two ${next[0].name}s! Pick a different color to mix magic!`);
        resolutionTimer.current = setTimeout(() => {
          resolutionTimer.current = null;
          setSelectedDrops([]);
        }, 1200);
      }
    }
  };

  const handleReset = () => {
    if (resolutionTimer.current) {
      clearTimeout(resolutionTimer.current);
      resolutionTimer.current = null;
    }
    setSelectedDrops([]);
    setCurrentResult(null);
    setMixHint(null);
    soundEffects.playPop();
  };

  return (
    <div className="play-board play-theme-color p-4 sm:p-6 max-w-5xl" data-testid="play-board-color">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-400 to-indigo-500 flex items-center justify-center text-xl shadow-md">
            🎨
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black play-title">Color Magic Mixing Lab</h3>
            <p className="text-sm play-copy">
              {targetColor ? `Mix until you make ${targetColor}.` : "Tap two colours. Watch a new colour appear."}
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-2 bg-white hover:bg-amber-50 rounded-xl text-amber-900 border-2 border-amber-300 transition-all cursor-pointer"
          title="Clear & Mix Again"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Center Magic Mixing Cauldron */}
      <div className="my-4 p-5 sm:p-6 rounded-3xl play-panel bg-white flex flex-col items-center justify-center text-center relative overflow-hidden">
        {currentResult ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center space-y-3"
          >
            <div
              aria-hidden
              className={`w-28 h-28 rounded-full bg-gradient-to-br ${currentResult.bgGradient} shadow-2xl animate-pulse ring-8 ring-white/20`}
            />
            <h4 className="text-2xl font-black text-slate-900">{currentResult.title}</h4>
            <p className="text-sm text-amber-800 font-semibold max-w-sm">{currentResult.phrase}</p>
            <button
              onClick={handleReset}
              className="mt-3 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold text-sm border-b-4 border-amber-700 transition-all cursor-pointer"
            >
              Mix Another Color ✨
            </button>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center space-y-4">
            <div className="w-24 h-24 rounded-3xl bg-amber-50 border-2 border-dashed border-amber-300 flex items-center justify-center">
              {selectedDrops.length === 0 && (
                <span
                  aria-hidden
                  className="w-12 h-12 rounded-full opacity-40 animate-pulse"
                  style={{ background: "radial-gradient(circle at 32% 28%, #fff7ed, #fdba74)" }}
                />
              )}
              {selectedDrops.length === 1 && (
                <span
                  aria-hidden
                  className="w-14 h-14 rounded-full animate-bounce border-4 border-white/70 shadow-inner"
                  style={{
                    background:
                      selectedDrops[0].id === "red"
                        ? "radial-gradient(circle at 32% 28%, #fecaca, #e11d48)"
                        : selectedDrops[0].id === "yellow"
                          ? "radial-gradient(circle at 32% 28%, #fef08a, #ca8a04)"
                          : selectedDrops[0].id === "blue"
                            ? "radial-gradient(circle at 32% 28%, #bfdbfe, #2563eb)"
                            : "radial-gradient(circle at 32% 28%, #ffffff, #cbd5e1)",
                  }}
                />
              )}
              {selectedDrops.length === 2 && (
                <span
                  aria-hidden
                  className="w-14 h-14 rounded-full animate-spin"
                  style={{ background: "radial-gradient(circle at 32% 28%, #fef08a, #f59e0b 42%, #fb7185)" }}
                />
              )}
            </div>

            <div className="text-sm font-bold text-slate-800">
              {mixHint
                ? mixHint
                : selectedDrops.length === 0
                  ? "Tap your first colour below"
                  : selectedDrops.length === 1
                    ? "Now tap a second colour to mix!"
                    : "Mixing…"}
            </div>

            {selectedDrops.length > 0 && (
              <div className="flex items-center gap-2">
                {selectedDrops.map((d, i) => (
                  <span key={i} className="px-3 py-1 bg-amber-100 rounded-full text-xs font-bold text-amber-950 border border-amber-300">
                    {d.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Primary Color Palette Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {PRIMARY_COLORS.map((color) => {
          const isSelected = selectedDrops.some((d) => d.id === color.id);
          return (
            <motion.button
              key={color.id}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelectColor(color)}
              className={`p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-center gap-2 border-b-4 transition-all cursor-pointer shadow-lg select-none ${
                isSelected
                  ? "bg-white/25 border-white ring-4 ring-white/30 text-white"
                  : `bg-gradient-to-b ${color.colorClass} border-black/40 border-b-black/60 text-white ${color.glowColor}`
              }`}
            >
              <span
                aria-hidden
                className="w-12 h-12 rounded-full border-4 border-white/70 shadow-inner"
                style={{
                  background:
                    color.id === "red"
                      ? "radial-gradient(circle at 32% 28%, #fecaca, #e11d48)"
                      : color.id === "yellow"
                        ? "radial-gradient(circle at 32% 28%, #fef08a, #ca8a04)"
                        : color.id === "blue"
                          ? "radial-gradient(circle at 32% 28%, #bfdbfe, #2563eb)"
                          : "radial-gradient(circle at 32% 28%, #ffffff, #cbd5e1)",
                }}
              />
              <span className="text-xs sm:text-sm font-black text-white drop-shadow-sm">{color.name}</span>
            </motion.button>
          );
        })}
      </div>
      <PaintCanvas />
    </div>
  );
}
