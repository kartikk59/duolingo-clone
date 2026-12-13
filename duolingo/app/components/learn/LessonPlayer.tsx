"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  apiGet,
  apiPost,
  type Exercise,
  type LessonPayload,
  type MatchPair,
  type StatePayload,
} from "../../lib/api";
import { playCorrect, playWrong } from "../../lib/sounds";
import { LoadingScreen } from "../LoadingScreen";
import {
  CheckIcon,
  HeartIcon,
  StarIcon,
  XIcon,
} from "./icons";

type Status = "idle" | "correct" | "wrong";

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrectAnswer(given: string, answer: string) {
  const alternatives = answer.split("|").map(normalize);
  return alternatives.includes(normalize(given));
}

function isWordExercise(
  exercise: Exercise,
): exercise is Exercise & { options: string[] } {
  return exercise.type !== "match";
}

function ChoiceExercise({
  options,
  selected,
  disabled,
  onSelect,
}: {
  options: string[];
  selected: string | null;
  disabled: boolean;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
      {options.map((option) => {
        const active = selected === option;

        return (
          <button
            key={option}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(option)}
            className={`min-h-[54px] cursor-pointer rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-[15px] font-bold transition-colors disabled:cursor-default ${
              active
                ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1899d6]"
                : "border-[#e5e5e5] bg-white text-[#3c3c3c] hover:bg-[#f7f7f7]"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function WordBankExercise({
  options,
  bank,
  disabled,
  onToggle,
}: {
  options: string[];
  bank: number[];
  disabled: boolean;
  onToggle: (index: number) => void;
}) {
  return (
    <div className="mt-6 space-y-5">
      <div className="flex min-h-[64px] flex-wrap items-start gap-2 rounded-2xl border-2 border-b-4 border-[#e5e5e5] bg-[#f7f7f7] p-3">
        {bank.length === 0 ? (
          <p className="px-1 py-1 text-sm font-semibold text-[#afafaf]">
            Tap the word bank to build your answer
          </p>
        ) : (
          bank.map((optionIndex) => (
            <button
              key={`picked-${optionIndex}`}
              type="button"
              disabled={disabled}
              onClick={() => onToggle(optionIndex)}
              className="cursor-pointer rounded-xl border-2 border-b-4 border-[#e5e5e5] bg-white px-3 py-2 text-sm font-bold text-[#3c3c3c] transition-transform active:translate-y-0.5 active:border-b-2 disabled:cursor-default"
            >
              {options[optionIndex]}
            </button>
          ))
        )}
      </div>

      <div className="flex flex-wrap gap-2.5">
        {options.map((word, optionIndex) => {
          const used = bank.includes(optionIndex);

          return (
            <button
              key={`word-${optionIndex}-${word}`}
              type="button"
              disabled={disabled || used}
              onClick={() => onToggle(optionIndex)}
              className={`rounded-xl border-2 border-b-4 px-3 py-2 text-sm font-bold transition-transform active:translate-y-0.5 active:border-b-2 ${
                used
                  ? "cursor-default border-[#e5e5e5] bg-[#f0f0f0] text-[#d0d0d0]"
                  : "cursor-pointer border-[#e5e5e5] bg-white text-[#3c3c3c] hover:bg-[#f7f7f7] disabled:cursor-default"
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function shuffle<T>(items: T[]): T[] {
  return [...items]
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}

type MatchTile = {
  key: string;
  pairIndex: number;
  side: "left" | "right";
  text: string;
};

function MatchExercise({
  pairs,
  disabled,
  onMistake,
  onComplete,
}: {
  pairs: MatchPair[];
  disabled: boolean;
  onMistake: () => void;
  onComplete: () => void;
}) {
  const [tiles] = useState<MatchTile[]>(() =>
    shuffle(
      pairs.flatMap((pair, pairIndex) => [
        { key: `left-${pairIndex}`, pairIndex, side: "left" as const, text: pair.left },
        { key: `right-${pairIndex}`, pairIndex, side: "right" as const, text: pair.right },
      ]),
    ),
  );
  const [selected, setSelected] = useState<MatchTile | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrongKey, setWrongKey] = useState<string | null>(null);

  function handleTile(tile: MatchTile) {
    if (disabled || matched.includes(tile.pairIndex)) return;

    if (!selected) {
      setSelected(tile);
      return;
    }

    if (selected.side === tile.side) {
      setSelected(tile);
      return;
    }

    if (selected.pairIndex === tile.pairIndex) {
      const next = [...matched, tile.pairIndex];
      setMatched(next);
      setSelected(null);

      if (next.length === pairs.length) {
        onComplete();
      }
      return;
    }

    setWrongKey(tile.key);
    setSelected(null);
    onMistake();
    window.setTimeout(() => setWrongKey(null), 450);
  }

  return (
    <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {tiles.map((tile) => {
        const isMatched = matched.includes(tile.pairIndex);
        const isSelected = selected?.key === tile.key;
        const isWrong = wrongKey === tile.key;

        return (
          <button
            key={tile.key}
            type="button"
            disabled={disabled || isMatched}
            onClick={() => handleTile(tile)}
            className={`min-h-[62px] rounded-2xl border-2 border-b-4 px-3 py-3 text-sm font-bold transition-colors ${
              isMatched
                ? "cursor-default border-[#d7ffb8] bg-[#f5ffe8] text-[#58a700] opacity-60"
                : isWrong
                  ? "border-[#ffd0d2] bg-[#ffdfe0] text-[#ea2b2b]"
                  : isSelected
                    ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1899d6]"
                    : "cursor-pointer border-[#e5e5e5] bg-white text-[#3c3c3c] hover:bg-[#f7f7f7]"
            }`}
          >
            {tile.text}
          </button>
        );
      })}
    </div>
  );
}

export function LessonPlayer({ lessonId }: { lessonId: number }) {
  const router = useRouter();

  const [lesson, setLesson] = useState<LessonPayload | null>(null);
  const [state, setState] = useState<StatePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [bank, setBank] = useState<number[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [hearts, setHearts] = useState(5);
  const [correctCount, setCorrectCount] = useState(0);

  const [outOfHearts, setOutOfHearts] = useState(false);
  const [refillError, setRefillError] = useState<string | null>(null);
  const [refilling, setRefilling] = useState(false);

  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState<StatePayload | null>(null);
  const [offlineFinish, setOfflineFinish] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [nextLesson, nextState] = await Promise.all([
          apiGet<LessonPayload>(`/api/lessons/${lessonId}`),
          apiGet<StatePayload>("/api/state"),
        ]);
        if (!active) return;
        setLesson(nextLesson);
        setState(nextState);
        setHearts(nextState.user.hearts);
      } catch {
        if (active) setLoadError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [lessonId]);

  const current = lesson?.exercises[index];
  const total = lesson?.exercises.length ?? 0;
  const wordOptions =
    current && isWordExercise(current) ? current.options : [];
  const given =
    current?.type === "translate"
      ? typed
      : current?.type === "wordbank"
        ? bank.map((optionIndex) => wordOptions[optionIndex]).join(" ")
        : selected;
  const canCheck =
    current?.type !== "match" &&
    Boolean(given && given.trim().length > 0) &&
    status === "idle";

  function resetAnswer(nextIndex: number) {
    setIndex(nextIndex);
    setSelected(null);
    setTyped("");
    setBank([]);
    setStatus("idle");
  }

  function toggleWord(optionIndex: number) {
    setBank((previous) =>
      previous.includes(optionIndex)
        ? previous.filter((value) => value !== optionIndex)
        : [...previous, optionIndex],
    );
  }

  function loseHeart() {
    if (state?.user.super) return;
    setHearts((value) => Math.max(0, value - 1));
    apiPost<StatePayload>("/api/hearts/lose")
      .then((payload) => setState(payload))
      .catch(() => {
        // The UI already reflects the lost heart.
      });
  }

  function handleCheck() {
    if (!current || !given || status !== "idle") return;

    if (isCorrectAnswer(given, current.answer)) {
      setStatus("correct");
      setCorrectCount((value) => value + 1);
      playCorrect();
      return;
    }

    setStatus("wrong");
    loseHeart();
    playWrong();
  }

  function handleMatchComplete() {
    if (status !== "idle") return;
    setStatus("correct");
    setCorrectCount((value) => value + 1);
    playCorrect();
  }

  function handleMatchMistake() {
    loseHeart();
    playWrong();
  }

  function handleSkip() {
    if (!current || status !== "idle") return;
    setStatus("wrong");
    loseHeart();
    playWrong();
  }

  async function handleContinue() {
    if (hearts <= 0) {
      setOutOfHearts(true);
      return;
    }

    if (index + 1 >= total) {
      try {
        const payload = await apiPost<StatePayload>(
          `/api/lessons/${lessonId}/complete`,
          { xp: lesson?.xpReward ?? 10 },
        );
        setResult(payload);
      } catch {
        setOfflineFinish(true);
      } finally {
        setFinished(true);
      }
      return;
    }

    resetAnswer(index + 1);
  }

  async function handleRefill() {
    setRefilling(true);
    setRefillError(null);

    try {
      const payload = await apiPost<StatePayload>("/api/hearts/refill", {
        cost: state?.settings.refillCost ?? 100,
      });
      setState(payload);
      setHearts(payload.user.hearts);
      setOutOfHearts(false);
    } catch (error) {
      setRefillError(
        error instanceof Error ? error.message : "Could not refill hearts",
      );
    } finally {
      setRefilling(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <LoadingScreen fullScreen message="Loading lesson..." />
      </div>
    );
  }

  if (loadError || !lesson) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-white px-6 text-center">
        <p className="text-xl font-extrabold text-[#3c3c3c]">
          Could not load this lesson
        </p>
        <p className="max-w-sm text-sm font-semibold text-[#777777]">
          Make sure the FastAPI backend is running on port 8000, then try again.
        </p>
        <Link href="/learn" className="duo-btn duo-btn-green">
          Back to learn
        </Link>
      </div>
    );
  }

  if (finished) {
    const earned = result?.earnedXp ?? lesson.xpReward;
    const accuracy =
      total === 0 ? 100 : Math.round((correctCount / total) * 100);

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-10">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#d7ffb8]">
            <StarIcon className="h-14 w-14 text-[#58cc02]" />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-[#3c3c3c]">
            Lesson complete!
          </h1>
          <p className="mt-2 text-base font-bold text-[#777777]">
            You earned {earned} XP
            {result ? ` · ${result.user.xp} total XP` : ""}
          </p>

          {offlineFinish ? (
            <p className="mt-3 rounded-xl border-2 border-[#ffd98a] bg-[#fff8e6] px-4 py-2 text-xs font-bold text-[#a26a00]">
              Could not reach the backend, so this progress was not saved.
            </p>
          ) : null}

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { label: "XP earned", value: earned },
              { label: "Accuracy", value: `${accuracy}%` },
              {
                label: "Hearts left",
                value: state?.user.super ? "∞" : hearts,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border-2 border-[#e5e5e5] bg-white px-2 py-4"
              >
                <p className="text-xl font-extrabold text-[#3c3c3c]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wide text-[#afafaf]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => router.push("/learn")}
            className="duo-btn duo-btn-green duo-btn-lg mt-8"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  const progress = total === 0 ? 0 : (index / total) * 100;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-3 px-4 py-4 sm:gap-5 sm:px-6">
        <Link
          href="/learn"
          aria-label="Quit lesson"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#afafaf] transition-colors hover:text-[#777777]"
        >
          <XIcon className="h-6 w-6" />
        </Link>

        <div className="h-4 flex-1 overflow-hidden rounded-full bg-[#e5e5e5]">
          <div
            className="h-full rounded-full bg-[#58cc02] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 text-[#ff4b4b]">
          <HeartIcon className="h-7 w-7" />
          <span className="text-base font-extrabold">
            {state?.user.super ? "∞" : hearts}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-8 pt-4 sm:px-6">
        {current ? (
          <div>
            <p className="text-lg font-extrabold text-[#3c3c3c] sm:text-xl">
              {current.prompt}
            </p>

            <div className="mt-5">
              <p className="text-2xl font-extrabold leading-snug text-[#3c3c3c] sm:text-[28px]">
                {current.question}
              </p>
            </div>

            {current.type === "translate" ? (
              <input
                type="text"
                value={typed}
                disabled={status !== "idle"}
                placeholder="Type your answer in Spanish"
                onChange={(event) => setTyped(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && canCheck) {
                    event.preventDefault();
                    handleCheck();
                  }
                }}
                autoFocus
                className="duo-input mt-6"
              />
            ) : current.type === "wordbank" && isWordExercise(current) ? (
              <WordBankExercise
                options={current.options}
                bank={bank}
                disabled={status !== "idle"}
                onToggle={toggleWord}
              />
            ) : current.type === "match" ? (
              <MatchExercise
                key={current.id}
                pairs={current.options as MatchPair[]}
                disabled={status !== "idle"}
                onMistake={handleMatchMistake}
                onComplete={handleMatchComplete}
              />
            ) : isWordExercise(current) ? (
              <ChoiceExercise
                options={current.options}
                selected={selected}
                disabled={status !== "idle"}
                onSelect={setSelected}
              />
            ) : null}
          </div>
        ) : null}
      </main>

      <footer
        className={`border-t-2 px-4 py-4 sm:px-6 ${
          status === "correct"
            ? "border-[#d7ffb8] bg-[#d7ffb8]"
            : status === "wrong"
              ? "border-[#ffd0d2] bg-[#ffdfe0]"
              : "border-[#e5e5e5] bg-white"
        }`}
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-h-5">
            {status === "correct" ? (
              <div className="flex items-center gap-2 text-[#58a700]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#58cc02] text-white">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <p className="text-lg font-extrabold" aria-live="polite">
                  Nice work!
                </p>
              </div>
            ) : null}

            {status === "wrong" && current ? (
              <div className="text-[#ea2b2b]" aria-live="polite">
                <p className="text-lg font-extrabold">Not quite!</p>
                <p className="text-sm font-bold">
                  {current.answer ? (
                    <>
                      Correct answer:{" "}
                      <span className="text-[#3c3c3c]">
                        {current.answer.split("|")[0]}
                      </span>
                    </>
                  ) : (
                    "Match all of the pairs to finish this exercise."
                  )}
                </p>
              </div>
            ) : null}
          </div>

          {status === "idle" ? (
            <div className="flex w-full gap-2 sm:w-auto">
              <button
                type="button"
                onClick={handleSkip}
                className="duo-btn duo-btn-lg duo-btn-white flex-1 text-[#777777] sm:w-auto sm:min-w-[120px] sm:flex-none"
              >
                Skip
              </button>
              <button
                type="button"
                disabled={!canCheck}
                onClick={handleCheck}
                className={`duo-btn duo-btn-lg flex-1 sm:w-auto sm:min-w-[180px] sm:flex-none ${
                  canCheck
                    ? "duo-btn-green"
                    : "cursor-not-allowed bg-[#e5e5e5] text-[#afafaf] shadow-none"
                }`}
              >
                Check
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleContinue}
              className={`duo-btn duo-btn-lg sm:w-auto sm:min-w-[180px] ${
                status === "wrong"
                  ? "bg-[#ff4b4b] text-white shadow-[0_4px_0_#ea2b2b]"
                  : "duo-btn-green"
              }`}
            >
              Continue
            </button>
          )}
        </div>
      </footer>

      {outOfHearts ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#ffdfe0]">
              <HeartIcon className="h-9 w-9 text-[#ff4b4b]" />
            </div>
            <h2 className="mt-4 text-2xl font-extrabold text-[#3c3c3c]">
              You ran out of hearts!
            </h2>
            <p className="mt-2 text-sm font-semibold text-[#777777]">
              Refill with {state?.settings.refillCost ?? 100} gems, or come back
              later when your hearts have regenerated.
            </p>

            {refillError ? (
              <p className="mt-3 text-xs font-bold text-[#ea2b2b]">
                {refillError}
              </p>
            ) : null}

            <button
              type="button"
              onClick={handleRefill}
              disabled={refilling}
              className="duo-btn duo-btn-green duo-btn-lg mt-5"
            >
              {refilling
                ? "Refilling…"
                : `Refill for ${state?.settings.refillCost ?? 100} gems`}
            </button>

            <button
              type="button"
              onClick={() => router.push("/learn")}
              className="mx-auto mt-4 block cursor-pointer text-xs font-extrabold uppercase tracking-wide text-[#afafaf] transition-colors hover:text-[#777777]"
            >
              End session
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
