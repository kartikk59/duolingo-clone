"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { Lesson, Unit } from "../../lib/api";
import { DuoLottie } from "../DuoLottie";
import {
  BookIcon,
  CheckIcon,
  ChestIcon,
  CrownIcon,
  StarIcon,
  TrophyIcon,
  XIcon,
} from "./icons";

const NODE_OFFSETS = [0, 56, 30, -30, -56, 0];

const GUIDEBOOK_TIPS: Record<number, string[]> = {
  1: ["Un café, por favor.", "La cuenta, por favor.", "¿Cuánto cuesta?", "Buenos días.", "Muchas gracias."],
  2: ["¿Dónde está la estación?", "Todo recto.", "Hace sol.", "Tomo el autobús.", "La ciudad es grande."],
  3: ["Esta es mi familia.", "Tengo veinte años.", "Mi hermana es inteligente.", "Somos una familia.", "¿Cuántos años tienes?"],
};

function UnitBanner({
  unit,
  onGuidebook,
}: {
  unit: Unit;
  onGuidebook: () => void;
}) {
  return (
    <div
      className="flex items-center justify-between gap-3 rounded-2xl px-4 py-4 text-white shadow-[0_4px_0_rgba(0,0,0,0.12)] sm:px-5"
      style={{ backgroundColor: unit.color }}
    >
      <div className="min-w-0">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.8px] text-white/80 sm:text-xs">
          Section {unit.section}, Unit {unit.unitNumber}
        </p>
        <h2 className="mt-1 truncate text-lg font-extrabold sm:text-xl">
          {unit.title}
        </h2>
      </div>

      <button
        type="button"
        onClick={onGuidebook}
        className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border-2 border-black/15 bg-white/10 px-3 py-2 text-[11px] font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-white/20 sm:px-4 sm:text-xs"
      >
        <BookIcon className="h-5 w-5" />
        Guidebook
      </button>
    </div>
  );
}

function LessonNode({
  lesson,
  unit,
  lessonIndex,
  state,
  offset,
}: {
  lesson: Lesson;
  unit: Unit;
  lessonIndex: number;
  state: "locked" | "current" | "completed";
  offset: number;
}) {
  const wrapperStyle = { transform: `translateX(${offset}px)` };

  if (state === "completed") {
    return (
      <div style={wrapperStyle} className="group relative">
        <Link
          href={`/learn/lesson/${lesson.id}`}
          aria-label={`Redo ${lesson.title}, earn ${lesson.xpReward} XP`}
          className="pointer-events-none absolute bottom-full left-1/2 z-20 w-[210px] -translate-x-1/2 rounded-2xl border-2 border-[#e5e5e5] bg-white p-2.5 text-center opacity-0 shadow-[0_3px_0_#e5e5e5] transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100"
        >
          <span className="block truncate text-[10px] font-extrabold uppercase tracking-wide text-[#afafaf]">
            Lesson {lessonIndex + 1} · Redo lesson
          </span>
          <span className="mt-1 flex items-center justify-center rounded-xl bg-[#f5ffe8] px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#58a700]">
            Practice +{lesson.xpReward} XP
          </span>
          <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#e5e5e5] bg-white" />
        </Link>

        <Link
          href={`/learn/lesson/${lesson.id}`}
          aria-label={`Practice ${lesson.title}`}
          title={`Practice ${lesson.title} · +${lesson.xpReward} XP`}
          className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#58cc02] shadow-[0_6px_0_#58a700] transition-transform hover:brightness-105 active:translate-y-1 active:shadow-none sm:h-[74px] sm:w-[74px]"
        >
          <CheckIcon className="h-8 w-8 text-white sm:h-9 sm:w-9" />
        </Link>
        <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#e5e5e5] bg-white shadow-sm">
          <CrownIcon className="h-4 w-4" />
        </span>
      </div>
    );
  }

  if (state === "current") {
    return (
      <div style={wrapperStyle} className="group relative mt-10">
        <Link
          href={`/learn/lesson/${lesson.id}`}
          aria-label={`Start ${lesson.title}, earn ${lesson.xpReward} XP`}
          className="pointer-events-none absolute bottom-full left-1/2 z-20 w-[232px] -translate-x-1/2 rounded-2xl bg-[#58cc02] p-4 text-left opacity-0 shadow-[0_4px_0_#58a700] transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 sm:w-[270px]"
        >
          <span className="block truncate text-sm font-extrabold text-white">
            {unit.title}
          </span>
          <span className="mt-0.5 block text-xs font-bold text-white/85">
            Lesson {lessonIndex + 1} of {unit.lessons.length}
          </span>
          <span className="mt-3 flex items-center justify-center rounded-xl bg-white px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-[#58cc02]">
            Start +{lesson.xpReward} XP
          </span>
          <span className="absolute -bottom-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 bg-[#58cc02]" />
        </Link>

        <span className="absolute -inset-2 rounded-full bg-[#d7ffb8]" />

        <Link
          href={`/learn/lesson/${lesson.id}`}
          aria-label={`Start ${lesson.title}`}
          title={`Start ${lesson.title} · +${lesson.xpReward} XP`}
          className="relative flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#58cc02] shadow-[0_6px_0_#58a700] transition-transform hover:brightness-105 active:translate-y-1 active:shadow-none sm:h-[74px] sm:w-[74px]"
        >
          <StarIcon className="h-9 w-9 text-white sm:h-10 sm:w-10" />
        </Link>
      </div>
    );
  }

  return (
    <div style={wrapperStyle}>
      <button
        type="button"
        disabled
        aria-label={`${lesson.title} (locked)`}
        title="Complete previous lessons to unlock"
        className="flex h-[60px] w-[60px] cursor-not-allowed items-center justify-center rounded-full bg-[#e5e5e5] shadow-[0_6px_0_#d0d0d0] sm:h-[70px] sm:w-[70px]"
      >
        <StarIcon className="h-8 w-8 text-[#afafaf] sm:h-9 sm:w-9" />
      </button>
    </div>
  );
}

export function LearningPath({ units }: { units: Unit[] }) {
  const [guidebookUnit, setGuidebookUnit] = useState<Unit | null>(null);

  const unlocked: Record<number, boolean> = {};
  let previousDone = true;
  for (const unit of units) {
    for (const lesson of unit.lessons) {
      unlocked[lesson.id] = previousDone || lesson.completed;
      previousDone = previousDone && lesson.completed;
    }
  }

  return (
    <>
      <div className="flex flex-col gap-8">
        {units.map((unit, unitIndex) => {
          const second = unit.lessons[1];
          const allDone = unit.lessons.every((lesson) => lesson.completed);
          const chestUnlocked = Boolean(second?.completed);

          const nodes: {
            key: string;
            render: () => ReactNode;
          }[] = [];

          for (const [lessonIndex, lesson] of unit.lessons.entries()) {
            const state: "locked" | "current" | "completed" = lesson.completed
              ? "completed"
              : unlocked[lesson.id]
                ? "current"
                : "locked";

            nodes.push({
              key: `lesson-${lesson.id}`,
              render: () => (
                <LessonNode
                  lesson={lesson}
                  unit={unit}
                  lessonIndex={lessonIndex}
                  state={state}
                  offset={0}
                />
              ),
            });
          }

          // Insert chest between lesson 2 and 3, trophy at the end.
          if (unit.lessons.length >= 3) {
            nodes.splice(2, 0, {
              key: `chest-${unit.id}`,
              render: () => (
                <div title={chestUnlocked ? "Bonus chest" : "Complete lessons to unlock"}>
                  <ChestIcon
                    unlocked={chestUnlocked}
                    className="h-14 w-14 sm:h-16 sm:w-16"
                  />
                </div>
              ),
            });
          }

          nodes.push({
            key: `trophy-${unit.id}`,
            render: () => (
              <div title={allDone ? "Unit complete!" : "Complete the unit to earn this trophy"}>
                <TrophyIcon
                  unlocked={allDone}
                  className="h-14 w-14 sm:h-16 sm:w-16"
                />
              </div>
            ),
          });

          return (
            <section key={unit.id}>
              <UnitBanner
                unit={unit}
                onGuidebook={() => setGuidebookUnit(unit)}
              />

              <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center gap-4 px-2 pb-2 pt-9 sm:max-w-[420px] sm:gap-5">
                {unitIndex === 0 ? (
                  <div className="pointer-events-none absolute right-[-70px] top-[42%] hidden select-none md:block">
                    <DuoLottie className="duo-float h-[134px] w-[134px] drop-shadow-[0_10px_12px_rgba(88,204,2,0.18)] lg:h-[158px] lg:w-[158px]" />
                  </div>
                ) : null}

                {nodes.map((node, index) => {
                  const offset =
                    NODE_OFFSETS[index % NODE_OFFSETS.length] ?? 0;

                  return (
                    <div
                      key={node.key}
                      style={{ transform: `translateX(${offset}px)` }}
                      className="transition-transform"
                    >
                      {node.render()}
                    </div>
                  );
                })}
              </div>

              {unitIndex < units.length - 1 ? (
                <div className="my-2 h-px w-full bg-[#f0f0f0]" />
              ) : null}
            </section>
          );
        })}
      </div>

      {guidebookUnit ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${guidebookUnit.title} guidebook`}
          onClick={() => setGuidebookUnit(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#afafaf]">
                  Unit {guidebookUnit.unitNumber} · Guidebook
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#3c3c3c]">
                  {guidebookUnit.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close guidebook"
                onClick={() => setGuidebookUnit(null)}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#afafaf] transition-colors hover:bg-[#f7f7f7] hover:text-[#777777]"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm font-bold text-[#777777]">
              Key phrases in this unit
            </p>
            <ul className="mt-2 space-y-2">
              {(GUIDEBOOK_TIPS[guidebookUnit.unitNumber] ?? []).map((tip) => (
                <li
                  key={tip}
                  className="rounded-xl border-2 border-[#e5e5e5] bg-[#f7f7f7] px-3 py-2 text-sm font-bold text-[#3c3c3c]"
                >
                  {tip}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setGuidebookUnit(null)}
              className="duo-btn duo-btn-green duo-btn-lg mt-5"
            >
              Got it
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
