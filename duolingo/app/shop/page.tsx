"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LoadingScreen } from "../components/LoadingScreen";
import { Sidebar } from "../components/learn/Sidebar";
import { TopStats } from "../components/learn/TopStats";
import { GemIcon, HeartIcon } from "../components/learn/icons";
import { apiGet, apiPost, type StatePayload } from "../lib/api";

function InfinityHeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="super-heart" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#58cc02" />
          <stop offset="50%" stopColor="#1cb0f6" />
          <stop offset="100%" stopColor="#ce82ff" />
        </linearGradient>
      </defs>
      <path
        d="M24 42S8 32 8 20.5A8.5 8.5 0 0 1 24 15a8.5 8.5 0 0 1 16 5.5C40 32 24 42 24 42Z"
        fill="url(#super-heart)"
      />
      <path
        d="M17 24c0-3 4.5-3.4 5.6-.8 1.2 2.8 4.2 3 5.8.8 1.5-2.2 4.6-1.2 4.6 1.2 0 2.6-4.4 3.2-5.7.6-1.3-2.6-4.1-2.8-5.6-.6-1.6 2.1-4.7 1-4.7-1.2Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function StreakFreezeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 4 9 14v14c0 8 6.5 13.4 15 16 8.5-2.6 15-8 15-16V14Z" fill="#84d8ff" />
      <path d="M24 10 14 17v11c0 6 4.6 10 10 12 5.4-2 10-6 10-12V17Z" fill="#ddf4ff" />
      <path
        d="M24 15v18M16.5 19.2l15 9.6M31.5 19.2l-15 9.6"
        fill="none"
        stroke="#1cb0f6"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ShopRow({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-5">
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-base font-extrabold text-[#3c3c3c]">{title}</p>
          <p className="mt-0.5 max-w-md text-sm font-semibold leading-snug text-[#777777]">
            {description}
          </p>
        </div>
      </div>

      <div className="w-full shrink-0 sm:w-auto sm:pl-4">{action}</div>
    </div>
  );
}

function ShopButton({
  children,
  onClick,
  disabled,
  variant = "outline",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "outline" | "green" | "blue";
}) {
  const colors =
    variant === "green"
      ? "border-transparent bg-[#58cc02] text-white shadow-[0_4px_0_#58a700]"
      : variant === "blue"
        ? "border-transparent bg-[#1cb0f6] text-white shadow-[0_4px_0_#1899d6]"
        : "border-[#e5e5e5] bg-white text-[#1cb0f6] shadow-[0_2px_0_#e5e5e5]";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`w-full min-w-[132px] rounded-2xl border-2 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide transition-transform active:translate-y-0.5 active:shadow-none sm:w-auto ${
        disabled
          ? "cursor-default border-[#e5e5e5] bg-[#f7f7f7] text-[#afafaf] shadow-none"
          : `cursor-pointer ${colors}`
      }`}
    >
      {children}
    </button>
  );
}

export default function ShopPage() {
  const [state, setState] = useState<StatePayload | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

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

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  async function runAction(
    key: string,
    path: string,
    body: unknown,
    message: string,
  ) {
    setBusy(key);

    try {
      const payload = await apiPost<StatePayload>(path, body);
      setState(payload);
      setNotice(message);
    } catch (err) {
      setNotice(
        err instanceof Error ? err.message : "Something went wrong. Try again.",
      );
    } finally {
      setBusy(null);
    }
  }

  if (error) {
    return (
      <div className="flex min-h-screen bg-white text-[#3c3c3c]">
        <Sidebar />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 pb-16 text-center">
          <p className="text-xl font-extrabold">Could not open the shop</p>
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
          <LoadingScreen message="Opening the shop..." />
        </div>
      </div>
    );
  }

  const { user, settings } = state;
  const heartsFull = user.hearts >= settings.maxHearts;
  const gems = settings.gemsPerPurchase;
  const price = settings.gemPriceInr;

  return (
    <div className="flex min-h-screen bg-white text-[#3c3c3c]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <TopStats user={user} />

        <main className="mx-auto w-full max-w-3xl px-4 pb-20 pt-2 sm:px-6">
          <h1 className="text-2xl font-extrabold sm:text-3xl">Shop</h1>
          <p className="mt-1 text-sm font-semibold text-[#777777]">
            You have {user.gems} gems. Spend them on hearts, Super, and more.
          </p>

          <section className="mt-8">
            <h2 className="text-xl font-extrabold">Hearts</h2>
            <div className="mt-3 divide-y-2 divide-[#f0f0f0] overflow-hidden rounded-2xl border-2 border-[#e5e5e5]">
              <ShopRow
                icon={<HeartIcon className="h-14 w-14 text-[#ff4b4b]" />}
                title="Refill Hearts"
                description="Get full hearts so you can worry less about making mistakes in a lesson."
                action={
                  <ShopButton
                    variant="green"
                    disabled={heartsFull || busy !== null}
                    onClick={() =>
                      runAction(
                        "refill",
                        "/api/hearts/refill",
                        { cost: settings.refillCost },
                        "Hearts refilled!",
                      )
                    }
                  >
                    {heartsFull
                      ? "FULL"
                      : busy === "refill"
                        ? "Refilling..."
                        : `Refill · ${settings.refillCost} gems`}
                  </ShopButton>
                }
              />

              <ShopRow
                icon={<InfinityHeartIcon className="h-14 w-14" />}
                title="Unlimited Hearts"
                description="Never run out of hearts with Super!"
                action={
                  <ShopButton
                    variant="outline"
                    disabled={user.super || busy !== null}
                    onClick={() =>
                      runAction(
                        "super",
                        "/api/shop/super",
                        undefined,
                        "Super activated — unlimited hearts!",
                      )
                    }
                  >
                    {user.super
                      ? "Active"
                      : busy === "super"
                        ? "Activating..."
                        : "Free trial"}
                  </ShopButton>
                }
              />
            </div>

            <p className="mt-2 text-xs font-semibold text-[#afafaf]">
              Refills cost {settings.refillCost} gems. Super is a demo free
              trial and gives unlimited hearts.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-extrabold">Gems</h2>
            <div className="mt-3 overflow-hidden rounded-2xl border-2 border-[#e5e5e5]">
              <ShopRow
                icon={<GemIcon className="h-14 w-14" />}
                title={`${gems} gems`}
                description="Top up your balance to refill hearts and keep your streak."
                action={
                  <ShopButton
                    variant="blue"
                    disabled={busy !== null}
                    onClick={() =>
                      runAction(
                        "gems",
                        "/api/shop/gems",
                        { amount: gems },
                        `+${gems} gems added!`,
                      )
                    }
                  >
                    {busy === "gems" ? "Buying..." : `₹${price} · Buy`}
                  </ShopButton>
                }
              />
            </div>
            <p className="mt-2 text-xs font-semibold text-[#afafaf]">
              Price is simulated: {gems} gems for ₹{price}.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-extrabold">Power-Ups</h2>
            <div className="mt-3 overflow-hidden rounded-2xl border-2 border-[#e5e5e5]">
              <ShopRow
                icon={<StreakFreezeIcon className="h-14 w-14" />}
                title="Streak Freeze"
                description="Streak Freeze allows your streak to remain in place for one full day of inactivity."
                action={
                  <ShopButton disabled>Coming soon</ShopButton>
                }
              />
            </div>
          </section>

          <div className="mt-10 flex justify-center">
            <Link href="/learn" className="duo-btn duo-btn-green">
              Continue learning
            </Link>
          </div>
        </main>
      </div>

      {notice ? (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl border-2 border-[#d7ffb8] bg-[#f5ffe8] px-5 py-3 text-sm font-extrabold text-[#58a700] shadow-lg"
        >
          {notice}
        </div>
      ) : null}
    </div>
  );
}
