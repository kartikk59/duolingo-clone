import Link from "next/link";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
};

function OwlMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* ear tufts */}
      <path d="M13.5 9.5 8.2 3.2l2 9.4Z" fill="#58cc02" />
      <path d="m34.5 9.5 5.3-6.3-2 9.4Z" fill="#58cc02" />

      {/* head */}
      <path
        d="M24 4c3.1 0 5.9 1 8.2 2.7 5.2-1.8 10 1 10 6.6 0 1.2-.3 2.3-.7 3.3 1.8 2.2 2.9 4.9 2.9 7.9v4.2C44.4 37.3 35.7 44 24 44S3.6 37.3 3.6 28.7v-4.2c0-3 1.1-5.7 2.9-7.9-.4-1-.7-2.1-.7-3.3 0-5.6 4.8-8.4 10-6.6C18.1 5 20.9 4 24 4Z"
        fill="#58cc02"
      />

      {/* eye masks */}
      <circle cx="16.9" cy="24.4" r="7.6" fill="#ffffff" />
      <circle cx="31.1" cy="24.4" r="7.6" fill="#ffffff" />

      {/* pupils */}
      <circle cx="18.2" cy="25.1" r="3.6" fill="#3c3c3c" />
      <circle cx="29.8" cy="25.1" r="3.6" fill="#3c3c3c" />
      <circle cx="19.4" cy="23.7" r="1.2" fill="#ffffff" />
      <circle cx="31" cy="23.7" r="1.2" fill="#ffffff" />

      {/* beak */}
      <path d="M24 29.2c1.8 0 3.3 1.1 3.3 2.4 0 1.4-1.5 2.5-3.3 2.5s-3.3-1.1-3.3-2.5c0-1.3 1.5-2.4 3.3-2.4Z" fill="#ff9600" />
      <path d="M22.4 34.1h3.2c0 1.5-.7 2.5-1.6 2.5s-1.6-1-1.6-2.5Z" fill="#ffc800" />
    </svg>
  );
}

export function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Duolingo home"
      className={`inline-flex select-none items-center gap-1.5 ${className}`}
    >
      <OwlMark className="h-9 w-9 shrink-0 sm:h-11 sm:w-11" />
      {showWordmark ? (
        <span className="pb-0.5 text-[26px] font-extrabold leading-none tracking-[-0.045em] text-duo-green sm:text-[34px]">
          duolingo
        </span>
      ) : null}
    </Link>
  );
}
