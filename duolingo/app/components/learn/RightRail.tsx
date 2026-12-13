"use client";

import Link from "next/link";
import type { User } from "../../lib/api";
import { ChestIcon, LightningIcon, ShieldIcon } from "./icons";

type RightRailProps = {
  user: User;
  completedCount: number;
  onReset: () => void;
};

export function RightRail({ user, completedCount, onReset }: RightRailProps) {
  const remaining = Math.max(0, 3 - completedCount);
  const goalProgress = Math.min(100, (user.dailyXp / user.dailyGoal) * 100);
  const goalDone = user.dailyXp >= user.dailyGoal;

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-2xl border-2 border-[#e5e5e5] p-5">
        <h2 className="text-lg font-extrabold text-[#3c3c3c]">
          {remaining === 0 ? "Leaderboards unlocked!" : "Unlock Leaderboards!"}
        </h2>

        <div className="mt-4 flex items-center gap-4">
          <ShieldIcon className="h-12 w-12 shrink-0 text-[#b8c8d0]" />
          <p className="text-sm font-semibold leading-snug text-[#777777]">
            {remaining === 0
              ? "You can now compete with other learners."
              : `Complete ${remaining} more lesson${
                  remaining === 1 ? "" : "s"
                } to start competing`}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border-2 border-[#e5e5e5] p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#3c3c3c]">Daily Quests</h2>
          <button
            type="button"
            title="All quests are coming soon"
            className="cursor-pointer text-[11px] font-extrabold uppercase tracking-wide text-[#1cb0f6]"
          >
            View all
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <LightningIcon className="h-9 w-9 shrink-0" />

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#3c3c3c]">Earn 10 XP</p>
            <div className="relative mt-2 h-4 overflow-hidden rounded-full bg-[#e5e5e5]">
              <div
                className="h-full rounded-full bg-[#58cc02] transition-all"
                style={{ width: `${goalProgress}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-[#777777]">
                {user.dailyXp} / {user.dailyGoal}
              </span>
            </div>
            {goalDone ? (
              <p className="mt-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#58a700]">
                Quest complete!
              </p>
            ) : null}
          </div>

          <ChestIcon unlocked={goalDone} className="h-9 w-9 shrink-0" />
        </div>
      </section>

      <section className="rounded-2xl border-2 border-[#e5e5e5] p-5">
        <h2 className="text-lg font-extrabold leading-snug text-[#3c3c3c]">
          {user.isGuest
            ? "Create a profile to save your progress!"
            : `Signed in as ${user.name}`}
        </h2>

        {user.isGuest ? (
          <>
            <Link
              href="/signup"
              className="duo-btn duo-btn-green duo-btn-lg mt-4"
            >
              Create a profile
            </Link>
            <Link
              href="/login"
              className="duo-btn duo-btn-blue duo-btn-lg mt-2.5"
            >
              Sign in
            </Link>
          </>
        ) : (
          <>
            <p className="mt-2 text-sm font-semibold text-[#777777]">
              XP, hearts, streak and lessons are saved to your account.
            </p>
            <Link
              href="/profile"
              className="duo-btn duo-btn-green duo-btn-lg mt-4"
            >
              View profile
            </Link>
          </>
        )}

        <p className="mt-4 text-center text-xs font-bold text-[#afafaf]">
          {user.xp} XP · {user.streak} day streak · {completedCount} lessons
        </p>

       
      </section>
    </div>
  );
}
