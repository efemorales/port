import { PROFILE } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#090A0F]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-[#64748B] sm:flex-row sm:items-center sm:px-8">
        <p>
          <span className="font-medium text-[#94A3B8]">{PROFILE.fullName}</span>
          <span className="mx-2 text-white/20">/</span>
          <span>{PROFILE.location}</span>
        </p>
        <p className="font-mono">React · Tailwind · React Three Fiber</p>
      </div>
    </footer>
  );
}
