import { CheckIcon } from "./icons";
import type { Status } from "./exercises/utils";

export function LessonFooter({
  status,
  answer,
  canCheck,
  onSkip,
  onCheck,
  onContinue,
}: {
  status: Status;
  answer: string | null;
  canCheck: boolean;
  onSkip: () => void;
  onCheck: () => void;
  onContinue: () => void;
}) {
  return (
    <footer
      className={`border-t-2 px-4 py-4 sm:px-6 ${
        status === "correct"
          ? "border-[#d7ffb8] bg-[#d7ffb8]"
          : status === "wrong"
            ? "border-[#ffd0d2] bg-[#ffdfe0]"
            : "border-[#e5e5e5] bg-white"
      }`}
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-h-5">
          {status === "correct" ? (
            <div className="flex items-center gap-2 text-[#58a700]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#58cc02] text-white">
                <CheckIcon className="h-5 w-5" />
              </span>
              <p className="text-lg font-extrabold" aria-live="polite">
                Nice work!
              </p>
            </div>
          ) : null}

          {status === "wrong" ? (
            <div className="text-[#ea2b2b]" aria-live="polite">
              <p className="text-lg font-extrabold">Not quite!</p>
              <p className="text-sm font-bold">
                {answer ? (
                  <>
                    Correct answer:{" "}
                    <span className="text-[#3c3c3c]">
                      {answer.split("|")[0]}
                    </span>
                  </>
                ) : (
                  "Match all of the pairs to finish this exercise."
                )}
              </p>
            </div>
          ) : null}
        </div>

        {status === "idle" ? (
          <div className="flex w-full gap-2 sm:w-auto">
            <button
              type="button"
              onClick={onSkip}
              className="duo-btn duo-btn-lg duo-btn-white flex-1 text-[#777777] sm:w-auto sm:min-w-[120px] sm:flex-none"
            >
              Skip
            </button>
            <button
              type="button"
              disabled={!canCheck}
              onClick={onCheck}
              className={`duo-btn duo-btn-lg flex-1 sm:w-auto sm:min-w-[180px] sm:flex-none ${
                canCheck
                  ? "duo-btn-green"
                  : "cursor-not-allowed bg-[#e5e5e5] text-[#afafaf] shadow-none"
              }`}
            >
              Check
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onContinue}
            className={`duo-btn duo-btn-lg sm:w-auto sm:min-w-[180px] ${
              status === "wrong"
                ? "bg-[#ff4b4b] text-white shadow-[0_4px_0_#ea2b2b]"
                : "duo-btn-green"
            }`}
          >
            Continue
          </button>
        )}
      </div>
    </footer>
  );
}
