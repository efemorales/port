import { EXPERIENCE } from '../../data/portfolio';

export function ExperienceTimeline() {
  return (
    <div className="bento-surface h-full p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight text-[#F1F5F9]">
          Experiencia profesional
        </h3>
        <span className="font-mono text-xs text-[#64748B] tabular-nums">
          2017 – Actualidad
        </span>
      </div>

      <ol className="mt-6 divide-y divide-white/[0.06]">
        {EXPERIENCE.map((item) => (
          <li
            key={`${item.organization}-${item.period}`}
            className="py-5 first:pt-0 last:pb-0"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h4 className="text-base font-semibold text-[#F1F5F9]">
                {item.role}
              </h4>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] tabular-nums">
                {item.current && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#34D399]"
                    aria-hidden="true"
                  />
                )}
                {item.period}
              </span>
            </div>

            <p className="mt-1 text-sm font-medium text-[#38C6D9]">
              {item.organization}
            </p>

            <ul className="mt-3 space-y-2">
              {item.summary.map((point) => (
                <li
                  key={point}
                  className="text-sm leading-relaxed text-[#94A3B8]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
