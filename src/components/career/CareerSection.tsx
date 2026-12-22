import { EducationCard } from './EducationCard';
import { ExperienceTimeline } from './ExperienceTimeline';

export function CareerSection() {
  return (
    <section
      id="trayectoria"
      aria-labelledby="heading-trayectoria"
      className="mx-auto max-w-6xl border-t border-white/[0.06] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="max-w-2xl">
        <h2
          id="heading-trayectoria"
          className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.16] tracking-[-0.02em] text-[#F1F5F9]"
        >
          Trayectoria y formación
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
          Evolución continua combinando liderazgo web, docencia técnica y especialización
          en Big Data e Inteligencia Artificial.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ExperienceTimeline />
        </div>
        <div className="lg:col-span-5">
          <EducationCard />
        </div>
      </div>
    </section>
  );
}
