"use client";

import { useEffect, useRef, useState } from "react";

const languages = ["English", "Español", "Français", "Deutsch", "Português"];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path
        d="m6 9 6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="m5 13 4.5 4.5L19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SiteLanguageMenu() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(languages[0]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex cursor-pointer items-center gap-1.5 rounded-lg px-1 py-2 text-[10px] font-extrabold uppercase tracking-wide text-duo-faint transition-colors hover:text-duo-muted sm:text-xs"
      >
        Site language: {selected}
        <ChevronIcon open={open} />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label="Site language"
          className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-2xl border-2 border-duo-gray bg-white p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
        >
          {languages.map((language) => {
            const active = language === selected;

            return (
              <li key={language} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(language);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-bold transition-colors ${
                    active
                      ? "bg-[#ddf4ff] text-duo-blue"
                      : "text-duo-foreground hover:bg-[#f7f7f7]"
                  }`}
                >
                  {language}
                  {active ? <CheckIcon /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
