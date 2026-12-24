import { lazy, Suspense, useRef, type PointerEvent } from 'react';
import { ArrowDownRight, Linkedin, MapPin } from 'lucide-react';
import { KPIS, PROFILE } from '../../data/portfolio';
import { useInViewport } from '../../hooks/useInViewport';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { PointerNormalized } from './DataNetworkScene';
import { NetworkFallbackSvg } from './NetworkFallbackSvg';

const DataNetworkCanvas = lazy(() =>
  import('./DataNetworkCanvas').then((m) => ({ default: m.DataNetworkCanvas }))
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<PointerNormalized>({ x: 0, y: 0, active: false });

  const inViewport = useInViewport(sectionRef, '120px');
  const reducedMotion = useReducedMotion();

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-b border-white/[0.06]"
    >
      {/* Subtle radial depth cue behind the 3D network — no neon wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(620px circle at 76% 42%, rgba(56, 198, 217, 0.07), transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Editorial column */}
          <div className="lg:col-span-7">
            <div className="hero-stagger hero-stagger-1 inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-[#94A3B8]">
              <span className="inline-flex items-center gap-2 font-mono text-[#F1F5F9]">
                <span
                  className="h-2 w-2 rounded-full bg-[#34D399]"
                  aria-hidden="true"
                />
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[#64748B]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="hero-stagger hero-stagger-2 mt-6 text-[clamp(2.35rem,5vw,4.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F1F5F9]">
              {PROFILE.headline}
            </h1>

            <p className="hero-stagger hero-stagger-3 mt-5 max-w-[60ch] text-base leading-[1.65] text-[#94A3B8] sm:text-[17px]">
              {PROFILE.positioning}
            </p>

            <div className="hero-stagger hero-stagger-4 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#trabajo"
                className="btn-tactile inline-flex min-h-[44px] items-center gap-2 bg-[#38C6D9] px-5 py-2.5 text-sm font-semibold text-[#090A0F] hover:bg-[#52D3E4]"
              >
                Explorar proyectos y stack
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex min-h-[44px] items-center gap-2 border border-white/[0.12] bg-[#11131C] px-5 py-2.5 text-sm font-medium text-[#F1F5F9] hover:border-white/[0.22] hover:bg-[#171A26]"
              >
                <Linkedin className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Interactive 3D Data Network stage */}
          <div className="relative h-[280px] sm:h-[340px] lg:col-span-5 lg:h-[420px]">
            <Suspense fallback={<NetworkFallbackSvg />}>
              <DataNetworkCanvas
                pointerRef={pointerRef}
                inViewport={inViewport}
                reducedMotion={reducedMotion}
              />
            </Suspense>
            <div className="pointer-events-none absolute bottom-3 right-3 rounded-[6px] border border-white/[0.08] bg-[#090A0F]/80 px-2.5 py-1 font-mono text-[11px] text-[#64748B] backdrop-blur-sm">
              data-mesh · 64 nodos
            </div>
          </div>
        </div>

        {/* Telemetry KPI HUD */}
        <dl className="mt-12 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-4 lg:mt-16">
          {KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="bento-surface flex flex-col justify-between px-5 py-4"
            >
              <dt className="text-sm font-medium text-[#94A3B8]">{kpi.label}</dt>
              <dd className="mt-2 font-mono text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#F1F5F9] tabular-nums">
                {kpi.value}
              </dd>
              <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                {kpi.detail}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
