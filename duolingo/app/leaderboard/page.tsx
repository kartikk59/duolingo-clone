"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LoadingScreen } from "../components/LoadingScreen";
import { Sidebar } from "../components/learn/Sidebar";
import { TopStats } from "../components/learn/TopStats";
import { FlameIcon, TrophyIcon } from "../components/learn/icons";
import {
  apiGet,
  type LeaderboardPayload,
  type StatePayload,
} from "../lib/api";

export default function LeaderboardPage() {
  const [data, setData] = useState<LeaderboardPayload | null>(null);
  const [state, setState] = useState<StatePayload | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.all([
      apiGet<LeaderboardPayload>("/api/leaderboard"),
      apiGet<StatePayload>("/api/state"),
    ])
      .then(([leaderboard, nextState]) => {
        if (!active) return;
        setData(leaderboard);
        setState(nextState);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-white text-[#3c3c3c]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        {state ? <TopStats user={state.user} /> : null}

        {error ? (
          <div className="flex flex-col items-center justify-center gap-4 px-6 pb-16 pt-20 text-center">
            <p className="text-xl font-extrabold">
              Could not load the leaderboard
            </p>
            <p className="max-w-sm text-sm font-semibold text-[#777777]">
              Make sure the backend is running on port 8000 and try again.
            </p>
            <Link href="/learn" className="duo-btn duo-btn-green">
              Back to learn
            </Link>
          </div>
        ) : !data || !state ? (
          <LoadingScreen fullScreen message="Opening your league..." />
        ) : (
          <main className="mx-auto w-full max-w-xl px-4 pb-16 pt-2 sm:px-6 sm:pt-6">
            <div className="rounded-3xl border-2 border-[#e5e5e5] bg-gradient-to-b from-[#ddf4ff] to-white p-5 text-center shadow-[0_4px_0_#e5e5e5] sm:p-6">
              <TrophyIcon unlocked className="mx-auto h-16 w-16" />
              <h1 className="mt-3 text-2xl font-extrabold">
                {data.league}
              </h1>
              <p className="mt-1 text-sm font-semibold text-[#777777]">
                Top learners this week
              </p>
              {data.rank ? (
                <p className="mt-3 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-[#1cb0f6]">
                  Your rank: #{data.rank} of {data.totalPlayers}
                </p>
              ) : null}
            </div>

            <ul className="mt-5 overflow-hidden rounded-2xl border-2 border-[#e5e5e5]">
              {data.entries.map((entry) => (
                <li
                  key={entry.id}
                  className={`flex items-center gap-3 border-b-2 border-[#f0f0f0] px-4 py-3 last:border-b-0 ${
                    entry.isCurrent ? "bg-[#f5ffe8]" : "bg-white"
                  }`}
                >
                  <span
                    className={`w-7 text-center text-sm font-extrabold ${
                      entry.rank <= 3 ? "text-[#ff9600]" : "text-[#afafaf]"
                    }`}
                  >
                    {entry.rank}
                  </span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ddf4ff] text-base font-extrabold text-[#1cb0f6]">
                    {entry.name.charAt(0).toUpperCase()}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-extrabold">
                      {entry.name}
                      {entry.isCurrent ? " (you)" : ""}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-[#ff9600]">
                      <FlameIcon className="h-3.5 w-3.5" />
                      {entry.streak} day streak
                    </span>
                  </span>

                  <span className="text-sm font-extrabold">
                    {entry.xp} XP
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex justify-center gap-3">
              <Link href="/learn" className="duo-btn duo-btn-green">
                Continue learning
              </Link>
              <Link href="/profile" className="duo-btn duo-btn-white">
                My profile
              </Link>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
