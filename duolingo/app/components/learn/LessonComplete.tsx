import { StarIcon } from "./icons";

export function LessonComplete({
  earned,
  totalXp,
  accuracy,
  hearts,
  isSuper,
  offlineFinish,
  onContinue,
}: {
  earned: number;
  totalXp: number | null;
  accuracy: number;
  hearts: number;
  isSuper: boolean;
  offlineFinish: boolean;
  onContinue: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-10">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#d7ffb8]">
          <StarIcon className="h-14 w-14 text-[#58cc02]" />
        </div>

        <h1 className="mt-6 text-3xl font-extrabold text-[#3c3c3c]">
          Lesson complete!
        </h1>
        <p className="mt-2 text-base font-bold text-[#777777]">
          You earned {earned} XP
          {totalXp !== null ? ` · ${totalXp} total XP` : ""}
        </p>

        {offlineFinish ? (
          <p className="mt-3 rounded-xl border-2 border-[#ffd98a] bg-[#fff8e6] px-4 py-2 text-xs font-bold text-[#a26a00]">
            Could not reach the backend, so this progress was not saved.
          </p>
        ) : null}

        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { label: "XP earned", value: earned },
            { label: "Accuracy", value: `${accuracy}%` },
            { label: "Hearts left", value: isSuper ? "∞" : hearts },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border-2 border-[#e5e5e5] bg-white px-2 py-4"
            >
              <p className="text-xl font-extrabold text-[#3c3c3c]">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wide text-[#afafaf]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="duo-btn duo-btn-green duo-btn-lg mt-8"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
