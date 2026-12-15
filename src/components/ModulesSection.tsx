import { useState } from 'react';
import { MODULE_GROUPS, ModuleItem } from '../data/ptfData';

export function ModulesSection() {
  const [selectedModule, setSelectedModule] = useState<ModuleItem | null>(null);

  return (
    <section id="modules" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-mono-sm text-light-secondary uppercase">
          Master Development Brief
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
          All 16 core software modules
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
          Organized across Knowledge, 3D Academies, Officiating &amp; Hardware Simulation, and Federation
          Administration. Select any module to inspect its release phase, owners, and compliance boundary.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MODULE_GROUPS.map((group) => (
          <div
            key={group.id}
            className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col gap-3"
          >
            <div
              className={`font-label text-label-md uppercase ${
                group.accent === 'primary' ? 'text-light-primary' : 'text-light-secondary'
              }`}
            >
              {group.title}
            </div>
            <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface">
              {group.items.map((mod) => (
                <li key={mod.number}>
                  <button
                    type="button"
                    onClick={() => setSelectedModule(mod)}
                    className="w-full text-left rounded-sm px-2 py-1.5 -mx-2 hover:bg-light-surface-container-lowest transition-colors flex items-baseline justify-between gap-2 group"
                  >
                    <span>
                      <strong>
                        {mod.number}. {mod.name}
                      </strong>{' '}
                      <span className="text-light-on-surface-variant">— {mod.shortDesc}</span>
                    </span>
                    <span className="font-mono text-mono-sm text-light-secondary opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                      Spec →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {selectedModule && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="module-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedModule(null)}
        >
          <div
            className="max-w-lg w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-3">
              <div>
                <div className="font-mono text-mono-sm text-light-secondary">
                  MODULE {String(selectedModule.number).padStart(2, '0')} · {selectedModule.phase}
                </div>
                <h3 id="module-modal-title" className="font-headline text-headline-sm text-light-on-surface">
                  {selectedModule.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedModule(null)}
                aria-label="Close module specification"
                className="w-8 h-8 rounded-sm border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              {selectedModule.shortDesc}
            </p>

            <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col gap-1">
              <div className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Primary Role Owners
              </div>
              <div className="font-label text-label-md text-light-on-surface">{selectedModule.owners}</div>
            </div>

            <div className="rounded-sm bg-light-surface-variant/60 border border-light-outline-variant p-3 flex flex-col gap-1">
              <div className="font-mono text-mono-sm text-light-primary uppercase">
                Source &amp; Governance Boundary
              </div>
              <p className="font-body text-body-sm text-light-on-surface">
                {selectedModule.complianceNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
