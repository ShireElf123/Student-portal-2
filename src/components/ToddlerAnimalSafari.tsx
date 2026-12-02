import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, Sparkles, Star, RotateCcw, Award, CheckCircle2 } from "lucide-react";
import { soundEffects } from "../utils/soundEffects";
import { stopSpeaking } from "../utils/speechUtils";
import { playSafariAnimalSfx, playSafariDetectiveMystery, playSafariVoiceLine } from "../utils/toddlerAudio";
import {
  SAFARI_EXPLORE_WELCOME_PROMPT,
  safariFriendBioText,
} from "../data/toddler/audioRegistry";
import { awardStars, awardXP, triggerCelebrationConfetti } from "../utils/gamification";
import { recordLearningEvent, getActiveLearnerId } from "../utils/learnerBrain";
import {
  payDailyMissionIfMatches,
  recordDailyCount,
  recordDailySetMember,
} from "../data/toddler/toddlerDailyAdventure";
import { DEFAULT_SAFARI_FRIENDS, type SafariFriend } from "../data/toddler/toddlerWorldPlayThemes";
import { tokenArtFor } from "../data/toddler/tokenArt";
import { IllustratedToken } from "./wonderland/IllustratedToken";

type Animal = SafariFriend;

interface ToddlerAnimalSafariProps {
  onAddStar?: (amount?: number) => void;
  onComplete?: () => void;
  animals?: SafariFriend[];
  sceneTitle?: string;
  /** Worlds station spokenPrompt — her clip, not the generic Games welcome. */
  exploreWelcome?: string;
  /** Worlds play already pays a worlds mission — do not also pay Games. */
  missionSurface?: "games" | "off";
}

/**
 * How long the solved mystery stays on screen (with its confetti and the
 * highlighted animal) after the praise has been spoken, before the next
 * mystery animal appears on its own.
 */
const CELEBRATION_PAUSE_MS = 900;

const STATION_HIT_GOAL = 3;

export function ToddlerAnimalSafari({
  onAddStar,
  onComplete,
  animals,
  sceneTitle = "Savanna Animal Detective",
  exploreWelcome,
  missionSurface = "games",
}: ToddlerAnimalSafariProps) {
  const roster = animals && animals.length >= 3 ? animals : DEFAULT_SAFARI_FRIENDS;
  const [activeMode, setActiveMode] = useState<"explore" | "detective">("detective");
  // Opening mystery is drawn at random so the game does not always start on
  // the same animal (it used to be the lion every single time).
  const [targetAnimal, setTargetAnimal] = useState<Animal>(
    () => roster[Math.floor(Math.random() * roster.length)] ?? roster[0]
  );
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  // A solved mystery moves on by itself: praise is spoken, the child gets a
  // moment with the celebration, then the next mystery animal appears without
  // needing another tap. Timers live in a ref (not state) so every transition
  // stays cancellable — pressing "Next", switching mode or leaving the screen
  // must never leave a stray timer behind.
  const celebrationTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const advancePendingRef = useRef(false);
  const activeModeRef = useRef(activeMode);
  activeModeRef.current = activeMode;
  const stationHits = useRef(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const noteStationHit = () => {
    stationHits.current += 1;
    if (stationHits.current === STATION_HIT_GOAL) onCompleteRef.current?.();
  };

  const clearCelebrationTimers = () => {
    celebrationTimersRef.current.forEach((timer) => clearTimeout(timer));
    celebrationTimersRef.current = [];
  };

  // Closed Safari kit: narrator MP3s only. Missing clips stay quiet — no Web Speech.
  useEffect(() => {
    const timer = setTimeout(() => {
      stopSpeaking();
      if (activeMode === "detective") {
        playSafariDetectiveMystery(targetAnimal.id);
      } else {
        playSafariVoiceLine(exploreWelcome || SAFARI_EXPLORE_WELCOME_PROMPT);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [activeMode, exploreWelcome]);

  // Never leave a scheduled round running after the game is closed.
  useEffect(() => clearCelebrationTimers, []);

  const startNewDetectiveRound = () => {
    advancePendingRef.current = false;
    clearCelebrationTimers();
    const choices = roster.filter((animal) => animal.id !== targetAnimal.id);
    const nextTarget = choices[Math.floor(Math.random() * choices.length)] ?? roster[0];
    setTargetAnimal(nextTarget);
    setSelectedAnimal(null);
    setShowCelebration(false);
    stopSpeaking();
    playSafariDetectiveMystery(nextTarget.id);
  };

  /**
   * Praise the correct animal, then advance to the next mystery on our own.
   *
   * The speech engine is treated as best-effort: the round is released on a
   * timer as well, because a muted voice or a stalled utterance never reports
   * an end — the child must never be left on a screen that no longer responds.
   */
  const celebrateAndAdvance = (animal: Animal) => {
    advancePendingRef.current = true;
    clearCelebrationTimers();

    const scheduleAdvance = (delayMs: number) => {
      celebrationTimersRef.current.push(
        setTimeout(() => {
          if (!advancePendingRef.current) return;
          advancePendingRef.current = false;
          clearCelebrationTimers();
          // The child may have switched to free play while the praise played.
          if (activeModeRef.current !== "detective") return;
          startNewDetectiveRound();
        }, delayMs)
      );
    };

    stopSpeaking();
    playSafariAnimalSfx(animal.id);
    // Visual celebration + her call; do not mix in the device narrator.
    scheduleAdvance(CELEBRATION_PAUSE_MS);
    scheduleAdvance(CELEBRATION_PAUSE_MS + 4000);
  };


  const handleAnimalClick = (animal: Animal) => {
    soundEffects.playPop();

    if (activeMode === "explore") {
      setSelectedAnimal(animal);
      const bio = safariFriendBioText(animal);
      if (!playSafariVoiceLine(bio)) playSafariAnimalSfx(animal.id);
      // Discovery stars: the first tap on each animal each day earns a star;
      // repeats are free play so stars cannot be farmed from one animal.
      if (recordDailySetMember("safari-explore", animal.id).isNew) {
        if (onAddStar) onAddStar(1);
        else awardStars(1);
        noteStationHit();
      }
      return;
    }

    // Detective quiz mode: each mystery pays once — solve it, then the next
    // mystery is scheduled automatically (the "Next" button skips the wait).
    if (showCelebration) return;
    if (animal.id === targetAnimal.id) {
      setSelectedAnimal(animal);
      setShowCelebration(true);
      soundEffects.playFanfare();
      triggerCelebrationConfetti();
      // The first 5 detective solves each day earn stars and XP; endless
      // rounds after that stay playable as free practice without pay.
      const solvesToday = recordDailyCount("safari-detective-solve");
      if (solvesToday <= 5) {
        if (onAddStar) onAddStar(2);
        else awardStars(2);
        awardXP(25, `Identified ${animal.name}`);
      }
      if (solvesToday === 3 && missionSurface === "games") {
        try {
          payDailyMissionIfMatches("games", "animal-safari");
        } catch {
          // ignore
        }
      }
      setScore((s) => s + 1);
      noteStationHit();

      try {
        recordLearningEvent({
          learnerId: getActiveLearnerId(),
          activityId: "toddler-safari-explorer",
          experienceId: "animal-safari",
          contentId: targetAnimal.id,
          eventType: "question_answered",
          activityType: "toddler-safari",
          activityTitle: `Animal Safari Detective: Identified ${animal.name}`,
          skillId: "sci-k1-habitats",
          domain: "science",
          gradeBand: "toddler",
          result: "success",
          score: 100,
          difficulty: "easy",
          attempts: 1,
          hintsUsed: 0,
        });
      } catch (error) {
        console.error("Failed to record safari response:", error);
      }

      celebrateAndAdvance(animal);
    } else {
      soundEffects.playGentleBoing();
      try {
        recordLearningEvent({
          learnerId: getActiveLearnerId(),
          activityId: "toddler-safari-explorer",
          experienceId: "animal-safari",
          contentId: `${targetAnimal.id}:${animal.id}`,
          eventType: "question_answered",
          activityType: "toddler-safari",
          activityTitle: `Animal Safari Detective: Tried ${animal.name}`,
          skillId: "sci-k1-habitats",
          domain: "science",
          gradeBand: "toddler",
          result: "struggle",
          score: 0,
          difficulty: "easy",
          attempts: 1,
          hintsUsed: 0,
        });
      } catch (error) {
        console.error("Failed to record safari response:", error);
      }
      playSafariAnimalSfx(targetAnimal.id);
    }
  };

  const handlePlayTargetSound = () => {
    soundEffects.playPop();
    playSafariDetectiveMystery(targetAnimal.id);
  };

  return (
    <div className="play-board play-theme-safari space-y-4" data-testid="play-board-safari">
      <div className="play-panel p-3 sm:p-4 text-center space-y-2">
        <h2 className="play-title text-xl sm:text-2xl">
          {sceneTitle}
        </h2>
        <p className="play-copy text-xs sm:text-sm max-w-lg mx-auto">
          Hear a call. Tap the friend.
        </p>

        <div className="flex items-center justify-center gap-2 pt-2 flex-wrap">
          <button
            onClick={() => {
              setActiveMode("detective");
              soundEffects.playPop();
              startNewDetectiveRound();
            }}
            className={`px-4 py-2 rounded-2xl font-black text-xs transition-all cursor-pointer border-b-4 ${
              activeMode === "detective"
                ? "bg-emerald-500 text-white border-emerald-800 shadow-md scale-105"
                : "bg-white/80 text-emerald-900 border-emerald-200 hover:bg-emerald-50"
            }`}
          >
            Safari Sound Detective
          </button>

          <button
            onClick={() => {
              setActiveMode("explore");
              soundEffects.playPop();
              advancePendingRef.current = false;
              clearCelebrationTimers();
            }}
            className={`px-4 py-2 rounded-2xl font-black text-xs transition-all cursor-pointer border-b-4 ${
              activeMode === "explore"
                ? "bg-teal-500 text-white border-teal-800 shadow-md scale-105"
                : "bg-white/80 text-emerald-900 border-emerald-200 hover:bg-emerald-50"
            }`}
          >
            Free Safari Explorer
          </button>
        </div>
      </div>

      {activeMode === "detective" && (
        <div className="play-panel p-5 sm:p-6 text-center space-y-3">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <div className="text-xs font-black text-emerald-900 uppercase tracking-widest">
              Mystery Animal Call
            </div>
            <div className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border-2 border-emerald-400 font-black text-xs">
              Solved: {score}
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center justify-center gap-3">
            <span className="tracking-wide">"{targetAnimal.soundText}"</span>
          </div>
          <div className="flex justify-center gap-3 pt-1 flex-wrap">
            <button
              onClick={handlePlayTargetSound}
              className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs border-b-4 border-emerald-800 shadow-md cursor-pointer flex items-center gap-2 active:border-b-0 active:translate-y-1"
            >
              <Volume2 size={16} />
              <span>Hear Sound Again</span>
            </button>

            {showCelebration && (
              <button
                onClick={startNewDetectiveRound}
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs border-b-4 border-emerald-800 shadow-md cursor-pointer flex items-center gap-2 active:border-b-0 active:translate-y-1"
              >
                <span>Next Mystery Animal →</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {roster.map((animal) => {
          const isCorrectTarget = activeMode === "detective" && showCelebration && animal.id === targetAnimal.id;
          return (
            <motion.button
              key={animal.id}
              data-testid={`safari-friend-${animal.id}`}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleAnimalClick(animal)}
              className={`relative p-4 sm:p-5 transition-all cursor-pointer flex flex-col items-center justify-between text-center overflow-hidden select-none ${
                isCorrectTarget ? "play-card play-card-on ring-4 ring-emerald-500/40" : "play-card hover:border-amber-300"
              }`}
            >
              <div className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full mb-2 border border-amber-300">
                {animal.habitat}
              </div>

              <div className="py-2 filter drop-shadow-lg transition-transform hover:scale-110">
                {animal.artSrc ? (
                  <img
                    src={animal.artSrc}
                    alt={animal.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-2xl mx-auto border-2 border-amber-200"
                  />
                ) : tokenArtFor(animal.id) ? (
                  <IllustratedToken id={animal.id} alt={animal.name} size={96} className="mx-auto" />
                ) : (
                  <div className="text-5xl sm:text-6xl">{animal.emoji}</div>
                )}
              </div>

              <div className="mt-2 space-y-0.5">
                <div className="text-base font-black text-slate-900">{animal.name}</div>
                <div className="text-xs font-bold text-orange-700">{animal.soundText}</div>
              </div>

              {isCorrectTarget && (
                <div className="absolute top-2 right-2 bg-emerald-600 text-white p-1 rounded-full" aria-label="Correct">
                  <CheckCircle2 size={18} />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {activeMode === "explore" && selectedAnimal && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="play-panel p-4 sm:p-5 flex items-center gap-4"
        >
          {selectedAnimal.artSrc ? (
            <img
              src={selectedAnimal.artSrc}
              alt={selectedAnimal.name}
              className="w-16 h-16 object-cover rounded-2xl border-2 border-emerald-200"
            />
          ) : tokenArtFor(selectedAnimal.id) ? (
            <IllustratedToken id={selectedAnimal.id} alt={selectedAnimal.name} size={64} />
          ) : (
            <div className="text-5xl">{selectedAnimal.emoji}</div>
          )}
          <div className="space-y-1 text-left">
            <h4 className="text-lg font-black text-slate-900 flex items-center gap-2 flex-wrap">
              <span>{selectedAnimal.name}</span>
              <span className="text-xs text-orange-700 font-bold">"{selectedAnimal.soundText}"</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-700">{selectedAnimal.funFact}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
