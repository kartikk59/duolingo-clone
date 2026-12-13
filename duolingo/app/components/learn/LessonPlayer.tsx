"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  apiGet,
  apiPost,
  type LessonPayload,
  type MatchPair,
  type StatePayload,
} from "../../lib/api";
import { playCorrect, playWrong } from "../../lib/sounds";
import { LoadingScreen } from "../LoadingScreen";
import { HeartsModal } from "./HeartsModal";
import { LessonComplete } from "./LessonComplete";
import { LessonFooter } from "./LessonFooter";
import { ChoiceExercise } from "./exercises/ChoiceExercise";
import { MatchExercise } from "./exercises/MatchExercise";
import { WordBankExercise } from "./exercises/WordBankExercise";
import {
  isCorrectAnswer,
  isWordExercise,
  type Status,
} from "./exercises/utils";
import { HeartIcon, XIcon } from "./icons";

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
      <LessonComplete
        earned={earned}
        totalXp={result ? result.user.xp : null}
        accuracy={accuracy}
        hearts={hearts}
        isSuper={Boolean(state?.user.super)}
        offlineFinish={offlineFinish}
        onContinue={() => router.push("/learn")}
      />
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

      <LessonFooter
        status={status}
        answer={current?.answer ?? null}
        canCheck={canCheck}
        onSkip={handleSkip}
        onCheck={handleCheck}
        onContinue={handleContinue}
      />

      {outOfHearts ? (
        <HeartsModal
          refillCost={state?.settings.refillCost ?? 100}
          refillError={refillError}
          refilling={refilling}
          onRefill={handleRefill}
          onEnd={() => router.push("/learn")}
        />
      ) : null}
    </div>
  );
}
