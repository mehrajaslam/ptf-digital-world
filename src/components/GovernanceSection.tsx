import { useState } from 'react';
import { OFFICIAL_SOURCES_LIBRARY } from '../data/ptfData';

type SourceFilter = 'ALL' | 'WT' | 'ATU' | 'Kukkiwon' | 'Manufacturer';

export function GovernanceSection() {
  const [showFullLibrary, setShowFullLibrary] = useState(false);
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('ALL');

  const filteredSources = OFFICIAL_SOURCES_LIBRARY.filter(
    (s) => sourceFilter === 'ALL' || s.authorityType === sourceFilter
  );

  return (
    <section id="governance" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-light-secondary uppercase">
            Accuracy, Copyright &amp; Source Hierarchy
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Official authority vs. software simulation
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            The platform never invents rule citations, official Kukkiwon certification, or unauthorized
            hardware compatibility.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowFullLibrary((v) => !v)}
          className="px-3.5 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap"
        >
          {showFullLibrary
            ? 'Hide Extracted Source Library'
            : 'Inspect WT · ATU · Kukkiwon Rulebooks'}
        </button>
      </div>

      <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
              <th className="py-3.5 px-4 font-label text-label-md uppercase text-light-on-surface">
                Domain
              </th>
              <th className="py-3.5 px-4 font-label text-label-md uppercase text-light-on-surface">
                Governing / Reference Source
              </th>
              <th className="py-3.5 px-4 font-label text-label-md uppercase text-light-on-surface">
                Platform Boundary
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
            <tr>
              <td className="py-3.5 px-4 font-medium text-light-on-surface">
                Competition &amp; Virtual Rules
              </td>
              <td className="py-3.5 px-4 text-light-on-surface-variant">
                World Taekwondo (WT) · 2024 Poomsae &amp; May 2025 Virtual TKD refs · Asian Taekwondo Union
                (ATU)
              </td>
              <td className="py-3.5 px-4 text-light-secondary">
                Version-controlled library; escalates disputed rulings to human IRs
              </td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-medium text-light-on-surface">
                Dan Promotion &amp; Curriculum
              </td>
              <td className="py-3.5 px-4 text-light-on-surface-variant">
                Kukkiwon &amp; Kukkiwon TCON · Korea Taekwondo Association
              </td>
              <td className="py-3.5 px-4 text-light-secondary">
                Prepares candidates &amp; examiners; never awards official Dan ranks
              </td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-medium text-light-on-surface">PSS &amp; Scoring Hardware</td>
              <td className="py-3.5 px-4 text-light-on-surface-variant">
                KP&amp;P K2 &amp; Daedo public documentation
              </td>
              <td className="py-3.5 px-4 text-light-secondary">
                Independent educational simulator; requires written OEM permission for hardware
              </td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-medium text-light-on-surface">Workflow &amp; UX Benchmarks</td>
              <td className="py-3.5 px-4 text-light-on-surface-variant">
                Taekwondo Canada · TKDflow · Stream Taekwondo · Paak
              </td>
              <td className="py-3.5 px-4 text-light-secondary">
                Inform product UX only; never treated as governing rule authorities
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {showFullLibrary && (
        <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Extracted Governing Sites &amp; Versioned Rulebook Index
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Verified reference editions from World Taekwondo, Asian Taekwondo Union, and Kukkiwon.
              </p>
            </div>
            <div className="inline-flex flex-wrap gap-1 rounded bg-light-surface-container p-1 border border-light-outline-variant">
              {(['ALL', 'WT', 'ATU', 'Kukkiwon', 'Manufacturer'] as SourceFilter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSourceFilter(f)}
                  className={`px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors ${
                    sourceFilter === f
                      ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredSources.map((src) => (
              <div
                key={src.domain}
                className="rounded-sm bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-2"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-light-primary">{src.authorityType}</span>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-mono-sm text-light-secondary hover:underline"
                    >
                      Official Site ↗
                    </a>
                  </div>
                  <div className="font-title text-title-md text-light-on-surface">{src.source}</div>
                  <div className="font-mono text-mono-sm text-light-on-surface-variant">
                    {src.effectiveRef}
                  </div>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant pt-2 border-t border-light-outline-variant">
                  {src.boundary}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
