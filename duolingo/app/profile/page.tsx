"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Flag } from "../components/Flag";
import { LoadingScreen } from "../components/LoadingScreen";
import { Sidebar } from "../components/learn/Sidebar";
import { TopStats } from "../components/learn/TopStats";
import {
  CrownIcon,
  FlameIcon,
  LightningIcon,
  ShieldIcon,
} from "../components/learn/icons";
import {
  apiGet,
  apiPost,
  clearToken,
  getToken,
  type StatePayload,
} from "../lib/api";

type Achievement = {
  title: string;
  description: string;
  emoji: string;
  earned: (state: StatePayload) => boolean;
};

const achievements: Achievement[] = [
  {
    title: "First Steps",
    description: "Complete your first lesson",
    emoji: "🦉",
    earned: (state) => state.user.lessonsCompleted >= 1,
  },
  {
    title: "On Fire",
    description: "Reach a 3 day streak",
    emoji: "🔥",
    earned: (state) => state.user.streak >= 3,
  },
  {
    title: "Conversationalist",
    description: "Earn 100 XP",
    emoji: "💬",
    earned: (state) => state.user.xp >= 100,
  },
  {
    title: "Unit Explorer",
    description: "Complete 4 lessons",
    emoji: "🗺️",
    earned: (state) => state.user.lessonsCompleted >= 4,
  },
  {
    title: "Scholar",
    description: "Earn 500 XP",
    emoji: "🎓",
    earned: (state) => state.user.xp >= 500,
  },
  {
    title: "Heart Saver",
    description: "Keep your hearts in a lesson",
    emoji: "💚",
    earned: (state) => state.user.lessonsCompleted >= 1,
  },
];

function joinedLabel(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "recently";
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export default function ProfilePage() {
  const router = useRouter();
  const [state, setState] = useState<StatePayload | null>(null);
  const [error, setError] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [showAllAchievements, setShowAllAchievements] = useState(false);

  useEffect(() => {
    setLoggedIn(Boolean(getToken()));
  }, []);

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

  async function handleReset() {
    if (!window.confirm("Reset XP, hearts, streak and lesson progress?")) return;

    try {
      const payload = await apiPost<StatePayload>("/api/reset");
      setState(payload);
    } catch {
      setError(true);
    }
  }

  function handleLogout() {
    clearToken();
    router.push("/");
    router.refresh();
  }

  if (error) {
    return (
      <div className="flex min-h-screen bg-white text-[#3c3c3c]">
        <Sidebar />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 pb-16 text-center">
          <p className="text-xl font-extrabold">Could not load your profile</p>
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
          <LoadingScreen message="Loading profile..." />
        </div>
      </div>
    );
  }

  const user = state.user;
  const earned = achievements.filter((achievement) =>
    achievement.earned(state),
  ).length;
  const visibleAchievements = showAllAchievements
    ? achievements
    : achievements.slice(0, 4);

  const stats = [
    {
      label: "Day streak",
      value: user.streak,
      icon: <FlameIcon className="h-6 w-6 text-[#ff9600]" />,
    },
    {
      label: "Total XP",
      value: user.xp,
      icon: <LightningIcon className="h-6 w-6" />,
    },
    {
      label: "Current league",
      value: user.league,
      icon: <ShieldIcon className="h-6 w-6 text-[#ffc800]" />,
    },
    {
      label: "Top 3 finishes",
      value: user.top3Finishes,
      icon: <CrownIcon className="h-6 w-6" />,
    },
  ];

  return (
    <div className="flex min-h-screen bg-white text-[#3c3c3c]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <TopStats user={user} />

        <main className="mx-auto w-full max-w-3xl px-4 pb-20 pt-2 sm:px-6">
          <section className="rounded-3xl border-2 border-[#e5e5e5] bg-white p-5 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#ddf4ff] text-2xl font-extrabold text-[#1cb0f6] sm:h-20 sm:w-20 sm:text-3xl">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h1 className="truncate text-2xl font-extrabold sm:text-3xl">
                    {user.name}
                  </h1>
                  <p className="mt-0.5 truncate text-sm font-semibold text-[#777777]">
                    {user.email ?? "Guest learner"}
                  </p>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-wide text-[#afafaf]">
                    Joined {joinedLabel(user.joinedAt)}
                  </p>

                  <div className="mt-2 flex items-center gap-4 text-sm font-extrabold text-[#1cb0f6]">
                    <span>0 Following</span>
                    <span>0 Followers</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                <Flag code="es" shape="tile" className="h-8 w-8" />

                {loggedIn ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="cursor-pointer rounded-xl border-2 border-[#e5e5e5] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-[#777777] transition-colors hover:bg-[#f7f7f7]"
                  >
                    Log out
                  </button>
                ) : null}
              </div>
            </div>

            {user.isGuest ? (
              <div className="mt-5 rounded-2xl border-2 border-[#ffd98a] bg-[#fff8e6] p-4">
                <p className="text-sm font-bold text-[#a26a00]">
                  You’re practicing as a guest. Sign in to save your XP, hearts,
                  streak and lessons to your account.
                </p>
                <div className="mt-3 flex gap-2">
                  <Link href="/signup" className="duo-btn duo-btn-green">
                    Sign up
                  </Link>
                  <Link href="/login" className="duo-btn duo-btn-blue">
                    Sign in
                  </Link>
                </div>
              </div>
            ) : (
              <p className="mt-5 rounded-2xl bg-[#f5ffe8] px-4 py-3 text-xs font-extrabold uppercase tracking-wide text-[#58a700]">
                Progress is saved to your account
              </p>
            )}
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-extrabold">Statistics</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {stats.map((stat) => {
                const empty =
                  stat.value === 0 ||
                  (typeof stat.value === "string" && stat.value.length === 0);

                return (
                  <div
                    key={stat.label}
                    className="flex items-center gap-3 rounded-2xl border-2 border-[#e5e5e5] bg-white px-4 py-3 sm:gap-4 sm:px-5 sm:py-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f7f7f7] sm:h-12 sm:w-12">
                      {stat.icon}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-xl font-extrabold ${
                          empty ? "text-[#afafaf]" : "text-[#3c3c3c]"
                        }`}
                      >
                        {stat.value}
                      </p>
                      <p className="text-xs font-semibold text-[#afafaf]">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold">Achievements</h2>
              <button
                type="button"
                onClick={() => setShowAllAchievements((value) => !value)}
                className="cursor-pointer text-xs font-extrabold uppercase tracking-wide text-[#1cb0f6] hover:underline"
              >
                {showAllAchievements ? "Show less" : "View all"}
              </button>
            </div>

            <p className="mt-1 text-sm font-semibold text-[#777777]">
              {earned} of {achievements.length} earned
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {visibleAchievements.map((achievement) => {
                const isEarned = achievement.earned(state);

                return (
                  <div
                    key={achievement.title}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 ${
                      isEarned
                        ? "border-[#d7ffb8] bg-[#f5ffe8]"
                        : "border-[#f0f0f0] bg-[#fafafa] opacity-60"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl ${
                        isEarned ? "bg-white" : "bg-[#e5e5e5] grayscale"
                      }`}
                    >
                      {achievement.emoji}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-extrabold text-[#3c3c3c]">
                        {achievement.title}
                      </span>
                      <span className="block text-xs font-semibold text-[#777777]">
                        {achievement.description}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/learn" className="duo-btn duo-btn-green">
              Continue learning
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
