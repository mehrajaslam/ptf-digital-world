import { useState } from 'react';
import { ROADMAP_PHASES } from '../data/ptfData';

export function RoadmapSection() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<number>(1);
  const activePhase = ROADMAP_PHASES.find((p) => p.id === selectedPhaseId) ?? ROADMAP_PHASES[0];

  return (
    <section id="roadmap" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-mono-sm text-light-secondary uppercase">
          26-Week Indicative Delivery Plan
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
          Phased rollout from core learning to 3D arena
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
          Select any phase to inspect its scope. Release 1 prioritizes authentication, Knowledge Centre,
          Poomsae, and Kyorugi on a schema ready for 3D and AI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          className="lg:col-span-5 flex flex-col gap-2"
          role="tablist"
          aria-label="Development roadmap phases"
        >
          {ROADMAP_PHASES.map((phase) => {
            const isSelected = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedPhaseId(phase.id)}
                className={`text-left rounded-sm px-4 py-3 border flex items-center justify-between gap-3 transition-colors duration-state-change ${
                  isSelected
                    ? 'bg-light-surface-container-lowest border-light-primary text-light-on-surface'
                    : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="font-label text-label-lg">{phase.label}</span>
                <span
                  className={`font-mono text-mono-sm tabular-nums shrink-0 ${
                    isSelected ? 'text-light-primary' : ''
                  }`}
                >
                  {phase.weeksShort}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="lg:col-span-7 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
            <span className="font-mono text-mono-md text-light-primary tabular-nums">
              {activePhase.weeksHeader}
            </span>
            <span className="rounded-sm bg-light-secondary-container text-light-on-secondary-container px-2.5 py-0.5 font-label text-label-sm">
              {activePhase.releaseBadge}
            </span>
          </div>
          <h3 className="font-headline text-headline-md text-light-on-surface">{activePhase.title}</h3>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {activePhase.desc}
          </p>
          <div className="pt-3 border-t border-light-outline-variant flex flex-wrap gap-2">
            {activePhase.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-2.5 py-1 font-mono text-mono-sm text-light-on-surface"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
