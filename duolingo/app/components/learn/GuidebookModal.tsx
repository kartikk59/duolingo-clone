import type { Unit } from "../../lib/api";
import { XIcon } from "./icons";

const GUIDEBOOK_TIPS: Record<number, string[]> = {
  1: [
    "Un café, por favor.",
    "La cuenta, por favor.",
    "¿Cuánto cuesta?",
    "Buenos días.",
    "Muchas gracias.",
  ],
  2: [
    "¿Dónde está la estación?",
    "Todo recto.",
    "Hace sol.",
    "Tomo el autobús.",
    "La ciudad es grande.",
  ],
  3: [
    "Esta es mi familia.",
    "Tengo veinte años.",
    "Mi hermana es inteligente.",
    "Somos una familia.",
    "¿Cuántos años tienes?",
  ],
};

export function GuidebookModal({
  unit,
  onClose,
}: {
  unit: Unit;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${unit.title} guidebook`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#afafaf]">
              Unit {unit.unitNumber} · Guidebook
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#3c3c3c]">
              {unit.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close guidebook"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#afafaf] transition-colors hover:bg-[#f7f7f7] hover:text-[#777777]"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm font-bold text-[#777777]">
          Key phrases in this unit
        </p>
        <ul className="mt-2 space-y-2">
          {(GUIDEBOOK_TIPS[unit.unitNumber] ?? []).map((tip) => (
            <li
              key={tip}
              className="rounded-xl border-2 border-[#e5e5e5] bg-[#f7f7f7] px-3 py-2 text-sm font-bold text-[#3c3c3c]"
            >
              {tip}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="duo-btn duo-btn-green duo-btn-lg mt-5"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
