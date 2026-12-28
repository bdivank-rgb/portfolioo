export const Logo3 = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="16" style={{ fill: "rgb(var(--c-accent))" }} />
    <g fill="none" strokeWidth="5" style={{ stroke: "rgb(var(--c-bg))" }}>
      <circle cx="22" cy="38" r="10" />
      <circle cx="42" cy="38" r="10" />
      <path d="M32 12v36" strokeLinecap="round" />
    </g>
  </svg>
);
