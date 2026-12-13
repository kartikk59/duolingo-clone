import { HeartIcon } from "./icons";

export function HeartsModal({
  refillCost,
  refillError,
  refilling,
  onRefill,
  onEnd,
}: {
  refillCost: number;
  refillError: string | null;
  refilling: boolean;
  onRefill: () => void;
  onEnd: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#ffdfe0]">
          <HeartIcon className="h-9 w-9 text-[#ff4b4b]" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-[#3c3c3c]">
          You ran out of hearts!
        </h2>
        <p className="mt-2 text-sm font-semibold text-[#777777]">
          Refill with {refillCost} gems, or come back later when your hearts
          have regenerated.
        </p>

        {refillError ? (
          <p className="mt-3 text-xs font-bold text-[#ea2b2b]">{refillError}</p>
        ) : null}

        <button
          type="button"
          onClick={onRefill}
          disabled={refilling}
          className="duo-btn duo-btn-green duo-btn-lg mt-5"
        >
          {refilling ? "Refilling…" : `Refill for ${refillCost} gems`}
        </button>

        <button
          type="button"
          onClick={onEnd}
          className="mx-auto mt-4 block cursor-pointer text-xs font-extrabold uppercase tracking-wide text-[#afafaf] transition-colors hover:text-[#777777]"
        >
          End session
        </button>
      </div>
    </div>
  );
}
