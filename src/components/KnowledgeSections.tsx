import { useState } from 'react';
import {
  COACH_AND_EXAMINER_CURRICULA,
  KYORUGI_TRAINING_MATRIX,
  POOMSAE_CATALOG,
  WT_REFEREE_COMMANDS,
} from '../data/ptfData';
import {
  IR_IVR_PROTOCOL,
  KUKKIWON_TCON_REQUIREMENTS,
  KYORUGI_SCORING_POINTS,
  KYORUGI_TIEBREAKERS,
  OLYMPIC_WEIGHT_DIVISIONS,
  VIRTUAL_TKD_SPECS,
} from '../data/taekwondoKnowledge';

type PoomsaeSeriesFilter = 'All' | 'Taegeuk (Colour-Belt)' | 'Yudanja (Black-Belt)';

export function KnowledgeSections() {
  const [poomsaeFilter, setPoomsaeFilter] = useState<PoomsaeSeriesFilter>('All');

  const visibleForms = POOMSAE_CATALOG.filter(
    (form) => poomsaeFilter === 'All' || form.series === poomsaeFilter
  );

  return (
    <section id="knowledge-domains" className="scroll-mt-24 flex flex-col gap-12">
      {/* Section Header + Quick Jump Bar */}
      <div className="flex flex-col gap-4 border-b border-light-outline-variant pb-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-light-secondary uppercase">
            Authentic WT · ATU · Kukkiwon Knowledge Base
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            Official rules, syllabi &amp; standards by discipline
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Curated directly from World Taekwondo (worldtaekwondo.org), Asian Taekwondo Union
            (asiantaekwondo.org), and Kukkiwon / TCON (kukkiwon.or.kr) across all five core pillars.
          </p>
        </div>

        <nav aria-label="Discipline knowledge sections" className="flex flex-wrap gap-2">
          {[
            { href: '#domain-poomsae', label: '01. Poomsae & Dan' },
            { href: '#domain-kyorugi', label: '02. Kyorugi Rules' },
            { href: '#domain-virtual', label: '03. Virtual Taekwondo' },
            { href: '#domain-ir', label: '04. International Referees (IR)' },
            { href: '#domain-coaches', label: '05. Coaches & Masters' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-sm bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* 1. POOMSAE SECTION */}
      <article id="domain-poomsae" className="scroll-mt-24 flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-light-primary uppercase">
              01 · Kukkiwon &amp; World Taekwondo Poomsae (2024 Rules)
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Poomsae Curriculum, WT 10.0 Scoring &amp; TCON Dan Standards
            </h3>
          </div>

          <div
            role="group"
            aria-label="Filter Poomsae forms"
            className="inline-flex flex-wrap gap-1 rounded bg-light-surface-container p-1 border border-light-outline-variant"
          >
            {(['All', 'Taegeuk (Colour-Belt)', 'Yudanja (Black-Belt)'] as PoomsaeSeriesFilter[]).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setPoomsaeFilter(f)}
                  className={`px-3 py-1 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap ${
                    poomsaeFilter === f
                      ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {f}
                </button>
              )
            )}
          </div>
        </div>

        {/* WT Poomsae 10.0 Scoring Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-primary">WT SCORING (10.0 MAX)</span>
            <div className="font-title text-title-md text-light-on-surface">
              4.0 Accuracy + 6.0 Presentation
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Recognized Poomsae ≤ 90s; Freestyle Poomsae 90–100s with music &amp; acrobatics.
            </p>
          </div>
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-secondary">0.1 MINOR DEDUCTION</span>
            <div className="font-title text-title-md text-light-on-surface">
              Stance &amp; Timing Precision
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Slight stance angle deviation, minor balance wobble, or imprecise block height.
            </p>
          </div>
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-error">0.3 MAJOR DEDUCTION</span>
            <div className="font-title text-title-md text-light-on-surface">
              Sequence, Balance &amp; Pause
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Omitted/changed move, fall or touching mat, pause &gt; 3 seconds, or wrong stance/height.
            </p>
          </div>
        </div>

        {/* Complete 17-Form Kukkiwon Poomsae Table */}
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                <th className="py-3 px-4 font-label text-label-sm uppercase text-light-on-surface">
                  Form
                </th>
                <th className="py-3 px-4 font-label text-label-sm uppercase text-light-on-surface">
                  Grade
                </th>
                <th className="py-3 px-4 font-label text-label-sm uppercase text-light-on-surface">
                  Trigram / Symbol
                </th>
                <th className="py-3 px-4 font-label text-label-sm uppercase text-light-on-surface">
                  Floor Pattern
                </th>
                <th className="py-3 px-4 font-label text-label-sm uppercase text-light-on-surface">
                  Core Movements
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
              {visibleForms.map((form) => (
                <tr key={form.id}>
                  <td className="py-2.5 px-4 font-medium text-light-on-surface whitespace-nowrap">
                    {form.name}{' '}
                    <span className="text-light-on-surface-variant font-normal">({form.korean})</span>
                  </td>
                  <td className="py-2.5 px-4 font-mono text-mono-sm text-light-secondary whitespace-nowrap">
                    {form.grade}
                  </td>
                  <td className="py-2.5 px-4 text-light-on-surface">{form.symbol}</td>
                  <td className="py-2.5 px-4 font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
                    {form.floorPattern}
                  </td>
                  <td className="py-2.5 px-4 text-light-on-surface-variant">{form.keyMovements}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Kukkiwon TCON Dan Promotion Time-in-Grade & Age Requirements */}
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-title text-title-md text-light-on-surface">
              Kukkiwon TCON Dan Promotion Waiting Period &amp; Minimum Age
            </h4>
            <span className="font-mono text-mono-sm text-light-secondary">KUKKIWON.OR.KR · TCON.NET</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant">
                  <th className="py-2 px-3 font-label text-label-sm uppercase text-light-on-surface">
                    Target Rank
                  </th>
                  <th className="py-2 px-3 font-label text-label-sm uppercase text-light-on-surface">
                    Waiting Period
                  </th>
                  <th className="py-2 px-3 font-label text-label-sm uppercase text-light-on-surface">
                    Minimum Age
                  </th>
                  <th className="py-2 px-3 font-label text-label-sm uppercase text-light-on-surface">
                    Syllabus Scope
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
                {KUKKIWON_TCON_REQUIREMENTS.map((req) => (
                  <tr key={req.target}>
                    <td className="py-2 px-3 font-medium text-light-on-surface whitespace-nowrap">
                      {req.target}
                    </td>
                    <td className="py-2 px-3 font-mono text-mono-sm text-light-primary">
                      {req.waitingPeriod}
                    </td>
                    <td className="py-2 px-3 font-mono text-mono-sm text-light-secondary">
                      {req.minAge}
                    </td>
                    <td className="py-2 px-3 text-light-on-surface-variant">{req.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </article>

      {/* 2. KYORUGI SECTION */}
      <article id="domain-kyorugi" className="scroll-mt-24 flex flex-col gap-5 pt-4 border-t border-light-outline-variant">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-light-primary uppercase">
            02 · World Taekwondo &amp; Asian Taekwondo Union Kyorugi
          </span>
          <h3 className="font-headline text-headline-md text-light-on-surface">
            Kyorugi Competition Rules, Weight Divisions &amp; 9-Category Training
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3">
            <div className="font-mono text-mono-sm text-light-primary">
              BEST-OF-3 ROUNDS (2 MIN · 1 MIN REST) · SCORING VALUES
            </div>
            <ul className="flex flex-col gap-2 font-body text-body-sm">
              {KYORUGI_SCORING_POINTS.map((item) => (
                <li
                  key={item.points}
                  className="flex items-start gap-3 border-b border-light-outline-variant pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-mono-sm font-semibold text-light-primary whitespace-nowrap w-12">
                    {item.points}
                  </span>
                  <span className="text-light-on-surface-variant">{item.action}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-sm bg-light-surface-variant/60 border border-light-outline-variant p-3 font-body text-body-sm text-light-on-surface">
              <strong>Gam-jeom Limit:</strong> Accumulating <strong>5 Gam-jeoms</strong> in a single round
              forfeits that round to the opponent.
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-2">
              <div className="font-mono text-mono-sm text-light-secondary">
                ROUND TIE-BREAKER (SUPERIORITY PRIORITY)
              </div>
              <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                {KYORUGI_TIEBREAKERS.map((tb) => (
                  <li key={tb}>{tb}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-2">
              <div className="font-mono text-mono-sm text-light-secondary">
                WT OLYMPIC WEIGHT DIVISIONS (8 CLASSES)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-sm">
                <div>
                  <div className="font-label text-label-md text-light-on-surface">Men’s Divisions</div>
                  <div className="text-light-on-surface-variant">
                    {OLYMPIC_WEIGHT_DIVISIONS.men.join(' · ')}
                  </div>
                </div>
                <div>
                  <div className="font-label text-label-md text-light-on-surface">Women’s Divisions</div>
                  <div className="text-light-on-surface-variant">
                    {OLYMPIC_WEIGHT_DIVISIONS.women.join(' · ')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 9-Category Kyorugi Technical Matrix */}
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                <th className="py-3 px-4 font-label text-label-sm uppercase text-light-on-surface">
                  Kyorugi Training Category
                </th>
                <th className="py-3 px-4 font-label text-label-sm uppercase text-light-on-surface">
                  Technical Curriculum Content
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
              {KYORUGI_TRAINING_MATRIX.map((row) => (
                <tr key={row.category}>
                  <td className="py-2.5 px-4 font-medium text-light-on-surface whitespace-nowrap">
                    {row.category}
                  </td>
                  <td className="py-2.5 px-4 text-light-on-surface-variant">{row.content}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      {/* 3. VIRTUAL TAEKWONDO SECTION */}
      <article id="domain-virtual" className="scroll-mt-24 flex flex-col gap-5 pt-4 border-t border-light-outline-variant">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              03 · World Taekwondo Virtual Taekwondo (May 2025 Reference)
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface">
              Isolated Non-Contact Virtual Combat, 1,000 HP Gauge &amp; Match Operators
            </h3>
          </div>
          <span className="rounded-sm bg-light-secondary-container text-light-on-secondary-container px-2.5 py-1 font-mono text-mono-sm">
            STRICTLY SEPARATED FROM KYORUGI
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {VIRTUAL_TKD_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-2"
            >
              <span className="font-mono text-mono-sm text-light-secondary uppercase">{spec.label}</span>
              <div className="font-title text-title-md text-light-on-surface">{spec.value}</div>
              <p className="font-body text-body-sm text-light-on-surface-variant">{spec.detail}</p>
            </div>
          ))}
        </div>
      </article>

      {/* 4. INTERNATIONAL REFEREES (IR) SECTION */}
      <article id="domain-ir" className="scroll-mt-24 flex flex-col gap-5 pt-4 border-t border-light-outline-variant">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-light-secondary uppercase">
            04 · WT &amp; ATU International Referee Education · Taekwondo Canada Cases
          </span>
          <h3 className="font-headline text-headline-md text-light-on-surface">
            International Referee Syllabi, IVR Protest Protocols &amp; Korean Commands
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {IR_IVR_PROTOCOL.map((item) => (
            <div
              key={item.title}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-1.5"
            >
              <h4 className="font-title text-title-md text-light-on-surface">{item.title}</h4>
              <p className="font-body text-body-sm text-light-on-surface-variant">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {WT_REFEREE_COMMANDS.map((cmd) => (
            <div
              key={cmd.korean}
              className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col gap-1"
            >
              <div className="font-title text-title-md text-light-on-surface">
                {cmd.korean}{' '}
                <span className="font-normal text-light-on-surface-variant text-body-sm">
                  ({cmd.hangul})
                </span>
              </div>
              <div className="font-mono text-mono-sm text-light-primary">{cmd.meaning}</div>
              <p className="font-body text-body-sm text-light-on-surface-variant">{cmd.usage}</p>
            </div>
          ))}
        </div>
      </article>

      {/* 5. COACHES & KUKKIWON MASTERS SECTION */}
      <article id="domain-coaches" className="scroll-mt-24 flex flex-col gap-5 pt-4 border-t border-light-outline-variant">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-sm text-light-primary uppercase">
            05 · WT / ATU Coach Licensing &amp; Kukkiwon WTA Master / Examiner Courses
          </span>
          <h3 className="font-headline text-headline-md text-light-on-surface">
            Coach Certification, 40-Hour International Master &amp; 24-Hour Examiner Syllabi
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COACH_AND_EXAMINER_CURRICULA.map((track) => (
            <div
              key={track.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
                <span className="font-mono text-mono-sm text-light-primary">{track.body}</span>
                <span className="font-mono text-mono-sm text-light-secondary">{track.durationOrTier}</span>
              </div>
              <h4 className="font-title text-title-md text-light-on-surface">{track.title}</h4>
              <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant list-disc ps-4">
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
      </article>
    </section>
  );
}
