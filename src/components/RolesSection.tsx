import { useState } from 'react';
import {
  COACH_AND_EXAMINER_CURRICULA,
  ROLE_PATHWAYS,
  RolePathway,
} from '../data/ptfData';

export function RolesSection() {
  const [selectedRole, setSelectedRole] = useState<RolePathway | null>(null);
  const [showCoachCurricula, setShowCoachCurricula] = useState(false);

  return (
    <section id="roles" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-light-secondary uppercase">
            Role-Based Access &amp; Shared Profile
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Six connected roles on one unified platform
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowCoachCurricula((v) => !v)}
          className="px-3.5 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap"
        >
          {showCoachCurricula
            ? 'Hide Coach & Examiner Curricula'
            : 'WT / ATU Coach & Kukkiwon Master Syllabi'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ROLE_PATHWAYS.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => setSelectedRole(role)}
            className="text-left rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-2 hover:border-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span
              className={`material-symbols-outlined text-[22px] ${
                role.accent === 'primary' ? 'text-light-primary' : 'text-light-secondary'
              }`}
              aria-hidden="true"
            >
              {role.icon}
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">{role.title}</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">{role.summary}</p>
            <span className="pt-1 font-mono text-mono-sm text-light-secondary">
              Inspect pathway &amp; guardrails →
            </span>
          </button>
        ))}
      </div>

      {showCoachCurricula && (
        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
            <div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Official Coach, International Master &amp; Dan Examiner Curricula
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Extracted from World Taekwondo (WT), Asian Taekwondo Union (ATU), and Kukkiwon World
                Taekwondo Academy (WTA).
              </p>
            </div>
            <span className="font-mono text-mono-sm text-light-secondary">WT · ATU · KUKKIWON WTA</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COACH_AND_EXAMINER_CURRICULA.map((track) => (
              <div
                key={track.id}
                className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-primary">{track.body}</span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {track.durationOrTier}
                  </span>
                </div>
                <h4 className="font-title text-title-md text-light-on-surface">{track.title}</h4>
                <ul className="flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant list-disc ps-4">
                  {track.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                  {track.modulesCovered.map((mod) => (
                    <li key={mod}>{mod}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Role Pathway Inspector Modal */}
      {selectedRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedRole(null)}
        >
          <div
            className="max-w-lg w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`material-symbols-outlined text-[24px] ${
                    selectedRole.accent === 'primary' ? 'text-light-primary' : 'text-light-secondary'
                  }`}
                  aria-hidden="true"
                >
                  {selectedRole.icon}
                </span>
                <h3 id="role-modal-title" className="font-headline text-headline-sm text-light-on-surface">
                  {selectedRole.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                aria-label="Close role pathway dialog"
                className="w-8 h-8 rounded-sm border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">{selectedRole.summary}</p>

            <div className="flex flex-col gap-2">
              <div className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Unlocked Core Modules
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedRole.unlockedModules.map((mod) => (
                  <span
                    key={mod}
                    className="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-2.5 py-1 font-mono text-mono-sm text-light-on-surface"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-sm bg-light-surface-variant/60 border border-light-outline-variant p-3">
              <div className="font-mono text-mono-sm text-light-primary uppercase mb-1">
                Governance &amp; Safety Guardrail
              </div>
              <p className="font-body text-body-sm text-light-on-surface">{selectedRole.guardrail}</p>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant">
              <span className="font-body text-body-sm text-light-on-surface-variant">
                {selectedRole.sampleAction}
              </span>
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                className="px-4 py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
