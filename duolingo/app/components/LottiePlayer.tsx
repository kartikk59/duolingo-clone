"use client";

import { Lottie } from "lottie-react";
import type { CSSProperties } from "react";

type LottiePlayerProps = {
  animation: object;
  loop?: boolean;
  style?: CSSProperties;
};

export default function LottiePlayer({
  animation,
  loop = true,
  style,
}: LottiePlayerProps) {
  return (
    <Lottie
      src={animation}
      autoplay
      loop={loop}
      style={{ width: "100%", height: "100%", ...style }}
    />
  );
}
