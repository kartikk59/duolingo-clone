import type { ReactNode } from "react";

export type FlagCode = "es" | "it" | "ru" | "de" | "en" | "fr";

type FlagProps = {
  code: FlagCode;
  shape?: "circle" | "tile";
  className?: string;
};

function flagArt(code: FlagCode): ReactNode {
  switch (code) {
    case "es":
      return (
        <>
          <rect width="24" height="24" fill="#aa151b" />
          <rect y="6" width="24" height="12" fill="#f1bf00" />
          <rect x="5.4" y="9.2" width="3.1" height="5.6" rx="0.6" fill="#aa151b" />
          <rect x="6.2" y="10.1" width="1.5" height="3.8" rx="0.3" fill="#f1bf00" />
        </>
      );

    case "it":
      return (
        <>
          <rect width="8" height="24" fill="#009246" />
          <rect x="8" width="8" height="24" fill="#ffffff" />
          <rect x="16" width="8" height="24" fill="#ce2b37" />
        </>
      );

    case "ru":
      return (
        <>
          <rect width="24" height="8" fill="#ffffff" />
          <rect y="8" width="24" height="8" fill="#0039a6" />
          <rect y="16" width="24" height="8" fill="#d52b1e" />
        </>
      );

    case "de":
      return (
        <>
          <rect width="24" height="8" fill="#1c1c1c" />
          <rect y="8" width="24" height="8" fill="#dd0000" />
          <rect y="16" width="24" height="8" fill="#ffce00" />
        </>
      );

    case "fr":
      return (
        <>
          <rect width="8" height="24" fill="#0055a4" />
          <rect x="8" width="8" height="24" fill="#ffffff" />
          <rect x="16" width="8" height="24" fill="#ef4135" />
        </>
      );

    case "en":
      return (
        <>
          <rect width="24" height="24" fill="#ffffff" />
          <g fill="#b22234">
            <rect width="24" height="1.85" />
            <rect y="3.69" width="24" height="1.85" />
            <rect y="7.38" width="24" height="1.85" />
            <rect y="11.08" width="24" height="1.85" />
            <rect y="14.77" width="24" height="1.85" />
            <rect y="18.46" width="24" height="1.85" />
            <rect y="22.15" width="24" height="1.85" />
          </g>
          <rect width="10" height="12.92" fill="#3c3b6e" />
          <g fill="#ffffff">
            <circle cx="2" cy="2" r="0.7" />
            <circle cx="5" cy="2" r="0.7" />
            <circle cx="8" cy="2" r="0.7" />
            <circle cx="3.5" cy="4.6" r="0.7" />
            <circle cx="6.5" cy="4.6" r="0.7" />
            <circle cx="2" cy="7.2" r="0.7" />
            <circle cx="5" cy="7.2" r="0.7" />
            <circle cx="8" cy="7.2" r="0.7" />
            <circle cx="3.5" cy="9.8" r="0.7" />
            <circle cx="6.5" cy="9.8" r="0.7" />
          </g>
        </>
      );

    default:
      return null;
  }
}

export function Flag({ code, shape = "circle", className }: FlagProps) {
  const clipId = `flag-${shape}-${code}`;
  const isTile = shape === "tile";

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          {isTile ? (
            <rect width="24" height="24" rx="5.2" />
          ) : (
            <circle cx="12" cy="12" r="12" />
          )}
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>{flagArt(code)}</g>

      {isTile ? (
        <rect
          width="24"
          height="24"
          rx="5.2"
          fill="none"
          stroke="rgba(0, 0, 0, 0.08)"
          strokeWidth="0.8"
        />
      ) : (
        <circle
          cx="12"
          cy="12"
          r="11.25"
          fill="none"
          stroke="rgba(0, 0, 0, 0.1)"
          strokeWidth="1.5"
        />
      )}
    </svg>
  );
}
