import { PROJECT_CASES } from '../../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { StackExplorer } from './StackExplorer';

export function BentoSection() {
  const [ecommerceCase, dataUiCase, teachingLabCase] = PROJECT_CASES;

  return (
    <section
      id="trabajo"
      aria-labelledby="heading-trabajo"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="max-w-2xl">
        <h2
          id="heading-trabajo"
          className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.16] tracking-[-0.02em] text-[#F1F5F9]"
        >
          Áreas de impacto y arquitectura técnica
        </h2>
        <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
          Selección de resultados en e-commerce, analítica aplicada y formación técnica,
          junto al mapa interactivo de herramientas por capa.
        </p>
      </div>

      {/* Asymmetric 12-column Bento Grid: 7+5 then 5+7 */}
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProjectCard project={ecommerceCase} variant="featured" />
        </div>

        <div className="lg:col-span-5">
          <StackExplorer />
        </div>

        <div className="lg:col-span-5">
          <ProjectCard project={dataUiCase} variant="compact" />
        </div>

        <div className="lg:col-span-7">
          <ProjectCard project={teachingLabCase} variant="wide" />
        </div>
      </div>
    </section>
  );
}
