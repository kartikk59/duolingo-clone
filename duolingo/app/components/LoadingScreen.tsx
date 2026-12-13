"use client";

import { useEffect, useState } from "react";
import { DuoLottie } from "./DuoLottie";

const FACTS = [
  "In Sweden, the most popular language on Duolingo is Swedish (mostly by refugees).",
  "Spanish is the official language of 21 countries.",
  "More than 500 million people speak Spanish worldwide.",
  "The Spanish alphabet has 27 letters — including ñ.",
  "Duolingo’s green owl is named Duo.",
  "Learning just 15 minutes a day adds up to more than 90 hours a year.",
  "“Café” is one of the most widely shared words across languages.",
  "Spanish is the second most spoken native language in the world.",
];

type LoadingScreenProps = {
  fullScreen?: boolean;
  message?: string;
};

export function LoadingScreen({
  fullScreen = false,
  message = "Loading...",
}: LoadingScreenProps) {
  const [factIndex, setFactIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFactIndex((index) => (index + 1) % FACTS.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      className={`flex w-full flex-col items-center justify-center px-6 py-12 text-center ${
        fullScreen ? "min-h-screen" : "min-h-[60vh]"
      }`}
    >
      <DuoLottie
        animation="loading"
        ariaLabel="Duo is loading"
        className="h-36 w-36 select-none sm:h-44 sm:w-44"
      />

      <p className="mt-6 text-sm font-extrabold uppercase tracking-[0.14em] text-[#afafaf]">
        {message}
      </p>

      <p className="mt-4 max-w-sm text-sm font-semibold leading-relaxed text-[#777777] sm:text-[15px]">
        {FACTS[factIndex]}
      </p>
    </div>
  );
}
