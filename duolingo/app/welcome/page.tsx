import type { Metadata } from "next";
import Link from "next/link";
import { DuoLottie } from "../components/DuoLottie";

export const metadata: Metadata = {
  title: "Welcome",
};

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 1.5c.6 6.3 4.2 9.9 10.5 10.5-6.3.6-9.9 4.2-10.5 10.5C11.4 16.2 7.8 12.6 1.5 12 7.8 11.4 11.4 7.8 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function WelcomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#3c3c3c]">
      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-24 pt-12">
        <div className="flex flex-col items-center">
          <div className="relative rounded-2xl border-2 border-[#e5e5e5] bg-white px-5 py-3 text-center text-lg font-bold text-[#3c3c3c] sm:px-6 sm:text-2xl">
            Let’s get this party started!
            <span className="absolute -bottom-[9px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#e5e5e5] bg-white" />
          </div>

          <div className="relative mt-12 flex items-end justify-center">
            <div className="absolute bottom-1 h-6 w-[68%] rounded-[50%] bg-[#e5e5e5] sm:h-8" />
            <Sparkle className="duo-pop absolute -left-8 top-6 h-6 w-6 text-duo-yellow sm:-left-12 sm:h-8 sm:w-8" />
            <Sparkle className="duo-pop absolute -right-7 top-16 h-4 w-4 text-[#84d8ff] [animation-delay:-1.6s] sm:-right-10 sm:h-5 sm:w-5" />
            <DuoLottie className="duo-float relative z-10 h-[220px] w-[220px] drop-shadow-[0_20px_26px_rgba(88,204,2,0.22)] sm:h-[300px] sm:w-[300px]" />
          </div>
        </div>
      </main>

      <footer className="border-t-2 border-[#e5e5e5] px-5 py-5 sm:px-8">
        <div className="mx-auto flex w-full max-w-5xl justify-center sm:justify-end">
          <Link
            href="/onboarding"
            className="duo-btn duo-btn-green w-full sm:w-auto sm:min-w-[220px]"
          >
            Continue
          </Link>
        </div>
      </footer>
    </div>
  );
}
