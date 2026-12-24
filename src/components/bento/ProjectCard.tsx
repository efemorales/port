import { ArrowUpRight } from 'lucide-react';
import type { ProjectCase } from '../../data/portfolio';

interface ProjectCardProps {
  project: ProjectCase;
  variant: 'featured' | 'compact' | 'wide';
}

export function ProjectCard({ project, variant }: ProjectCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <article className="bento-surface bento-interactive flex h-full flex-col justify-between p-6 sm:p-7">
      <div>
        {/* Top metadata row: domain + metric */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#64748B]">{project.domain}</p>
            <h3
              className={`mt-2 font-semibold tracking-tight text-[#F1F5F9] ${
                isFeatured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
              }`}
            >
              {project.title}
            </h3>
          </div>

          <div className="shrink-0 rounded-[10px] border border-[#38C6D9]/25 bg-[#38C6D9]/[0.08] px-3 py-2 text-left">
            <div className="font-mono text-sm font-medium text-[#38C6D9] tabular-nums sm:text-base">
              {project.metric}
            </div>
            <div className="font-mono text-[11px] text-[#94A3B8]">
              {project.metricLabel}
            </div>
          </div>
        </div>

        <p className="mt-4 max-w-[62ch] text-sm leading-[1.65] text-[#94A3B8] sm:text-[15px]">
          {project.summary}
        </p>

        <ul className="mt-5 space-y-2.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38C6D9]/80"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
        <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías usadas">
          {project.stack.map((tech) => (
            <li key={tech} className="stack-chip px-2.5 py-1 text-xs">
              {tech}
            </li>
          ))}
        </ul>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile inline-flex items-center gap-1 text-xs font-medium text-[#38C6D9] hover:text-[#52D3E4]"
          >
            Ver detalle
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
