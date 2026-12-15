import { useState } from 'react';
import { ATHLETES, AthleteRecord } from '../data/ptfData';

type DisciplineFilter = 'all' | 'kyorugi' | 'poomsae';

interface AthletesSectionProps {
  onOpenInGenerator?: (athlete: AthleteRecord) => void;
}

export function AthletesSection({ onOpenInGenerator }: AthletesSectionProps) {
  const [filter, setFilter] = useState<DisciplineFilter>('all');
  const [selectedAthlete, setSelectedAthlete] = useState<AthleteRecord | null>(null);

  const featuredAthletes = ATHLETES.slice(0, 3).filter(
    (a) => filter === 'all' || a.discipline === filter
  );
  const filteredRows = ATHLETES.filter((a) => filter === 'all' || a.discipline === filter);

  const badgeBg = (color: AthleteRecord['badgeColor']) => {
    if (color === 'primary') return 'bg-light-primary text-light-on-primary';
    if (color === 'secondary') return 'bg-light-secondary text-light-on-secondary';
    return 'bg-light-tertiary text-light-on-tertiary';
  };

  return (
    <section id="athletes" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-light-secondary uppercase">
            Athlete Digital Passport &amp; National Standings
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Athlete ranking &amp; verified profiles
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Track national PTF standings, Kukkiwon Dan progression, and tournament records in one shared
            Athlete Digital Passport.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex items-center gap-1 rounded bg-light-surface-container p-1 border border-light-outline-variant"
            role="group"
            aria-label="Filter athlete rankings by discipline"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'kyorugi', label: 'Kyorugi' },
                { id: 'poomsae', label: 'Poomsae' },
              ] as { id: DisciplineFilter; label: string }[]
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                aria-pressed={filter === btn.id}
                className={`rounded-sm px-3 py-1.5 font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                  filter === btn.id
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <a
            href="#passport-generator"
            className="inline-flex items-center gap-1.5 rounded-sm bg-light-primary text-light-on-primary px-3.5 py-2 font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              badge
            </span>
            <span>Open Passport Generator</span>
          </a>
        </div>
      </div>

      {/* Featured Athlete Digital Passport Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {featuredAthletes.map((athlete) => (
          <article
            key={athlete.id}
            onClick={() => setSelectedAthlete(athlete)}
            className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4 cursor-pointer hover:border-light-primary transition-colors"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-headline text-title-md ${badgeBg(
                    athlete.badgeColor
                  )}`}
                >
                  {athlete.initials}
                </span>
                <span className="rounded-sm bg-light-secondary-container text-light-on-secondary-container px-2 py-0.5 font-mono text-mono-sm tabular-nums">
                  RANK #1 · PTF
                </span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface">{athlete.name}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {athlete.discipline === 'kyorugi' ? 'Kyorugi' : 'Recognized Poomsae'} ·{' '}
                  {athlete.division.replace('Recognized Poomsae ', '')} · {athlete.club}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-light-outline-variant">
              <div>
                <div className="font-mono text-mono-sm text-light-on-surface-variant">KUKKIWON</div>
                <div className="font-label text-label-lg text-light-on-surface">{athlete.dan}</div>
              </div>
              <div>
                <div className="font-mono text-mono-sm text-light-on-surface-variant">
                  {athlete.featuredMetricLabel}
                </div>
                <div
                  className={`font-label text-label-lg tabular-nums ${
                    athlete.discipline === 'poomsae' ? 'text-light-secondary' : 'text-light-primary'
                  }`}
                >
                  {athlete.featuredMetricValue}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* PTF National Ranking Table */}
      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
              <th className="py-3 px-4 font-label text-label-md uppercase text-light-on-surface">Rank</th>
              <th className="py-3 px-4 font-label text-label-md uppercase text-light-on-surface">
                Athlete
              </th>
              <th className="py-3 px-4 font-label text-label-md uppercase text-light-on-surface">
                Division
              </th>
              <th className="py-3 px-4 font-label text-label-md uppercase text-light-on-surface">Grade</th>
              <th className="py-3 px-4 font-label text-label-md uppercase text-light-on-surface text-right">
                Points
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
            {filteredRows.map((row) => (
              <tr
                key={row.id}
                onClick={() => setSelectedAthlete(row)}
                className="hover:bg-light-surface-container-low cursor-pointer transition-colors"
              >
                <td
                  className={`py-3 px-4 font-mono text-mono-sm tabular-nums ${
                    row.rank <= 2
                      ? 'text-light-primary'
                      : row.discipline === 'poomsae'
                      ? 'text-light-secondary'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  {String(row.rank).padStart(2, '0')}
                </td>
                <td className="py-3 px-4 font-medium text-light-on-surface">
                  {row.name} · {row.city}
                </td>
                <td className="py-3 px-4 text-light-on-surface-variant">
                  {row.discipline === 'kyorugi' ? `Kyorugi ${row.division}` : row.division}
                </td>
                <td className="py-3 px-4 text-light-on-surface">{row.dan}</td>
                <td className="py-3 px-4 font-mono text-mono-sm text-light-on-surface text-right tabular-nums">
                  {row.points.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Athlete Digital Passport Modal */}
      {selectedAthlete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="passport-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedAthlete(null)}
        >
          <div
            className="max-w-lg w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-3">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-full font-headline text-title-md ${badgeBg(
                    selectedAthlete.badgeColor
                  )}`}
                >
                  {selectedAthlete.initials}
                </span>
                <div>
                  <h3 id="passport-modal-title" className="font-headline text-headline-sm text-light-on-surface">
                    {selectedAthlete.name}
                  </h3>
                  <div className="font-mono text-mono-sm text-light-secondary">
                    DIGITAL PASSPORT · {selectedAthlete.kukkiwonId}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAthlete(null)}
                aria-label="Close passport modal"
                className="w-8 h-8 rounded-sm border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3">
              <div>
                <div className="font-mono text-mono-sm text-light-on-surface-variant">CLUB</div>
                <div className="font-label text-label-md text-light-on-surface">{selectedAthlete.club}</div>
              </div>
              <div>
                <div className="font-mono text-mono-sm text-light-on-surface-variant">KUKKIWON</div>
                <div className="font-label text-label-md text-light-on-surface">{selectedAthlete.dan}</div>
              </div>
              <div>
                <div className="font-mono text-mono-sm text-light-on-surface-variant">PTF POINTS</div>
                <div className="font-label text-label-md text-light-primary tabular-nums">
                  {selectedAthlete.points.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Verified Event Records
              </div>
              <ul className="flex flex-col gap-2">
                {selectedAthlete.recentEvents.map((ev) => (
                  <li
                    key={ev.event}
                    className="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-2 flex items-center justify-between gap-2 text-body-sm"
                  >
                    <span className="text-light-on-surface font-medium">{ev.event}</span>
                    <span className="font-mono text-mono-sm text-light-secondary whitespace-nowrap">
                      {ev.result} · {ev.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              {selectedAthlete.passportNotes}
            </p>

            {onOpenInGenerator && (
              <div className="pt-2 border-t border-light-outline-variant flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onOpenInGenerator(selectedAthlete);
                    setSelectedAthlete(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-light-primary text-light-on-primary px-4 py-2 font-label text-label-md hover:bg-light-primary-container transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    edit_document
                  </span>
                  <span>Edit &amp; Export in Passport Generator</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
