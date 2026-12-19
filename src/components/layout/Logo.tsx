export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label="DevLune logo"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="devlune-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a5a7ff" />
          <stop offset="55%" stopColor="#7c7cf5" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
        <mask id="devlune-crescent">
          <rect width="32" height="32" fill="black" />
          <circle cx="15" cy="16.5" r="7.6" fill="white" />
          <circle cx="20.4" cy="12.6" r="6.4" fill="black" />
        </mask>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#devlune-gradient)" />
      <rect
        width="32"
        height="32"
        rx="9"
        fill="white"
        mask="url(#devlune-crescent)"
        opacity="0.96"
      />
      <circle cx="24" cy="23" r="1.5" fill="white" opacity="0.9" />
    </svg>
  );
}
