import { useState } from 'react';
import { Layers } from 'lucide-react';
import { STACK_LAYERS, type StackLayer } from '../../data/portfolio';

export function StackExplorer() {
  const [activeId, setActiveId] = useState<StackLayer['id']>('data');
  const activeLayer =
    STACK_LAYERS.find((layer) => layer.id === activeId) ?? STACK_LAYERS[0];

  return (
    <div
      id="stack"
      className="bento-surface flex h-full scroll-mt-24 flex-col justify-between p-6 sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-[#94A3B8]">
            <Layers className="h-4 w-4 text-[#38C6D9]" aria-hidden="true" />
            <span>Stack por capas</span>
          </div>
          <span className="font-mono text-xs text-[#64748B]">
            {STACK_LAYERS.length} capas
          </span>
        </div>

        {/* Layer selector tabs */}
        <div
          role="tablist"
          aria-label="Capas de stack técnico"
          className="mt-5 grid grid-cols-2 gap-1.5 rounded-[12px] border border-white/[0.06] bg-[#090A0F] p-1"
        >
          {STACK_LAYERS.map((layer) => {
            const selected = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                id={`tab-${layer.id}`}
                aria-selected={selected}
                aria-controls={`panel-${layer.id}`}
                onClick={() => setActiveId(layer.id)}
                className={`btn-tactile min-h-[44px] cursor-pointer px-3 py-2.5 text-left text-xs font-medium sm:text-[13px] ${
                  selected
                    ? 'border border-[#38C6D9]/35 bg-[#38C6D9]/12 text-[#F1F5F9]'
                    : 'border border-transparent text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F1F5F9]'
                }`}
              >
                {layer.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Active layer panel */}
        <div
          key={activeLayer.id}
          role="tabpanel"
          id={`panel-${activeLayer.id}`}
          aria-labelledby={`tab-${activeLayer.id}`}
          className="panel-reveal mt-6"
        >
          <h3 className="text-lg font-semibold tracking-tight text-[#F1F5F9]">
            {activeLayer.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
            {activeLayer.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Tecnologías de ${activeLayer.name}`}>
            {activeLayer.items.map((tech) => (
              <li key={tech} className="stack-chip px-3 py-1.5">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-1 border-t border-white/[0.06] pt-4 font-mono text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
        <span>Enfoque híbrido</span>
        <span className="text-[#94A3B8]">Python · SQL · React · IA</span>
      </div>
    </div>
  );
}
