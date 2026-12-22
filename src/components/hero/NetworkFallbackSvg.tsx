export function NetworkFallbackSvg() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[16px] border border-white/[0.06] bg-[#0D0F16]"
      role="img"
      aria-label="Representación estática de red de nodos de datos"
    >
      <svg
        viewBox="0 0 480 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full opacity-85"
      >
        <g stroke="rgba(148,163,184,0.22)" strokeWidth="1">
          <line x1="90" y1="110" x2="210" y2="80" />
          <line x1="210" y1="80" x2="340" y2="120" />
          <line x1="340" y1="120" x2="390" y2="230" />
          <line x1="210" y1="80" x2="245" y2="195" />
          <line x1="90" y1="110" x2="145" y2="235" />
          <line x1="145" y1="235" x2="245" y2="195" />
          <line x1="245" y1="195" x2="340" y2="120" />
          <line x1="245" y1="195" x2="390" y2="230" />
          <line x1="145" y1="235" x2="270" y2="305" />
          <line x1="270" y1="305" x2="390" y2="230" />
          <line x1="245" y1="195" x2="270" y2="305" />
        </g>
        <g stroke="rgba(56,198,217,0.45)" strokeWidth="1.2">
          <line x1="210" y1="80" x2="245" y2="195" />
          <line x1="245" y1="195" x2="340" y2="120" />
          <line x1="245" y1="195" x2="270" y2="305" />
        </g>
        <circle cx="90" cy="110" r="3.5" fill="#64748B" />
        <circle cx="210" cy="80" r="4.5" fill="#38C6D9" />
        <circle cx="340" cy="120" r="4" fill="#38C6D9" />
        <circle cx="390" cy="230" r="3.5" fill="#94A3B8" />
        <circle cx="145" cy="235" r="3.5" fill="#64748B" />
        <circle cx="245" cy="195" r="5.5" fill="#38C6D9" />
        <circle cx="270" cy="305" r="4" fill="#94A3B8" />
      </svg>
    </div>
  );
}
