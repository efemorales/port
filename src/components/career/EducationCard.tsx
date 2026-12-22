import { Globe, GraduationCap } from 'lucide-react';
import { EDUCATION, LANGUAGES } from '../../data/portfolio';

export function EducationCard() {
  return (
    <div className="flex h-full flex-col gap-4">
      {/* Education ledger */}
      <div className="bento-surface flex-1 p-6 sm:p-7">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-[#38C6D9]" aria-hidden="true" />
          <h3 className="text-lg font-semibold tracking-tight text-[#F1F5F9]">
            Formación
          </h3>
        </div>

        <ol className="mt-5 space-y-4">
          {EDUCATION.map((edu) => (
            <li
              key={`${edu.year}-${edu.degree}`}
              className="grid grid-cols-[52px_1fr] items-baseline gap-3 border-b border-white/[0.06] pb-4 last:border-b-0 last:pb-0"
            >
              <span className="font-mono text-xs font-medium text-[#38C6D9] tabular-nums">
                {edu.year}
              </span>
              <div>
                <p className="text-sm font-medium leading-snug text-[#F1F5F9]">
                  {edu.degree}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">{edu.institution}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Languages */}
      <div className="bento-surface p-6 sm:p-7">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-[#38C6D9]" aria-hidden="true" />
          <h3 className="text-base font-semibold tracking-tight text-[#F1F5F9]">
            Idiomas
          </h3>
        </div>

        <dl className="mt-4 space-y-3">
          {LANGUAGES.map((lang) => (
            <div
              key={lang.name}
              className="flex flex-wrap items-baseline justify-between gap-2"
            >
              <dt className="text-sm font-medium text-[#F1F5F9]">{lang.name}</dt>
              <dd className="font-mono text-xs text-[#94A3B8]">{lang.level}</dd>
              {lang.note && (
                <p className="w-full text-xs text-[#64748B]">{lang.note}</p>
              )}
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
