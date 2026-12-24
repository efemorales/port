import { PROFILE } from '../../data/portfolio';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#090A0F]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-8 text-xs text-[#64748B] sm:px-8">
        <p className="inline-flex items-center gap-2">
          <BrandLogo className="h-5 w-5 shrink-0 text-white" />
          <span className="font-medium text-[#94A3B8]">{PROFILE.displayName}</span>
          <span className="text-white/20">/</span>
          <span>{PROFILE.location}</span>
        </p>
      </div>
    </footer>
  );
}
