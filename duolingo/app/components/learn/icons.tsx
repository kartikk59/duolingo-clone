type IconProps = { className?: string };

export function FlameIcon({ className }: IconProps) {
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

export function GemIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2 4 9l8 13 8-13Z" fill="#1cb0f6" />
      <path d="M12 2 4 9h16Z" fill="#84d8ff" />
      <path d="M12 22 8 9h8Z" fill="#1899d6" />
    </svg>
  );
}

export function HeartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 21s-7.5-4.6-9.6-9A5.3 5.3 0 0 1 12 6.2 5.3 5.3 0 0 1 21.6 12C19.5 16.4 12 21 12 21Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.6 14.7 9l6.8.6-5.2 4.5 1.6 6.6L12 17l-5.9 3.7 1.6-6.6L2.5 9.6 9.3 9 12 2.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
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

export function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="m6 6 12 12M18 6 6 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M4 4.5A1.5 1.5 0 0 1 5.5 3H11a2 2 0 0 1 2 2v15a2 2 0 0 0-2-2H4Z"
        fill="currentColor"
      />
      <path
        d="M20 4.5A1.5 1.5 0 0 0 18.5 3H13a2 2 0 0 0-2 2v15a2 2 0 0 1 2-2h7Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
}

export function LightningIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill="#ffc800" />
      <path d="M13 2 4 14h6l-1 8" fill="none" />
    </svg>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2 4 5v6c0 5.2 3.4 9.4 8 11 4.6-1.6 8-5.8 8-11V5Z" fill="currentColor" />
      <circle cx="12" cy="9.5" r="2.2" fill="#ffffff" opacity="0.55" />
      <path d="M8 14.5c.9-1.4 2.3-2.2 4-2.2s3.1.8 4 2.2" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
    </svg>
  );
}

export function ChestIcon({ unlocked, className }: IconProps & { unlocked?: boolean }) {
  const body = unlocked ? "#ffc800" : "#d8d8d8";
  const lid = unlocked ? "#e6a900" : "#c4c4c4";
  const lock = unlocked ? "#ff9600" : "#b0b0b0";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="6" y="20" width="36" height="20" rx="3" fill={body} />
      <path d="M6 20a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v6H6Z" fill={lid} />
      <rect x="6" y="24" width="36" height="3" fill="#ffffff" opacity="0.45" />
      <rect x="21" y="25" width="6" height="8" rx="1.5" fill={lock} />
      <circle cx="24" cy="29" r="1.4" fill="#ffffff" />
    </svg>
  );
}

export function TrophyIcon({ unlocked, className }: IconProps & { unlocked?: boolean }) {  const gold = unlocked ? "#ffc800" : "#d8d8d8";
  const dark = unlocked ? "#e6a900" : "#c4c4c4";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M15 8h18v8a9 9 0 0 1-18 0Z" fill={gold} />
      <path d="M15 10H9v3a7 7 0 0 0 7 7M33 10h6v3a7 7 0 0 1-7 7" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round" />
      <rect x="21" y="25" width="6" height="9" fill={dark} />
      <rect x="14" y="34" width="20" height="5" rx="2" fill={gold} />
      <path d="M20 12h8v5a4 4 0 0 1-8 0Z" fill="#ffffff" opacity="0.45" />
    </svg>
  );
}

export function HomeNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M6 15 16 6l10 9v11H6Z" fill="#ff9600" />
      <path d="M13 20h6v6h-6Z" fill="#ffffff" opacity="0.75" />
    </svg>
  );
}

export function ShieldNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 4 6 8v7c0 6.4 4.2 11.6 10 13 5.8-1.4 10-6.6 10-13V8Z" fill="#ffc800" />
      <circle cx="16" cy="14" r="3" fill="#ffffff" opacity="0.65" />
    </svg>
  );
}

export function QuestsNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="5" y="9" width="22" height="17" rx="3" fill="#ff9600" />
      <path d="M5 12a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v3H5Z" fill="#ffc800" />
      <rect x="14" y="15" width="4" height="11" fill="#ffc800" />
      <circle cx="16" cy="17" r="1.6" fill="#ffffff" />
    </svg>
  );
}

export function ShopNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M6 12h20l-2 15H8Z" fill="#ff4b4b" />
      <path d="M11 12a5 5 0 0 1 10 0" fill="none" stroke="#ff9600" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 18h8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

export function ProfileNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#ce82ff" />
      <circle cx="16" cy="13" r="5" fill="#ffffff" opacity="0.85" />
      <path d="M6 26c1.8-4.2 5.6-6.5 10-6.5s8.2 2.3 10 6.5" fill="#ffffff" opacity="0.85" />
    </svg>
  );
}

export function MoreNavIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="8" cy="16" r="3" fill="#ce82ff" />
      <circle cx="16" cy="16" r="3" fill="#ce82ff" />
      <circle cx="24" cy="16" r="3" fill="#ce82ff" />
    </svg>
  );
}

export function CrownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3 8l4 3 5-6 5 6 4-3-2 11H5Z" fill="#ffc800" />
      <rect x="5" y="19" width="14" height="2.5" rx="1" fill="#e6a900" />
    </svg>
  );
}

