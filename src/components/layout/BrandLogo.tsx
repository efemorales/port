interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-7 w-7' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="14" fill="#11131C" />
      <rect
        x="1.25"
        y="1.25"
        width="61.5"
        height="61.5"
        rx="12.75"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="2.5"
      />
      <g stroke="#38C6D9" strokeOpacity="0.52" strokeWidth="2.6" strokeLinecap="round">
        <line x1="17" y1="22" x2="34" y2="17" />
        <line x1="34" y1="17" x2="47" y2="30" />
        <line x1="17" y1="22" x2="26" y2="45" />
        <line x1="26" y1="45" x2="47" y2="30" />
        <line x1="34" y1="17" x2="26" y2="45" />
      </g>
      <circle cx="17" cy="22" r="4" fill="#94A3B8" />
      <circle cx="34" cy="17" r="5" fill="#38C6D9" />
      <circle cx="47" cy="30" r="4.5" fill="#F1F5F9" />
      <circle cx="26" cy="45" r="4.5" fill="#38C6D9" />
    </svg>
  );
}
