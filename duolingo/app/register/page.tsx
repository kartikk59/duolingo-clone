import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "../components/Flag";
import { SiteHeader } from "../components/SiteHeader";
import { learnLanguages } from "../data/languages";

export const metadata: Metadata = {
  title: "I want to learn…",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />

      <main className="flex flex-1 flex-col items-center px-4 pb-16 pt-6 sm:px-6 sm:pt-12">
        <h1 className="text-center text-[28px] font-extrabold tracking-[-0.02em] text-duo-foreground sm:text-[36px]">
          I want to learn…
        </h1>

        <ul className="mt-10 grid w-full max-w-4xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {learnLanguages.map((language) => (
            <li key={language.code}>
              {language.available ? (
                <Link
                  href="/onboarding"
                  aria-label={`Learn ${language.name}`}
                  className="lang-card"
                >
                  <Flag
                    code={language.code}
                    shape="tile"
                    className="lang-flag h-16 w-16 sm:h-20 sm:w-20"
                  />
                  <span className="lang-card-name">{language.name}</span>
                  <span className="lang-card-meta">{language.learners}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-label={`${language.name} — coming soon`}
                  className="lang-card lang-card-soon"
                >
                  <Flag
                    code={language.code}
                    shape="tile"
                    className="lang-flag h-16 w-16 sm:h-20 sm:w-20"
                  />
                  <span className="lang-card-name">{language.name}</span>
                  <span className="soon-pill">Coming soon</span>
                </button>
              )}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm font-semibold text-duo-faint">
          New languages are on the way. Spanish is ready to go!
        </p>

        <Link
          href="/"
          className="mt-5 text-sm font-extrabold uppercase tracking-wide text-duo-blue hover:underline"
        >
          Back to home
        </Link>
      </main>
    </div>
  );
}
