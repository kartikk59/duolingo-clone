"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { apiPost } from "../lib/api";
import { DuoLottie } from "./DuoLottie";

const levels = [
  { id: 1, label: "I'm new to Spanish" },
  { id: 2, label: "I know some common words" },
  { id: 3, label: "I can have basic conversations" },
  { id: 4, label: "I can talk about various topics" },
  { id: 5, label: "I can discuss complex topics" },
];

const paths = [
  {
    id: "scratch",
    title: "Start from scratch",
    description: "Take the easiest lesson of the Spanish course",
  },
  {
    id: "level",
    title: "Find my level",
    description: "Let Duo recommend where you should start learning",
  },
] as const;

type PathId = (typeof paths)[number]["id"];

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path
        d="m6 6 12 12M18 6 6 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SignalBars({ level }: { level: number }) {
  return (
    <span className="flex h-6 w-8 shrink-0 items-end gap-[3px]" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <span
          key={index}
          className="w-[4px] rounded-[1px]"
          style={{
            height: `${9 + index * 3}px`,
            backgroundColor: index < level ? "#1cb0f6" : "#e5e5e5",
          }}
        />
      ))}
    </span>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 40 40" className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" aria-hidden="true">
      <rect x="4" y="6" width="32" height="30" rx="3" fill="#e6a900" />
      <rect x="4" y="4" width="32" height="30" rx="3" fill="#ffc800" />
      <rect x="6" y="6" width="28" height="26" rx="2" fill="#ffc800" />
      <rect x="10" y="4" width="6" height="11" rx="1" fill="#ff4b4b" />
      <path d="M10 15h6l-3-3Z" fill="#ff4b4b" />
      <rect x="29" y="4" width="2.5" height="30" fill="#ffffff" opacity="0.9" />
      <text
        x="22"
        y="24"
        textAnchor="middle"
        fontSize="12"
        fontWeight="800"
        fill="#ffffff"
        fontFamily="inherit"
      >
        1
      </text>
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg viewBox="0 0 40 40" className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#1cb0f6" />
      <circle cx="20" cy="20" r="15" fill="#ffffff" />
      <circle cx="20" cy="20" r="11" fill="#ddf4ff" />
      <g transform="rotate(-45 20 20)">
        <path d="M20 8 24 20 20 32 16 20Z" fill="#ffffff" />
        <path d="M20 8 24 20H16Z" fill="#ff4b4b" />
      </g>
      <circle cx="20" cy="20" r="2" fill="#1cb0f6" />
    </svg>
  );
}

export function LevelPicker() {
  const router = useRouter();
  const [step, setStep] = useState<"level" | "path">("level");
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [selectedPath, setSelectedPath] = useState<PathId | null>(null);
  const [saving, setSaving] = useState(false);

  const canContinue =
    step === "level" ? selectedLevel !== null : selectedPath !== null;

  function handleContinue() {
    if (step === "level") {
      setStep("path");
      return;
    }

    setSaving(true);
    apiPost("/api/onboarding", {
      level: selectedLevel,
      start_path: selectedPath ?? "scratch",
    })
      .catch(() => {
        // The onboarding choice is optional; the course still works offline.
      })
      .finally(() => {
        router.push("/learn");
      });
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#3c3c3c]">
      <header className="flex items-center px-4 py-4 sm:px-8 sm:py-6">
        <Link
          href="/"
          aria-label="Close"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#afafaf] transition-colors hover:text-[#777777]"
        >
          <CloseIcon />
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pb-10 sm:px-6">
        <div className="mt-6 flex items-center gap-3 sm:mt-10 sm:gap-5">
          <DuoLottie className="h-24 w-24 shrink-0 sm:h-32 sm:w-32" />
          <div className="relative rounded-2xl border-2 border-[#e5e5e5] bg-white px-4 py-3 sm:px-5 sm:py-3.5">
            <p className="text-[15px] font-bold leading-snug text-[#3c3c3c] sm:text-lg">
              {step === "level"
                ? "How much Spanish do you know?"
                : "Now let’s find the best place to start!"}
            </p>
            <span className="absolute -left-[9px] top-1/2 h-4 w-4 -translate-y-1/2 rotate-45 border-b-2 border-l-2 border-[#e5e5e5] bg-white" />
          </div>
        </div>

        {step === "level" ? (
          <ul className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-3 sm:mt-14">
            {levels.map((level) => {
              const active = selectedLevel === level.id;

              return (
                <li key={level.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedLevel(level.id)}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 border-b-4 px-4 py-4 text-left transition-colors sm:px-5 sm:py-[18px] ${
                      active
                        ? "border-[#84d8ff] border-b-[#84d8ff] bg-[#ddf4ff]"
                        : "border-[#e5e5e5] border-b-[#e5e5e5] bg-white hover:bg-[#f7f7f7]"
                    }`}
                  >
                    <SignalBars level={level.id} />
                    <span
                      className={`text-[15px] font-extrabold sm:text-base ${
                        active ? "text-[#1899d6]" : "text-[#3c3c3c]"
                      }`}
                    >
                      {level.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-3 sm:mt-14">
            {paths.map((path) => {
              const active = selectedPath === path.id;

              return (
                <li key={path.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedPath(path.id)}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 border-b-4 px-4 py-5 text-left transition-colors sm:gap-5 sm:px-5 sm:py-6 ${
                      active
                        ? "border-[#84d8ff] border-b-[#84d8ff] bg-[#ddf4ff]"
                        : "border-[#e5e5e5] border-b-[#e5e5e5] bg-white hover:bg-[#f7f7f7]"
                    }`}
                  >
                    {path.id === "scratch" ? <BookIcon /> : <CompassIcon />}
                    <span className="flex flex-col gap-1">
                      <span
                        className={`text-[15px] font-extrabold sm:text-base ${
                          active ? "text-[#1899d6]" : "text-[#3c3c3c]"
                        }`}
                      >
                        {path.title}
                      </span>
                      <span className="text-[13px] font-semibold leading-snug text-[#777777] sm:text-[15px]">
                        {path.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      <footer className="border-t-2 border-[#e5e5e5] px-4 py-4 sm:px-8 sm:py-5">
        <div className="mx-auto flex w-full max-w-3xl justify-end">
          <button
            type="button"
            disabled={!canContinue || saving}
            onClick={handleContinue}
            className={`duo-btn duo-btn-lg w-full sm:w-auto sm:min-w-[200px] ${
              canContinue && !saving
                ? "duo-btn-green"
                : "cursor-not-allowed bg-[#e5e5e5] text-[#afafaf] shadow-none"
            }`}
          >
            {saving ? "Starting…" : "Continue"}
          </button>
        </div>
      </footer>
    </div>
  );
}
