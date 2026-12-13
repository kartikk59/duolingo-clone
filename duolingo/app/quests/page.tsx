"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LoadingScreen } from "../components/LoadingScreen";
import { Sidebar } from "../components/learn/Sidebar";
import { TopStats } from "../components/learn/TopStats";
import {
  BookIcon,
  ChestIcon,
  CheckIcon,
  FlameIcon,
  GemIcon,
  LightningIcon,
  StarIcon,
} from "../components/learn/icons";
import { apiGet, type StatePayload } from "../lib/api";

type Quest = {
  id: string;
  title: string;
  icon: React.ReactNode;
  progress: number;
  target: number;
  reward: number;
};

function questsFor(state: StatePayload): Quest[] {
  const { user } = state;

  return [
    {
      id: "earn-xp",
      title: "Earn 10 XP today",
      icon: <LightningIcon className="h-9 w-9" />,
      progress: Math.min(user.dailyXp, 10),
      target: 10,
      reward: 10,
    },
    {
      id: "earn-more-xp",
      title: "Earn 30 XP today",
      icon: <StarIcon className="h-8 w-8 text-[#ffc800]" />,
      progress: Math.min(user.dailyXp, 30),
      target: 30,
      reward: 20,
    },
    {
      id: "complete-lessons",
      title: "Complete 2 lessons",
      icon: <BookIcon className="h-8 w-8 text-[#1cb0f6]" />,
      progress: Math.min(user.lessonsCompleted, 2),
      target: 2,
      reward: 20,
    },
    {
      id: "streak",
      title: "Reach a 3 day streak",
      icon: <FlameIcon className="h-9 w-9" />,
      progress: Math.min(user.streak, 3),
      target: 3,
      reward: 30,
    },
  ];
}

function ProgressBar({
  progress,
  target,
  tone = "gold",
}: {
  progress: number;
  target: number;
  tone?: "gold" | "white";
}) {
  const percent = target === 0 ? 0 : Math.min(100, (progress / target) * 100);

  return (
    <div
      className={`h-4 overflow-hidden rounded-full ${
        tone === "white" ? "bg-white/30" : "bg-[#e5e5e5]"
      }`}
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${
          tone === "white" ? "bg-white" : "bg-[#ffc800]"
        }`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export default function QuestsPage() {
  const [state, setState] = useState<StatePayload | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    apiGet<StatePayload>("/api/state")
      .then((payload) => {
        if (active) setState(payload);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <div className="flex min-h-screen bg-white text-[#3c3c3c]">
        <Sidebar />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 pb-16 text-center">
          <p className="text-xl font-extrabold">Could not load your quests</p>
          <p className="max-w-sm text-sm font-semibold text-[#777777]">
            Make sure the backend is running on port 8000 and try again.
          </p>
          <Link href="/learn" className="duo-btn duo-btn-green">
            Back to learn
          </Link>
        </div>
      </div>
    );
  }

  if (!state) {
    return (
      <div className="flex min-h-screen bg-white">
        <Sidebar />
        <div className="flex flex-1 items-center justify-center">
          <LoadingScreen message="Loading your quests..." />
        </div>
      </div>
    );
  }

  const { user } = state;
  const quests = questsFor(state);
  const completedCount = quests.filter(
    (quest) => quest.progress >= quest.target,
  ).length;

  const month = new Date().toLocaleString("en-US", { month: "long" });
  const monthlyTarget = 100;
  const monthlyProgress = Math.min(user.xp, monthlyTarget);

  return (
    <div className="flex min-h-screen bg-white text-[#3c3c3c]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <TopStats user={user} />

        <main className="mx-auto w-full max-w-2xl px-4 pb-20 pt-2 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold sm:text-3xl">Quests</h1>
              <p className="mt-1 text-sm font-semibold text-[#777777]">
                Complete quests to earn gems. New quests every day!
              </p>
            </div>

            <div className="flex flex-col items-center rounded-2xl border-2 border-[#e5e5e5] px-3 py-2 sm:px-4">
              <ChestIcon
                unlocked={completedCount >= quests.length}
                className="h-9 w-9 sm:h-10 sm:w-10"
              />
              <span className="mt-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#afafaf]">
                {completedCount}/{quests.length}
              </span>
            </div>
          </div>

          <section className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#ce82ff] via-[#a560e8] to-[#1cb0f6] p-4 text-white shadow-[0_6px_0_rgba(0,0,0,0.12)] sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/20 ring-4 ring-white/20 sm:h-16 sm:w-16">
                <StarIcon className="h-8 w-8 text-white sm:h-9 sm:w-9" />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-white/80">
                  Monthly Challenge
                </p>
                <h2 className="mt-0.5 text-xl font-extrabold">
                  {month} Challenge
                </h2>
                <p className="text-sm font-semibold text-white/85">
                  Earn {monthlyTarget} XP this month
                </p>
              </div>

              <span className="hidden shrink-0 flex-col items-center sm:flex">
                <ChestIcon
                  unlocked={monthlyProgress >= monthlyTarget}
                  className="h-12 w-12"
                />
                <span className="mt-1 flex items-center gap-1 text-xs font-extrabold">
                  <GemIcon className="h-4 w-4" />
                  100
                </span>
              </span>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs font-extrabold">
                <span>
                  {monthlyProgress} / {monthlyTarget} XP
                </span>
                <span className="flex items-center gap-1">
                  <GemIcon className="h-4 w-4" />
                  100 gem reward
                </span>
              </div>
              <ProgressBar
                progress={monthlyProgress}
                target={monthlyTarget}
                tone="white"
              />
            </div>
          </section>

          <section className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold">Daily Quests</h2>
              <span className="rounded-full bg-[#f5ffe8] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#58a700]">
                Resets daily
              </span>
            </div>

            <ul className="mt-3 flex flex-col gap-3">
              {quests.map((quest) => {
                const done = quest.progress >= quest.target;

                return (
                  <li
                    key={quest.id}
                    className={`rounded-2xl border-2 p-4 transition-colors ${
                      done
                        ? "border-[#d7ffb8] bg-[#f5ffe8]"
                        : "border-[#e5e5e5] bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full sm:h-14 sm:w-14 ${
                          done ? "bg-white" : "bg-[#f7f7f7]"
                        }`}
                      >
                        {done ? (
                          <CheckIcon className="h-8 w-8 text-[#58cc02]" />
                        ) : (
                          quest.icon
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="truncate text-sm font-extrabold">
                            {quest.title}
                          </p>
                          <span
                            className={`shrink-0 text-xs font-extrabold ${
                              done ? "text-[#58a700]" : "text-[#afafaf]"
                            }`}
                          >
                            {quest.progress}/{quest.target}
                          </span>
                        </div>

                        <div className="mt-2">
                          <ProgressBar
                            progress={quest.progress}
                            target={quest.target}
                          />
                        </div>
                      </div>

                      <span className="flex shrink-0 flex-col items-center">
                        <ChestIcon
                          unlocked={done}
                          className="h-8 w-8 sm:h-9 sm:w-9"
                        />
                        <span className="mt-0.5 flex items-center gap-0.5 text-[10px] font-extrabold text-[#afafaf]">
                          <GemIcon className="h-3 w-3" />+{quest.reward}
                        </span>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="mt-6 rounded-2xl border-2 border-[#e5e5e5] bg-[#fafafa] p-4">
            <p className="text-sm font-extrabold text-[#3c3c3c]">
              How quests work
            </p>
            <p className="mt-1 text-sm font-semibold leading-snug text-[#777777]">
              Finish lessons and practice to make progress. Completed quests
              reward gems automatically, and daily quests start fresh at
              midnight. Your monthly challenge keeps counting all month long.
            </p>
          </section>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/learn" className="duo-btn duo-btn-green">
              Start a lesson
            </Link>
            <Link href="/shop" className="duo-btn duo-btn-white">
              Visit shop
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
