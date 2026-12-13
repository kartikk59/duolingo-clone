import type { Unit } from "../../lib/api";
import { BookIcon } from "./icons";

export function UnitBanner({
  unit,
  onGuidebook,
}: {
  unit: Unit;
  onGuidebook: () => void;
}) {
  return (
    <div
      className="flex items-center justify-between gap-3 rounded-2xl px-4 py-4 text-white shadow-[0_4px_0_rgba(0,0,0,0.12)] sm:px-5"
      style={{ backgroundColor: unit.color }}
    >
      <div className="min-w-0">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.8px] text-white/80 sm:text-xs">
          Section {unit.section}, Unit {unit.unitNumber}
        </p>
        <h2 className="mt-1 truncate text-lg font-extrabold sm:text-xl">
          {unit.title}
        </h2>
      </div>

      <button
        type="button"
        onClick={onGuidebook}
        className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border-2 border-black/15 bg-white/10 px-3 py-2 text-[11px] font-extrabold uppercase tracking-wide text-white transition-colors hover:bg-white/20 sm:px-4 sm:text-xs"
      >
        <BookIcon className="h-5 w-5" />
        Guidebook
      </button>
    </div>
  );
}
