type OwlMascotProps = {
  className?: string;
  starry?: boolean;
};

function Sparkle({ x, y, size = 6 }: { x: number; y: number; size?: number }) {
  return (
    <path
      d={`M${x} ${y - size} L${x + size * 0.28} ${y - size * 0.28} L${x + size} ${y} L${x + size * 0.28} ${y + size * 0.28} L${x} ${y + size} L${x - size * 0.28} ${y + size * 0.28} L${x - size} ${y} L${x - size * 0.28} ${y - size * 0.28} Z`}
      fill="#ffffff"
    />
  );
}

export function OwlMascot({ className, starry = false }: OwlMascotProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Duo the owl"
      focusable="false"
    >
      {/* feet */}
      <ellipse cx="76" cy="181" rx="20" ry="9" fill="#ff9600" />
      <ellipse cx="124" cy="181" rx="20" ry="9" fill="#ff9600" />
      <ellipse cx="76" cy="179" rx="14" ry="5" fill="#ffb020" />
      <ellipse cx="124" cy="179" rx="14" ry="5" fill="#ffb020" />

      {/* wings */}
      <ellipse
        cx="40"
        cy="118"
        rx="18"
        ry="40"
        fill="#43c000"
        transform="rotate(15 40 118)"
      />
      <ellipse
        cx="160"
        cy="118"
        rx="18"
        ry="40"
        fill="#43c000"
        transform="rotate(-15 160 118)"
      />

      {/* head tufts */}
      <path d="M74 54 58 22l32 18Z" fill="#58cc02" />
      <path d="m126 54 16-32-32 18Z" fill="#58cc02" />
      <path d="M74 50 64 30l21 12Z" fill="#89e219" opacity="0.5" />
      <path d="m126 50 10-20-21 12Z" fill="#89e219" opacity="0.5" />

      {/* body */}
      <ellipse cx="100" cy="114" rx="66" ry="70" fill="#58cc02" />

      {/* belly */}
      <ellipse cx="100" cy="136" rx="42" ry="42" fill="#89e219" />

      {/* eye masks */}
      <circle cx="73" cy="93" r="31" fill="#ffffff" />
      <circle cx="127" cy="93" r="31" fill="#ffffff" />

      {/* eyes */}
      <circle cx="74.5" cy="95" r="13" fill="#3c3c3c" />
      <circle cx="125.5" cy="95" r="13" fill="#3c3c3c" />
      <circle cx="79" cy="89" r="4.4" fill="#ffffff" />
      <circle cx="130" cy="89" r="4.4" fill="#ffffff" />

      {starry ? (
        <>
          <Sparkle x={78} y={101} size={5.2} />
          <Sparkle x={129} y={101} size={5.2} />
          <Sparkle x={119} y={86} size={3.2} />
          <Sparkle x={68} y={86} size={3.2} />
        </>
      ) : (
        <>
          <circle cx="70.5" cy="100" r="2.1" fill="#ffffff" opacity="0.85" />
          <circle cx="121.5" cy="100" r="2.1" fill="#ffffff" opacity="0.85" />
        </>
      )}

      {/* cheek tufts */}
      <path d="M36 90c-5 4-8 10-8 17 0 7 3 13 8 17 1-11 3-23 8-31-2-3-5-4-8-3Z" fill="#58cc02" />
      <path d="M164 90c5 4 8 10 8 17 0 7-3 13-8 17-1-11-3-23-8-31 2-3 5-4 8-3Z" fill="#58cc02" />

      {/* beak */}
      <path d="M100 112c8 0 15 4.6 15 10.2 0 5.7-6.7 10.3-15 10.3s-15-4.6-15-10.3C85 116.6 92 112 100 112Z" fill="#ff9600" />
      <path d="M91 122h18c0 5.2-4 9-9 9s-9-3.8-9-9Z" fill="#ffc800" />
    </svg>
  );
}
