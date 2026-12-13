export function WordBankExercise({
  options,
  bank,
  disabled,
  onToggle,
}: {
  options: string[];
  bank: number[];
  disabled: boolean;
  onToggle: (index: number) => void;
}) {
  return (
    <div className="mt-6 space-y-5">
      <div className="flex min-h-[64px] flex-wrap items-start gap-2 rounded-2xl border-2 border-b-4 border-[#e5e5e5] bg-[#f7f7f7] p-3">
        {bank.length === 0 ? (
          <p className="px-1 py-1 text-sm font-semibold text-[#afafaf]">
            Tap the word bank to build your answer
          </p>
        ) : (
          bank.map((optionIndex) => (
            <button
              key={`picked-${optionIndex}`}
              type="button"
              disabled={disabled}
              onClick={() => onToggle(optionIndex)}
              className="cursor-pointer rounded-xl border-2 border-b-4 border-[#e5e5e5] bg-white px-3 py-2 text-sm font-bold text-[#3c3c3c] transition-transform active:translate-y-0.5 active:border-b-2 disabled:cursor-default"
            >
              {options[optionIndex]}
            </button>
          ))
        )}
      </div>

      <div className="flex flex-wrap gap-2.5">
        {options.map((word, optionIndex) => {
          const used = bank.includes(optionIndex);

          return (
            <button
              key={`word-${optionIndex}-${word}`}
              type="button"
              disabled={disabled || used}
              onClick={() => onToggle(optionIndex)}
              className={`rounded-xl border-2 border-b-4 px-3 py-2 text-sm font-bold transition-transform active:translate-y-0.5 active:border-b-2 ${
                used
                  ? "cursor-default border-[#e5e5e5] bg-[#f0f0f0] text-[#d0d0d0]"
                  : "cursor-pointer border-[#e5e5e5] bg-white text-[#3c3c3c] hover:bg-[#f7f7f7] disabled:cursor-default"
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>
    </div>
  );
}
