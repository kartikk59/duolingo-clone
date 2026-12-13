"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { clearToken, getToken } from "../lib/api";

function Toggle({
  enabled,
  onToggle,
  disabled,
}: {
  enabled: boolean;
  onToggle: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      disabled={disabled}
      onClick={onToggle}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
        disabled
          ? "cursor-not-allowed bg-[#e5e5e5]"
          : enabled
            ? "cursor-pointer bg-[#58cc02]"
            : "cursor-pointer bg-[#e5e5e5]"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
          enabled ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);
  const [sound, setSound] = useState(true);
  const [motivation, setMotivation] = useState(true);
  const [animations, setAnimations] = useState(true);

  useEffect(() => {
    setLoggedIn(Boolean(getToken()));
  }, []);

  function handleLogout() {
    clearToken();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />

      <main className="mx-auto w-full max-w-xl flex-1 px-4 pb-16 pt-2 sm:px-6 sm:pt-6">
        <h1 className="text-center text-2xl font-extrabold text-[#3c3c3c]">
          Settings
        </h1>

        <section className="mt-6 rounded-2xl border-2 border-[#e5e5e5] p-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#afafaf]">
            Account
          </h2>

          <div className="mt-3 space-y-2">
            <Link
              href="/profile"
              className="flex items-center justify-between rounded-xl bg-[#f7f7f7] px-4 py-3 text-sm font-extrabold text-[#3c3c3c] transition-colors hover:bg-[#f0f0f0]"
            >
              My profile
              <span className="text-[#afafaf]">›</span>
            </Link>
            <Link
              href="/leaderboard"
              className="flex items-center justify-between rounded-xl bg-[#f7f7f7] px-4 py-3 text-sm font-extrabold text-[#3c3c3c] transition-colors hover:bg-[#f0f0f0]"
            >
              Leaderboard
              <span className="text-[#afafaf]">›</span>
            </Link>
            <Link
              href="/shop"
              className="flex items-center justify-between rounded-xl bg-[#f7f7f7] px-4 py-3 text-sm font-extrabold text-[#3c3c3c] transition-colors hover:bg-[#f0f0f0]"
            >
              Shop
              <span className="text-[#afafaf]">›</span>
            </Link>
          </div>

          <div className="mt-4 flex gap-2">
            {loggedIn ? (
              <button
                type="button"
                onClick={handleLogout}
                className="duo-btn duo-btn-white w-full"
              >
                Log out
              </button>
            ) : (
              <>
                <Link href="/signup" className="duo-btn duo-btn-green w-full">
                  Sign up
                </Link>
                <Link href="/login" className="duo-btn duo-btn-blue w-full">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </section>

        <section className="mt-4 rounded-2xl border-2 border-[#e5e5e5] p-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#afafaf]">
            Preferences
          </h2>

          <div className="mt-3 space-y-1">
            <div className="flex items-center justify-between gap-4 rounded-xl px-1 py-3">
              <div>
                <p className="text-sm font-extrabold text-[#3c3c3c]">
                  Sound effects
                </p>
                <p className="text-xs font-semibold text-[#777777]">
                  Play sounds during lessons
                </p>
              </div>
              <Toggle enabled={sound} onToggle={() => setSound((v) => !v)} />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl px-1 py-3">
              <div>
                <p className="text-sm font-extrabold text-[#3c3c3c]">
                  Motivational messages
                </p>
                <p className="text-xs font-semibold text-[#777777]">
                  Let Duo cheer you on
                </p>
              </div>
              <Toggle
                enabled={motivation}
                onToggle={() => setMotivation((v) => !v)}
              />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl px-1 py-3 opacity-60">
              <div>
                <p className="text-sm font-extrabold text-[#3c3c3c]">
                  Dark mode
                </p>
                <p className="text-xs font-semibold text-[#777777]">
                  Coming soon
                </p>
              </div>
              <Toggle enabled={false} onToggle={() => {}} disabled />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl px-1 py-3">
              <div>
                <p className="text-sm font-extrabold text-[#3c3c3c]">
                  Lesson animations
                </p>
                <p className="text-xs font-semibold text-[#777777]">
                  Show playful mascot animations
                </p>
              </div>
              <Toggle
                enabled={animations}
                onToggle={() => setAnimations((v) => !v)}
              />
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border-2 border-[#e5e5e5] p-5">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#afafaf]">
            About
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#777777]">
            This is a Duolingo-inspired learning demo. Course content, XP,
            hearts and streaks are stored in a local SQLite database.
          </p>
          <p className="mt-2 text-xs font-bold text-[#afafaf]">
            Duolingo Clone · v1.0
          </p>
        </section>

        <div className="mt-6 flex justify-center">
          <Link href="/learn" className="duo-btn duo-btn-green">
            Back to learning
          </Link>
        </div>
      </main>
    </div>
  );
}
