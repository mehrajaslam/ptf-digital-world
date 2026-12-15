import { useState } from 'react';
import {
  PTF_ELECTION_COUNCIL_IMAGE,
  PTF_EXECUTIVE_ROSTER,
  PTF_PRINCIPAL_HEADS,
} from '../data/ptfLeadershipData';
import { SafeImage } from './SafeImage';

export function LeadershipSection() {
  const [viewMode, setViewMode] = useState<'principals' | 'council'>('principals');

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="scroll-mt-24 flex flex-col gap-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-mono-sm uppercase text-light-primary">
              OFFICIAL FEDERATION LEADERSHIP · PAKISTANTAEKWONDO.COM
            </span>
            <span className="rounded-sm bg-light-secondary-container text-light-on-secondary-container px-2 py-0.5 font-label text-label-sm uppercase">
              2026–2030 Elected Body
            </span>
          </div>
          <h2
            id="leadership-heading"
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
          >
            Heads of Pakistan Taekwondo Federation (PTF)
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-3xl text-pretty">
            Official elected office bearers leading Pakistan Taekwondo Federation governance,
            national championships, international WT/ATU representation, and provincial commissions.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="PTF Leadership Views"
          className="inline-flex rounded bg-light-surface-container border border-light-outline-variant p-1 shrink-0 self-start md:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'principals'}
            onClick={() => setViewMode('principals')}
            className={`px-3 py-1.5 rounded-sm font-label text-label-md whitespace-nowrap transition-colors duration-state-change ${
              viewMode === 'principals'
                ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Principal Heads (5)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'council'}
            onClick={() => setViewMode('council')}
            className={`px-3 py-1.5 rounded-sm font-label text-label-md whitespace-nowrap transition-colors duration-state-change ${
              viewMode === 'council'
                ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Executive Council & VPs
          </button>
        </div>
      </div>

      {viewMode === 'principals' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {PTF_PRINCIPAL_HEADS.map((head, index) => (
            <article
              key={head.id}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-light-primary"
            >
              <div>
                <div className="relative aspect-[4/5] w-full bg-light-surface-container overflow-hidden border-b border-light-outline-variant">
                  <SafeImage
                    src={head.image}
                    alt={`${head.name} — ${head.designation}`}
                    fallbackLabel={head.shortBadge}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-sm bg-light-inverse-surface/90 text-light-inverse-on-surface px-2 py-0.5 font-mono text-mono-sm uppercase">
                    0{index + 1} · {head.shortBadge}
                  </span>
                </div>

                <div className="p-4 flex flex-col gap-2">
                  <div className="font-mono text-mono-sm text-light-secondary uppercase">
                    {head.term}
                  </div>
                  <h3 className="font-headline text-title-md text-light-on-surface leading-snug">
                    {head.name}
                  </h3>
                  <div className="font-label text-label-md text-light-primary">
                    {head.designation}
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {head.portfolio}
                  </p>
                </div>
              </div>

              <div className="px-4 py-2.5 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  PTF Office Bearer
                </span>
                <a
                  href={head.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-sm text-light-tertiary hover:underline whitespace-nowrap"
                >
                  Official Bio
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest flex flex-col">
            <SafeImage
              src={PTF_ELECTION_COUNCIL_IMAGE}
              alt="Pakistan Taekwondo Federation General Council Election 30 January 2026 at Garrison Officer Mess Rawalpindi"
              fallbackLabel="PTF General Council 2026"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 flex flex-col gap-1.5 border-t border-light-outline-variant">
              <span className="font-mono text-mono-sm uppercase text-light-primary">
                GENERAL COUNCIL ELECTION · 30 JAN 2026
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Garrison Officer Mess, Rawalpindi
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Conducted in physical and hybrid Zoom format with affiliated provincial associations,
                Services departments, POA Representative, and PTF Election Commission.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PTF_EXECUTIVE_ROSTER.map((group) => (
              <div
                key={group.role}
                className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-2"
              >
                <div className="font-label text-label-md uppercase text-light-primary border-b border-light-outline-variant pb-1.5">
                  {group.role}
                </div>
                <ul className="space-y-1">
                  {group.members.map((member) => (
                    <li
                      key={member}
                      className="font-body text-body-sm text-light-on-surface flex items-start gap-1.5"
                    >
                      <span className="text-light-secondary font-bold">·</span>
                      <span>{member}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
