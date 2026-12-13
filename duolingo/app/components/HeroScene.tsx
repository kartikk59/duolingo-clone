import { Flag } from "./Flag";
import { DuoLottie } from "./DuoLottie";

function FlameIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12.6 2.2c.3 3.2-1.4 4.7-3 6.2-1.8 1.7-3.6 3.5-3.6 6.6A6 6 0 0 0 12 21a6 6 0 0 0 6-6c0-2.5-1.1-4.2-2.4-5.8-.2 1.6-.9 2.7-2 3.3.5-3.6-1.3-7.9-1-10.3Z"
        fill="currentColor"
      />
      <path
        d="M11.9 12.4c.1 1.7-.8 2.4-1.5 3.2-.6.7-1.1 1.4-1.1 2.5a2.7 2.7 0 0 0 5.4 0c0-1.3-.5-2.2-1.1-3-.8-1-1.6-1.5-1.7-2.7Z"
        fill="#ffc800"
      />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.6 14.7 9l6.8.6-5.2 4.5 1.6 6.6L12 17l-5.9 3.7 1.6-6.6L2.5 9.6 9.3 9 12 2.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="m5 12.5 4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroScene() {
  return (
    <div
      role="img"
      aria-label="Duo the owl surrounded by Spanish, Italian, and German flags, a streak, XP, and a completed lesson card"
      className="relative mx-auto aspect-square w-full max-w-[540px] select-none"
    >
      {/* backdrop */}
      <div className="absolute inset-[5%] rounded-full bg-[#eaffd6]" />
      <div className="absolute inset-[14%] rounded-full border-2 border-dashed border-[#b8ef7a]" />
      <div className="absolute inset-[26%] rounded-full bg-[#ddf4ff]/70" />

      {/* decorative dots */}
      <span className="absolute left-[8%] top-[46%] h-2.5 w-2.5 rounded-full bg-[#ffc800]/80" />
      <span className="absolute right-[17%] top-[34%] h-2 w-2 rounded-full bg-[#ce82ff]/80" />
      <span className="absolute bottom-[7%] left-1/2 h-2 w-2 rounded-full bg-[#1cb0f6]/70" />

      {/* owl */}
      <div className="absolute left-1/2 top-1/2 w-[55%] -translate-x-1/2 -translate-y-[47%]">
        <DuoLottie className="duo-float aspect-square w-full drop-shadow-[0_24px_34px_rgba(88,204,2,0.24)]" />
      </div>

      {/* greeting bubble */}
      <div className="duo-float absolute left-0 top-[12%] flex items-center gap-2 rounded-2xl border-2 border-duo-gray bg-white px-3 py-2 shadow-[0_3px_0_#e5e5e5] sm:gap-2.5 sm:px-3.5 sm:py-2.5">
        <Flag code="es" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
        <span className="text-sm font-extrabold text-duo-foreground sm:text-base">
          ¡Hola!
        </span>
        <span className="absolute -bottom-[7px] left-4 h-3 w-3 rotate-45 border-b-2 border-r-2 border-duo-gray bg-white" />
      </div>

      {/* streak */}
      <div className="duo-float-slow absolute right-0 top-[6%] flex items-center gap-1.5 rounded-2xl border-2 border-duo-gray bg-white px-3 py-2 shadow-[0_3px_0_#e5e5e5]">
        <FlameIcon className="h-5 w-5 text-[#ff9600] sm:h-6 sm:w-6" />
        <span className="text-sm font-extrabold text-[#ff9600] sm:text-base">12</span>
      </div>

      {/* italian flag sticker */}
      <div className="absolute bottom-[41%] right-[12%] rotate-6">
        <div className="duo-pop rounded-full border-2 border-white bg-white shadow-[0_4px_10px_rgba(0,0,0,0.14)]">
          <Flag code="it" className="h-9 w-9 sm:h-10 sm:w-10" />
        </div>
      </div>

      {/* german flag sticker */}
      <div className="absolute bottom-[45%] left-[9%] -rotate-6">
        <div className="duo-pop rounded-full border-2 border-white bg-white shadow-[0_4px_10px_rgba(0,0,0,0.14)] [animation-delay:-1.2s]">
          <Flag code="de" className="h-7 w-7 sm:h-8 sm:w-8" />
        </div>
      </div>

      {/* lesson complete card */}
      <div className="duo-float absolute bottom-[7%] right-0 w-[132px] rounded-2xl border-2 border-duo-gray bg-white p-3 shadow-[0_3px_0_#e5e5e5] [animation-delay:-3s] sm:w-[160px] sm:p-3.5">
        <p className="text-[8px] font-extrabold uppercase tracking-widest text-duo-faint sm:text-[9px]">
          Lesson complete
        </p>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-duo-green text-white sm:h-6 sm:w-6">
            <CheckIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </span>
          <span className="text-xs font-extrabold text-duo-green sm:text-sm">
            ¡Muy bien!
          </span>
        </div>
      </div>

      {/* XP card */}
      <div className="duo-float absolute bottom-[17%] left-0 flex items-center gap-1.5 rounded-2xl border-2 border-duo-gray bg-white px-2.5 py-2 shadow-[0_3px_0_#e5e5e5] [animation-delay:-1.6s] sm:gap-2 sm:px-3">
        <StarIcon className="h-5 w-5 text-duo-yellow sm:h-6 sm:w-6" />
        <span className="text-xs font-extrabold text-duo-foreground sm:text-sm">
          +10 XP
        </span>
      </div>

      {/* floating hearts */}
      <svg
        viewBox="0 0 24 24"
        className="duo-pop absolute right-[7%] top-[58%] h-4 w-4 text-[#ff4b4b]"
        aria-hidden="true"
      >
        <path
          d="M12 21s-7.5-4.6-9.6-9A5.3 5.3 0 0 1 12 6.2 5.3 5.3 0 0 1 21.6 12C19.5 16.4 12 21 12 21Z"
          fill="currentColor"
        />
      </svg>
      <StarIcon className="duo-pop absolute left-[6%] top-[28%] h-4 w-4 text-duo-yellow [animation-delay:-2.2s]" />
    </div>
  );
}
