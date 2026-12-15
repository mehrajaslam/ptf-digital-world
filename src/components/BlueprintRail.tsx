import { LocalizedStrings } from '../data/ptfData';

interface BlueprintRailProps {
  copy: LocalizedStrings;
  activeSection: string;
}

const RAIL_LINKS = [
  { id: 'equipment-showcase', label: 'Taekwondo Gear Showcase' },
  { id: 'leadership', label: 'Heads of PTF (Leadership)' },
  { id: 'training-3d', label: '3D Training (Beginner–Advance)' },
  { id: 'workbench', label: 'Interactive Workbench' },
  { id: 'domain-poomsae', label: '01 · Poomsae & Dan Rules' },
  { id: 'domain-kyorugi', label: '02 · Kyorugi Rules' },
  { id: 'domain-virtual', label: '03 · Virtual Taekwondo' },
  { id: 'domain-ir', label: '04 · International Referees' },
  { id: 'domain-coaches', label: '05 · Coaches & Masters' },
  { id: 'roles', label: '6 User Pathways' },
  { id: 'athletes', label: 'Athlete Ranking & Profiles' },
  { id: 'passport-generator', label: 'Digital Passport Generator' },
  { id: 'news', label: 'Federation News & Media' },
  { id: 'modules', label: '16 Core Modules' },
  { id: 'governance', label: 'Source & Governance' },
  { id: 'architecture', label: 'Tech Stack & AI' },
  { id: 'roadmap', label: '26-Week Roadmap' },
];

export function BlueprintRail({ copy, activeSection }: BlueprintRailProps) {
  return (
    <aside className="lg:col-span-3 lg:sticky lg:top-24 rounded-md bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
        <span className="font-label text-label-md uppercase text-light-on-surface">{copy.rail.title}</span>
        <span className="font-mono text-mono-sm text-light-secondary tabular-nums">v2026.12</span>
      </div>

      <nav aria-label="Blueprint sections" className="flex flex-col gap-1">
        {RAIL_LINKS.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`flex items-center justify-between rounded-sm px-3 py-1.5 font-label text-label-md transition-colors duration-state-change ${
                isActive
                  ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-lowest hover:text-light-on-surface'
              }`}
            >
              <span>{link.label}</span>
              {isActive && (
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              )}
            </a>
          );
        })}
      </nav>

      <div className="pt-3 border-t border-light-outline-variant">
        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
          {copy.rail.disclaimer}
        </p>
      </div>
    </aside>
  );
}
