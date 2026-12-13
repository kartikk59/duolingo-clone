import Link from "next/link";
import type { Lesson, Unit } from "../../lib/api";
import { CheckIcon, CrownIcon, StarIcon } from "./icons";

export function LessonNode({
  lesson,
  unit,
  lessonIndex,
  state,
}: {
  lesson: Lesson;
  unit: Unit;
  lessonIndex: number;
  state: "locked" | "current" | "completed";
}) {
  if (state === "completed") {
    return (
      <div className="group relative">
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
      <div className="group relative mt-10">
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
    <div>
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
