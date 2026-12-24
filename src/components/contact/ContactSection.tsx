import { useState } from 'react';
import { Check, Copy, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Fallback silently if clipboard API is unavailable
    }
  };

  return (
    <section
      id="contacto"
      aria-labelledby="heading-contacto"
      className="mx-auto max-w-6xl border-t border-white/[0.06] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="bento-surface relative overflow-hidden p-5 sm:p-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-[#34D399]">
              <span className="h-2 w-2 rounded-full bg-[#34D399]" aria-hidden="true" />
              {PROFILE.location}
            </p>
            <h2
              id="heading-contacto"
              className="mt-3 text-[clamp(1.6rem,3vw,2.35rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#F1F5F9]"
            >
              Hablemos de datos, producto web o incorporación a tu equipo
            </h2>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Abierto a oportunidades en Data Analytics / Engineering, Desarrollo Frontend
              con React y proyectos donde conectar analítica con interfaz marque la diferencia.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <button
              type="button"
              onClick={() => handleCopy('email', PROFILE.contact.email)}
              className="btn-tactile flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 border border-white/[0.12] bg-[#090A0F] px-3.5 py-3 text-left text-sm text-[#F1F5F9] hover:border-[#38C6D9]/45 hover:bg-[#171A26] sm:gap-3 sm:px-4"
            >
              <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#38C6D9]" aria-hidden="true" />
                <span className="truncate font-mono text-xs sm:text-[13px]">
                  {PROFILE.contact.email}
                </span>
              </span>
              <span
                aria-live="polite"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-[#94A3B8]"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                    <span className="text-[#34D399]">Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy('phone', PROFILE.contact.phone)}
              className="btn-tactile flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 border border-white/[0.1] bg-[#090A0F] px-3.5 py-3 text-left text-sm text-[#CBD5E1] hover:border-white/[0.2] hover:bg-[#171A26] sm:gap-3 sm:px-4"
            >
              <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                <span className="truncate font-mono text-xs sm:text-[13px]">
                  {PROFILE.contact.phone}
                </span>
              </span>
              <span
                aria-live="polite"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-[#94A3B8]"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                    <span className="text-[#34D399]">Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </span>
            </button>

            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#38C6D9] px-4 py-3 text-sm font-semibold text-[#090A0F] hover:bg-[#52D3E4]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              Perfil de LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
