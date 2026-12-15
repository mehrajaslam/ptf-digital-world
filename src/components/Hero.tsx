import { useState } from 'react';
import { LocalizedStrings, STITCH_IMAGES } from '../data/ptfData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  copy: LocalizedStrings;
}

export function Hero({ copy }: HeroProps) {
  const [arenaPreview, setArenaPreview] = useState(false);
  const [cameraYaw, setCameraYaw] = useState(32);

  return (
    <section className="border-b border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-sm bg-light-secondary-container text-light-on-secondary-container px-2.5 py-1"
              >
                <span className="font-label text-label-sm uppercase">{copy.hero.badgePrimary}</span>
              </span>
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-sm bg-light-surface-variant text-light-on-surface-variant px-2.5 py-1"
              >
                <span className="font-label text-label-sm uppercase">{copy.hero.badgeSecondary}</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              {copy.hero.headline}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {copy.hero.body}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#training-3d"
                className="inline-flex items-center justify-center gap-2 rounded bg-light-primary text-light-on-primary px-5 py-3 transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  view_in_ar
                </span>
                <span className="font-label text-label-lg">3D Training (Beginner–Advance)</span>
              </a>

              <a
                href="#workbench"
                className="inline-flex items-center justify-center gap-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-5 py-3 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
              >
                <span className="font-label text-label-lg">{copy.hero.ctaPrimary}</span>
              </a>

              <a
                href="#leadership"
                className="inline-flex items-center justify-center gap-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-5 py-3 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
              >
                <span className="font-label text-label-lg">Heads of PTF</span>
              </a>

              <a
                href="#governance"
                className="inline-flex items-center justify-center gap-2 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-5 py-3 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
              >
                <span className="font-label text-label-lg">{copy.hero.ctaSecondary}</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-light-outline-variant">
              <div>
                <div className="font-headline text-headline-md text-light-on-surface tabular-nums">16</div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  {copy.hero.metric1Label}
                </div>
              </div>
              <div>
                <div className="font-headline text-headline-md text-light-on-surface tabular-nums">3</div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  {copy.hero.metric2Label}
                </div>
              </div>
              <div>
                <div className="font-headline text-headline-md text-light-on-surface tabular-nums">26 wks</div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  {copy.hero.metric3Label}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              {!arenaPreview ? (
                <SafeImage
                  src={STITCH_IMAGES.heroDojang}
                  alt="8th World Taekwondo President’s Cup Asian Region 2026 in Lahore hosted by Pakistan Taekwondo Federation"
                  fallbackLabel="PTF Virtual Dojang"
                  className="w-full h-80 lg:h-[420px] object-cover"
                />
              ) : (
                <div className="w-full h-80 lg:h-[420px] bg-light-inverse-surface text-light-inverse-on-surface p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-light-inverse-primary">
                      8M × 8M COMPETITION MAT · ORBIT {cameraYaw}°
                    </span>
                    <span className="font-mono text-mono-sm text-light-secondary-container">
                      CHONG vs. HONG
                    </span>
                  </div>

                  <div className="flex-1 flex items-center justify-center">
                    <svg
                      viewBox="0 0 360 220"
                      className="w-full max-w-md h-52"
                      aria-label="Interactive 3D Virtual Dojang Competition Arena Mat Preview"
                    >
                      <g
                        transform={`translate(180, 118) rotate(${(cameraYaw - 32) * 0.45}) scale(1, 0.56)`}
                      >
                        <rect
                          x="-110"
                          y="-110"
                          width="220"
                          height="220"
                          fill="#903F00"
                          stroke="#DDC1B3"
                          strokeWidth="3"
                        />
                        <rect
                          x="-82"
                          y="-82"
                          width="164"
                          height="164"
                          fill="#005998"
                          stroke="#FCF9F4"
                          strokeWidth="2"
                        />
                        <line
                          x1="-82"
                          y1="0"
                          x2="82"
                          y2="0"
                          stroke="#FCF9F4"
                          strokeWidth="1.5"
                          strokeDasharray="6 6"
                        />
                        <circle cx="-38" cy="0" r="10" fill="#0072C0" stroke="#FFFFFF" strokeWidth="2.5" />
                        <circle cx="38" cy="0" r="10" fill="#B45309" stroke="#FFFFFF" strokeWidth="2.5" />
                        <text
                          x="-38"
                          y="-16"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="11"
                          fontFamily="Source Code Pro, monospace"
                        >
                          CHONG
                        </text>
                        <text
                          x="38"
                          y="-16"
                          textAnchor="middle"
                          fill="#FFF1EB"
                          fontSize="11"
                          fontFamily="Source Code Pro, monospace"
                        >
                          HONG
                        </text>
                      </g>
                    </svg>
                  </div>

                  <div className="flex items-center gap-4 pt-3 border-t border-white/15">
                    <label htmlFor="hero-orbit-slider" className="font-mono text-mono-sm whitespace-nowrap">
                      Arena Orbit
                    </label>
                    <input
                      id="hero-orbit-slider"
                      type="range"
                      min={0}
                      max={90}
                      value={cameraYaw}
                      onChange={(e) => setCameraYaw(Number(e.target.value))}
                      className="w-full accent-light-inverse-primary cursor-pointer"
                    />
                    <span className="font-mono text-mono-sm tabular-nums">{cameraYaw}°</span>
                  </div>
                </div>
              )}

              <div className="p-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 bg-light-surface-container-lowest">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {copy.hero.dojangCaptionLeft}
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-label text-label-sm text-light-secondary">
                    {copy.hero.dojangCaptionRight}
                  </span>
                  <button
                    type="button"
                    onClick={() => setArenaPreview((v) => !v)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container px-2.5 py-1 font-label text-label-sm text-light-on-surface transition-colors duration-state-change whitespace-nowrap"
                  >
                    {arenaPreview ? 'Show Dojang Photo' : 'Preview Arena Grid'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
