import Link from "next/link";
import { HeroScene } from "./HeroScene";

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pb-16 pt-2 sm:px-6 sm:pt-4 md:grid-cols-2 md:gap-8 lg:gap-12 lg:pb-20">
      <div className="mx-auto w-full max-w-[400px] md:max-w-none">
        <HeroScene />
      </div>

      <div className="mx-auto flex w-full max-w-[470px] flex-col items-stretch md:mx-0 md:items-start">
        <h1 className="text-center text-[32px] font-extrabold leading-[1.16] tracking-[-0.025em] text-duo-foreground sm:text-[40px] md:text-left lg:text-[50px]">
          The most fun way to learn languages, chess, and more!
        </h1>

        <div className="mt-7 flex w-full flex-col gap-3.5 sm:gap-4 md:mt-10">
          <Link href="/register" className="duo-btn duo-btn-green duo-btn-lg">
            Get started
          </Link>
          <Link href="/login" className="duo-btn duo-btn-white duo-btn-lg">
            I already have an account
          </Link>
        </div>
      </div>
    </section>
  );
}
