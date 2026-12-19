import React, { useEffect, useState } from "react";
import { PLAYHOUSE_SHOWS, type PlayhouseShow } from "../data/toddler/playhouseShows";
import { speakText, stopSpeaking } from "../utils/speechUtils";
import { soundEffects } from "../utils/soundEffects";
import { payDailyMissionIfMatches } from "../data/toddler/toddlerDailyAdventure";
import { CharacterAnchor } from "./landscape/LandscapeDecorations";
import { CHARACTER_ART } from "../data/toddler/toddlerArt";

function coverFor(show: PlayhouseShow): string {
  return show.coverImage || "/covers/playhouse-curtain.jpg";
}

export function ToddlerPlayhouse({
  isMeadow,
  onAddStar,
  openShowId,
  onOpenShow,
}: {
  isMeadow: boolean;
  onAddStar: (amount?: number) => void;
  openShowId?: string | null;
  onOpenShow?: (id: string | null) => void;
}) {
  const [show, setShow] = useState<PlayhouseShow | null>(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [heard, setHeard] = useState<Record<string, boolean>>({});

  const scene = show?.scenes[sceneIndex];

  const applyShow = (next: PlayhouseShow | null, announce: boolean) => {
    stopSpeaking();
    setShow(next);
    setSceneIndex(0);
    setDone(false);
    setHeard({});
    if (next && announce) {
      soundEffects.playPop();
      const first = next.scenes[0];
      if (first?.lines[0]) speakText(`${first.lines[0].speaker} says: ${first.lines[0].line}`, { pitch: 1.12 });
    }
  };

  useEffect(() => {
    if (openShowId === undefined) return;
    if (!openShowId) {
      if (show) applyShow(null, false);
      return;
    }
    if (show?.id === openShowId) return;
    const next = PLAYHOUSE_SHOWS.find((item) => item.id === openShowId) ?? null;
    applyShow(next, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openShowId]);

  const openShow = (next: PlayhouseShow) => {
    if (onOpenShow) {
      onOpenShow(next.id);
      return;
    }
    applyShow(next, true);
  };

  const closeShow = () => {
    if (onOpenShow) {
      onOpenShow(null);
      return;
    }
    applyShow(null, false);
  };

  const speakLine = (key: string, speaker: string, line: string) => {
    soundEffects.playPop();
    setHeard((prev) => ({ ...prev, [key]: true }));
    speakText(`${speaker} says: ${line}`, { pitch: speaker === "Nana" || speaker === "Owl" ? 0.95 : 1.15 });
  };

  const nextScene = () => {
    if (!show) return;
    stopSpeaking();
    if (sceneIndex < show.scenes.length - 1) {
      const next = sceneIndex + 1;
      setSceneIndex(next);
      setHeard({});
      const line = show.scenes[next]?.lines[0];
      if (line) speakText(`${line.speaker} says: ${line.line}`, { pitch: 1.12 });
      return;
    }
    if (!done) {
      setDone(true);
      soundEffects.playFanfare();
      onAddStar(3);
      try {
        payDailyMissionIfMatches("playhouse");
      } catch {
        // ignore
      }
      speakText("The curtain closes. You watched the whole play!", { pitch: 1.15 });
    }
  };

  if (!show) {
    return (
      <div className="relative">
        <div className="hidden sm:block">
          <CharacterAnchor image={CHARACTER_ART.teddy} title="Teddy" subtitle="The curtain is up." position="top-right" />
        </div>
        <p className="dest-intro text-sm sm:text-base font-black mb-4">
          Short plays with Teddy, Nana, Rosie, Dot, and friends. Tap a line. Hear the voice.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {PLAYHOUSE_SHOWS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`playhouse-show-${item.id}`}
              onClick={() => openShow(item)}
              className="playhouse-poster"
            >
              <span className="playhouse-poster-art">
                <img
                  src={coverFor(item)}
                  alt=""
                  width={512}
                  height={512}
                  sizes="(max-width: 1024px) 46vw, 22vw"
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                />
              </span>
              <span className="block px-3 py-2.5">
                <span className={`block text-[10px] font-black uppercase tracking-wider ${isMeadow ? "text-slate-600" : "text-slate-600"}`}>
                  {item.scenes.length} scenes · {item.minutes} min
                </span>
                <span className="block text-base sm:text-lg font-black leading-tight text-slate-900">{item.title}</span>
                <span className="block text-xs font-semibold text-slate-700 line-clamp-2">{item.tagline}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] overflow-hidden playhouse-stage">
      <div className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase text-fuchsia-800">
            Scene {Math.min(sceneIndex + 1, show.scenes.length)} of {show.scenes.length}
          </p>
          <h3 className="text-lg sm:text-xl font-black truncate text-slate-900">{show.title}</h3>
        </div>
        <button
          type="button"
          onClick={closeShow}
          className="min-h-12 px-4 rounded-2xl dest-ghost text-slate-900 font-black text-sm border-b-4 border-fuchsia-200"
        >
          All plays
        </button>
      </div>

      {done || !scene ? (
        <div className="p-8 text-center space-y-4">
          <div className="playhouse-scene-art">
            <img src={coverFor(show)} alt="" width={800} height={800} decoding="async" />
          </div>
          <h4 className="text-2xl font-black text-slate-900">Curtain.</h4>
          <p className="text-slate-800 font-semibold">
            You watched every scene of {show.title}. +3 stars.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              className="min-h-12 px-5 rounded-2xl bg-fuchsia-400 text-fuchsia-950 font-black border-b-4 border-fuchsia-700"
              onClick={() => applyShow(show, true)}
            >
              Watch again
            </button>
            <button
              type="button"
              className="min-h-12 px-5 rounded-2xl dest-ghost text-slate-900 font-black border-b-4 border-fuchsia-200"
              onClick={closeShow}
            >
              Another play
            </button>
          </div>
        </div>
      ) : (
        <div className={`p-5 sm:p-8 space-y-4 bg-gradient-to-b ${scene.bgGradient}`}>
          <div className="text-center">
            <div className="playhouse-scene-art mb-3 relative" data-testid="playhouse-scene-frame">
              <img
                src={coverFor(show)}
                alt=""
                width={800}
                height={800}
                decoding="async"
                data-testid="playhouse-scene-art"
              />
            </div>
            <p className="text-xs font-black uppercase tracking-wider opacity-80">{scene.setting}</p>
            <h4 className="text-2xl font-black">{scene.title}</h4>
          </div>
          <div className="space-y-3 max-w-xl mx-auto">
            {scene.lines.map((line, index) => {
              const key = `${scene.id}-${index}`;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => speakLine(key, line.speaker, line.line)}
                  className={`playhouse-line w-full text-left min-h-16 p-4 flex gap-3 items-start ${
                    heard[key] ? "is-heard" : ""
                  }`}
                >
                  <span className="text-3xl">{line.emoji}</span>
                  <span>
                    <span className="block text-xs font-black uppercase text-fuchsia-800">{line.speaker}</span>
                    <span className="block text-base sm:text-lg font-black text-slate-900 leading-snug">{line.line}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={sceneIndex === 0}
              onClick={() => {
                stopSpeaking();
                setSceneIndex((i) => Math.max(0, i - 1));
                setHeard({});
              }}
              className="min-h-12 px-4 rounded-2xl dest-ghost font-black text-sm border-b-4 border-fuchsia-200 disabled:opacity-30"
            >
              Back
            </button>
            <button
              type="button"
              onClick={nextScene}
              className="min-h-12 px-6 rounded-2xl bg-fuchsia-400 text-fuchsia-950 font-black text-sm border-b-4 border-fuchsia-700"
            >
              {sceneIndex < show.scenes.length - 1 ? "Next scene" : "Curtain"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
