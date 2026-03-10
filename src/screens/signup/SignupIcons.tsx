const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const
};

export function CustomerIcon() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20c0-3.4 2.8-6 7-6s7 2.6 7 6" />
    </svg>
  );
}

export function DriverIcon() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <rect x="2" y="6" width="10" height="10" rx="1.8" />
      <path d="M12 10h4l3 3v3h-1" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

export function OperatorIcon() {
  return (
    <svg {...iconProps} aria-hidden="true">
      <path d="M12 21s6-6 6-10a6 6 0 1 0-12 0c0 4 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}

