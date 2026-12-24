import { PROFILE } from '../../data/portfolio';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { href: '#trabajo', label: 'Trabajo' },
  { href: '#stack', label: 'Stack' },
  { href: '#trayectoria', label: 'Trayectoria' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#090A0F]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          className="group inline-flex min-h-[44px] items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[#F1F5F9] transition-colors duration-200 hover:text-[#38C6D9]"
        >
          <BrandLogo className="h-7 w-7 shrink-0 text-white transition-transform duration-200 group-hover:scale-[1.04] group-hover:text-[#38C6D9]" />
          <span>{PROFILE.displayName}</span>
        </a>

        <nav aria-label="Navegación principal" className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-[10px] px-3.5 text-sm text-[#94A3B8] transition-colors duration-200 hover:bg-white/[0.04] hover:text-[#F1F5F9]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contacto"
            className="btn-tactile ml-2 inline-flex min-h-[44px] items-center border border-white/[0.12] bg-[#11131C] px-4 text-sm font-medium text-[#F1F5F9] hover:border-[#38C6D9]/40 hover:bg-[#171A26]"
          >
            Contactar
          </a>
        </nav>
      </div>
    </header>
  );
}
