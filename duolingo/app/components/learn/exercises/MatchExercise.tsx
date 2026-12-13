"use client";

import { useState } from "react";
import type { MatchPair } from "../../../lib/api";

function shuffle<T>(items: T[]): T[] {
  return [...items]
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}

type MatchTile = {
  key: string;
  pairIndex: number;
  side: "left" | "right";
  text: string;
};

export function MatchExercise({
  pairs,
  disabled,
  onMistake,
  onComplete,
}: {
  pairs: MatchPair[];
  disabled: boolean;
  onMistake: () => void;
  onComplete: () => void;
}) {
  const [tiles] = useState<MatchTile[]>(() =>
    shuffle(
      pairs.flatMap((pair, pairIndex) => [
        {
          key: `left-${pairIndex}`,
          pairIndex,
          side: "left" as const,
          text: pair.left,
        },
        {
          key: `right-${pairIndex}`,
          pairIndex,
          side: "right" as const,
          text: pair.right,
        },
      ]),
    ),
  );
  const [selected, setSelected] = useState<MatchTile | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrongKey, setWrongKey] = useState<string | null>(null);

  function handleTile(tile: MatchTile) {
    if (disabled || matched.includes(tile.pairIndex)) return;

    if (!selected) {
      setSelected(tile);
      return;
    }

    if (selected.side === tile.side) {
      setSelected(tile);
      return;
    }

    if (selected.pairIndex === tile.pairIndex) {
      const next = [...matched, tile.pairIndex];
      setMatched(next);
      setSelected(null);

      if (next.length === pairs.length) {
        onComplete();
      }
      return;
    }

    setWrongKey(tile.key);
    setSelected(null);
    onMistake();
    window.setTimeout(() => setWrongKey(null), 450);
  }

  return (
    <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {tiles.map((tile) => {
        const isMatched = matched.includes(tile.pairIndex);
        const isSelected = selected?.key === tile.key;
        const isWrong = wrongKey === tile.key;

        return (
          <button
            key={tile.key}
            type="button"
            disabled={disabled || isMatched}
            onClick={() => handleTile(tile)}
            className={`min-h-[62px] rounded-2xl border-2 border-b-4 px-3 py-3 text-sm font-bold transition-colors ${
              isMatched
                ? "cursor-default border-[#d7ffb8] bg-[#f5ffe8] text-[#58a700] opacity-60"
                : isWrong
                  ? "border-[#ffd0d2] bg-[#ffdfe0] text-[#ea2b2b]"
                  : isSelected
                    ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1899d6]"
                    : "cursor-pointer border-[#e5e5e5] bg-white text-[#3c3c3c] hover:bg-[#f7f7f7]"
            }`}
          >
            {tile.text}
          </button>
        );
      })}
    </div>
  );
}
