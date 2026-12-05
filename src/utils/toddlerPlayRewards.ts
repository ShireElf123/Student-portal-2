/** First-completion vs replay star amounts for Games-hub finales. Tap stars stay genuine. */

const STORAGE_KEY = "toddler_play_first_complete_v1";

function load(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function save(ids: Set<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // private mode
  }
}

export function hasFinishedPlay(activityId: string): boolean {
  return load().has(activityId);
}

export function markFinishedPlay(activityId: string): void {
  const ids = load();
  ids.add(activityId);
  save(ids);
}

/** Full bonus the first time an activity is finished; half (min 1) on replay. */
export function completionBonusStars(activityId: string, amount: number): number {
  const first = !hasFinishedPlay(activityId);
  markFinishedPlay(activityId);
  if (amount <= 0) return 0;
  return first ? amount : Math.max(1, Math.floor(amount / 2));
}
