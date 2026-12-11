// @vitest-environment jsdom
import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render } from "@testing-library/react";

const speech = vi.hoisted(() => ({
  pending: [] as Array<() => void>,
  spoken: [] as string[],
}));

vi.mock("../utils/speechUtils", () => ({
  speakText: (text: string) => {
    speech.spoken.push(text);
    return true;
  },
  speakAndThen: (text: string, then: () => void) => {
    speech.spoken.push(text);
    speech.pending.push(then);
    return () => {
      speech.pending.length = 0;
    };
  },
  stopSpeaking: () => {},
  isVoiceMuted: () => false,
  setVoiceMuted: () => {},
  speechCoordinator: { subscribe: () => () => {} },
}));
vi.mock("canvas-confetti", () => ({ default: () => {} }));
vi.mock("../utils/learnerBrain", () => ({
  getActiveLearnerId: () => "test-learner",
  recordLearningEvent: () => {},
}));

import { ToddlerQuizzesAndGames } from "./ToddlerQuizzesAndGames";

const flush = async (ms = 0) => {
  await act(async () => {
    await Promise.resolve();
  });
  if (ms > 0) {
    await act(async () => {
      vi.advanceTimersByTime(ms);
    });
  }
};

const optionButtons = (container: HTMLElement) =>
  Array.from(container.querySelectorAll("[data-testid='play-board-quiz'] button")) as HTMLButtonElement[];

beforeEach(() => {
  cleanup();
  vi.useFakeTimers();
  speech.pending.length = 0;
  speech.spoken.length = 0;
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("quiz speech-gated advance", () => {
  it("does not change the question until praise speech is released", async () => {
    const { container } = render(
      <ToddlerQuizzesAndGames starsCount={0} onAddStar={() => undefined} targetActivity="animal-quiz" hideChrome />,
    );
    await flush(50);
    const prompt = container.textContent ?? "";
    for (const button of optionButtons(container)) {
      fireEvent.click(button);
      await flush(20);
      if (speech.pending.length) break;
    }
    expect(speech.pending.length).toBe(1);
    expect(container.textContent).toContain(prompt.slice(0, 24));
    await flush(9000);
    expect(container.textContent).toContain(prompt.slice(0, 24));
    await act(async () => {
      speech.pending[0]?.();
    });
    await flush(700);
    expect(container.textContent).not.toContain("Hooray! You finished");
  });

  it("drops a stale praise callback after More games", async () => {
    const { container, getByTestId } = render(
      <ToddlerQuizzesAndGames starsCount={0} onAddStar={() => undefined} targetActivity="animal-quiz" hideChrome />,
    );
    await flush(50);
    for (const button of optionButtons(container)) {
      fireEvent.click(button);
      await flush(20);
      if (speech.pending.length) break;
    }
    expect(speech.pending.length).toBe(1);
    const stale = speech.pending[0];
    fireEvent.click(getByTestId("arcade-more-games"));
    await flush(50);
    expect(getByTestId("wonder-arcade-board")).toBeTruthy();
    await act(async () => {
      stale?.();
    });
    await flush(700);
    expect(container.querySelector("[data-testid='play-board-quiz']")).toBeNull();
  });
});
