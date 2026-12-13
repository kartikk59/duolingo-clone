"use client";

import dynamic from "next/dynamic";
import type { CSSProperties } from "react";
import wavingAnimation from "../assets/duo-waving.json";
import loadingAnimation from "../assets/duo-loading.json";

const LottiePlayer = dynamic(() => import("./LottiePlayer"), {
  ssr: false,
  loading: () => null,
});

const animations = {
  waving: wavingAnimation,
  loading: loadingAnimation,
};

type DuoLottieProps = {
  animation?: keyof typeof animations;
  className?: string;
  style?: CSSProperties;
  loop?: boolean;
  ariaLabel?: string;
};

export function DuoLottie({
  animation = "waving",
  className,
  style,
  loop = true,
  ariaLabel = "Duo the owl",
}: DuoLottieProps) {
  return (
    <div className={className} role="img" aria-label={ariaLabel}>
      <LottiePlayer
        animation={animations[animation]}
        loop={loop}
        style={{ width: "100%", height: "100%", ...style }}
      />
    </div>
  );
}
