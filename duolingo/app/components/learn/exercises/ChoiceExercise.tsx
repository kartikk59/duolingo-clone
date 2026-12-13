export function ChoiceExercise({
  options,
  selected,
  disabled,
  onSelect,
}: {
  options: string[];
  selected: string | null;
  disabled: boolean;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
      {options.map((option) => {
        const active = selected === option;

        return (
          <button
            key={option}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(option)}
            className={`min-h-[54px] cursor-pointer rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-[15px] font-bold transition-colors disabled:cursor-default ${
              active
                ? "border-[#84d8ff] bg-[#ddf4ff] text-[#1899d6]"
                : "border-[#e5e5e5] bg-white text-[#3c3c3c] hover:bg-[#f7f7f7]"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
