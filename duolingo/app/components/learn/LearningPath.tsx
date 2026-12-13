"use client";

import { useState, type ReactNode } from "react";
import type { Unit } from "../../lib/api";
import { DuoLottie } from "../DuoLottie";
import { ChestIcon, TrophyIcon } from "./icons";
import { GuidebookModal } from "./GuidebookModal";
import { LessonNode } from "./LessonNode";
import { UnitBanner } from "./UnitBanner";

const NODE_OFFSETS = [0, 56, 30, -30, -56, 0];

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
                />
              ),
            });
          }

          // Insert chest between lesson 2 and 3, trophy at the end.
          if (unit.lessons.length >= 3) {
            nodes.splice(2, 0, {
              key: `chest-${unit.id}`,
              render: () => (
                <div
                  title={
                    chestUnlocked
                      ? "Bonus chest"
                      : "Complete lessons to unlock"
                  }
                >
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
              <div
                title={
                  allDone
                    ? "Unit complete!"
                    : "Complete the unit to earn this trophy"
                }
              >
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
                  const offset = NODE_OFFSETS[index % NODE_OFFSETS.length] ?? 0;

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
        <GuidebookModal
          unit={guidebookUnit}
          onClose={() => setGuidebookUnit(null)}
        />
      ) : null}
    </>
  );
}
