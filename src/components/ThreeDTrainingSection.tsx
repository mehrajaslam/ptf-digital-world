import { useEffect, useState } from 'react';
import {
  TRAINING_DRILLS_3D,
  TRAINING_TIERS,
  TrainingTierId,
} from '../data/training3dData';
import { InspectableJointId, TelemetrySnapshot } from '../three/dojangScene';
import { ThreeDojangStage } from './ThreeDojangStage';

const COMPLETED_STORAGE_KEY = 'ptf_3d_completed_drills_v1';

export function ThreeDTrainingSection() {
  const [selectedTier, setSelectedTier] = useState<TrainingTierId>('beginner');
  const tierDrills = TRAINING_DRILLS_3D.filter((d) => d.tier === selectedTier);
  const [selectedDrillId, setSelectedDrillId] = useState<string>(TRAINING_DRILLS_3D[0].id);

  const activeDrill =
    tierDrills.find((d) => d.id === selectedDrillId) ?? tierDrills[0] ?? TRAINING_DRILLS_3D[0];

  const [progress, setProgress] = useState<number>(0.42);
  const [playing, setPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(0.5);
  const [showTargetPad, setShowTargetPad] = useState<boolean>(false);
  const [showAngleGuides, setShowAngleGuides] = useState<boolean>(true);
  const [showTelemetry, setShowTelemetry] = useState<boolean>(true);
  const [inspectedJoint, setInspectedJoint] = useState<InspectableJointId>('kneeChamber');
  const [telemetry, setTelemetry] = useState<TelemetrySnapshot | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota issues in restricted iframes
    }
  }, [completedIds]);

  const handleTierSwitch = (tier: TrainingTierId) => {
    setSelectedTier(tier);
    const first = TRAINING_DRILLS_3D.find((d) => d.tier === tier);
    if (first) {
      setSelectedDrillId(first.id);
      setShowTargetPad(first.showHogu);
      setProgress(0.35);
    }
  };

  const handleDrillSwitch = (drillId: string) => {
    setSelectedDrillId(drillId);
    const found = TRAINING_DRILLS_3D.find((d) => d.id === drillId);
    if (found) {
      setShowTargetPad(found.showHogu);
      setProgress(0.35);
    }
  };

  const toggleCompleted = (drillId: string) => {
    setCompletedIds((prev) =>
      prev.includes(drillId) ? prev.filter((id) => id !== drillId) : [...prev, drillId]
    );
  };

  const activeTierMeta =
    TRAINING_TIERS.find((t) => t.id === selectedTier) ?? TRAINING_TIERS[0];

  let activeKeyframe = activeDrill.keyframes[0];
  for (let i = 0; i < activeDrill.keyframes.length; i++) {
    if (progress >= activeDrill.keyframes[i].timeRatio - 0.08) {
      activeKeyframe = activeDrill.keyframes[i];
    }
  }

  const isCompleted = completedIds.includes(activeDrill.id);

  return (
    <section id="training-3d" className="scroll-mt-24 flex flex-col gap-6">
      {/* Unified Platform Pillar Strip */}
      <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-mono-sm text-light-primary uppercase">
            Unified Platform Architecture · Three Core Pillars
          </span>
          <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
            Progress: {completedIds.length}/{TRAINING_DRILLS_3D.length} Drills Practiced
          </span>
        </div>

        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
          World-class Taekwondo knowledge, 3D training, and virtual competition in one platform
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="#domain-poomsae"
            className="rounded-sm bg-light-surface-container-lowest border border-light-outline-variant p-4 hover:border-light-primary transition-colors flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-secondary">01 · KNOWLEDGE</span>
              <span className="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">
                menu_book
              </span>
            </div>
            <div className="font-title text-title-md text-light-on-surface">
              WT, ATU &amp; Kukkiwon Source Library
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Official 2024 Poomsae, Kyorugi, TCON Dan waiting periods, Coach &amp; IR certification rules.
            </p>
          </a>

          <div className="rounded-sm bg-light-surface-container-lowest border-2 border-light-primary p-4 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-primary">02 · 3D TRAINING</span>
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
                view_in_ar
              </span>
            </div>
            <div className="font-title text-title-md text-light-on-surface">
              Beginner to Black-Belt 3D Academy
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Real-time Three.js biomechanics across 10th Geup White Belt through 9th Dan &amp; Kyorugi.
            </p>
          </div>

          <a
            href="#workbench"
            className="rounded-sm bg-light-surface-container-lowest border border-light-outline-variant p-4 hover:border-light-secondary transition-colors flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-tertiary">03 · VIRTUAL COMPETITION</span>
              <span className="material-symbols-outlined text-[18px] text-light-tertiary" aria-hidden="true">
                sports_martial_arts
              </span>
            </div>
            <div className="font-title text-title-md text-light-on-surface">
              Virtual TKD, PSS K2 &amp; IR Challenge
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Isolated May 2025 WT Virtual Taekwondo 1,000 HP mode, KP&amp;P K2 simulator &amp; IVR reviews.
            </p>
          </a>
        </div>
      </div>

      {/* Tier Progression Selector: Beginner -> Intermediate -> Advanced */}
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TRAINING_TIERS.map((tier) => {
            const active = tier.id === selectedTier;
            const tierTotal = TRAINING_DRILLS_3D.filter((d) => d.tier === tier.id).length;
            const tierDone = TRAINING_DRILLS_3D.filter(
              (d) => d.tier === tier.id && completedIds.includes(d.id)
            ).length;

            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => handleTierSwitch(tier.id)}
                className={`text-left rounded-md p-4 border transition-colors duration-state-change ${
                  active
                    ? 'bg-light-surface-container-lowest border-2 border-light-primary'
                    : 'bg-light-surface-container-low border-light-outline-variant hover:bg-light-surface-container-lowest'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface">
                    <span
                      className="w-3 h-3 rounded-sm border border-light-outline-variant shrink-0"
                      style={{ backgroundColor: tier.badgeColor }}
                      aria-hidden="true"
                    />
                    {tier.label}
                  </span>
                  <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                    {tierDone}/{tierTotal}
                  </span>
                </div>
                <div className="font-mono text-mono-sm text-light-primary mt-1">{tier.beltRange}</div>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1.5 text-pretty">
                  {tier.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Drill Selection Strip inside Selected Tier */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {tierDrills.map((drill, idx) => {
              const isSelected = drill.id === activeDrill.id;
              const done = completedIds.includes(drill.id);
              return (
                <button
                  key={drill.id}
                  type="button"
                  onClick={() => handleDrillSwitch(drill.id)}
                  className={`inline-flex items-center gap-2 rounded-sm px-3.5 py-2 border font-label text-label-md transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <span className="font-mono text-mono-sm opacity-80">0{idx + 1}</span>
                  <span>{drill.title}</span>
                  {done && (
                    <span className="material-symbols-outlined text-[16px]" aria-label="Completed">
                      check_circle
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => toggleCompleted(activeDrill.id)}
            className={`inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 border font-label text-label-sm transition-colors whitespace-nowrap ${
              isCompleted
                ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              {isCompleted ? 'task_alt' : 'radio_button_unchecked'}
            </span>
            <span>{isCompleted ? 'Drill Practiced' : 'Mark Drill Practiced'}</span>
          </button>
        </div>
      </div>

      {/* Unobstructed 3D Three.js Stage */}
      <ThreeDojangStage
        drill={activeDrill}
        progress={progress}
        playing={playing}
        speed={speed}
        showTargetPad={showTargetPad}
        showAngleGuides={showAngleGuides}
        showTelemetry={showTelemetry}
        inspectedJoint={inspectedJoint}
        telemetry={telemetry}
        onProgressChange={setProgress}
        onTogglePlaying={() => setPlaying((p) => !p)}
        onSpeedChange={setSpeed}
        onToggleTargetPad={() => setShowTargetPad((v) => !v)}
        onToggleAngleGuides={() => setShowAngleGuides((v) => !v)}
        onToggleTelemetry={() => setShowTelemetry((v) => !v)}
        onSelectJoint={setInspectedJoint}
        onTelemetryUpdate={setTelemetry}
      />

      {/* Interactive Keyframe Stage Breakdown + Biomechanical Readout Below Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
            <div>
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                {activeTierMeta.label} · {activeDrill.category}
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                {activeDrill.title} ({activeDrill.korean} · {activeDrill.hangul})
              </h3>
            </div>
          </div>

          {/* Clickable 4-phase keyframe step cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {activeDrill.keyframes.map((kf, idx) => {
              const isStageActive = activeKeyframe.label === kf.label;
              return (
                <button
                  key={kf.label}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setProgress(kf.timeRatio);
                  }}
                  className={`text-left rounded-sm p-2.5 border transition-colors ${
                    isStageActive
                      ? 'bg-light-surface-container-low border-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="font-mono text-mono-sm text-light-secondary">STEP 0{idx + 1}</div>
                  <div className="font-label text-label-md text-light-on-surface mt-0.5">
                    {kf.label}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3.5">
            <div className="font-mono text-mono-sm text-light-primary">
              COACHING CUE · {activeKeyframe.koreanCue}
            </div>
            <p className="font-body text-body-md text-light-on-surface mt-1">
              {activeKeyframe.coachingTip}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-sm bg-light-surface-container-low p-3 border border-light-outline-variant">
              <div className="font-mono text-mono-sm text-light-secondary uppercase">
                WT / Kukkiwon Standard
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                {activeDrill.authorityNote}
              </p>
            </div>
            <div className="rounded-sm bg-light-surface-container-low p-3 border border-light-outline-variant">
              <div className="font-mono text-mono-sm text-light-tertiary uppercase">
                Virtual TKD &amp; Arena Context
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                {activeDrill.virtualTkdNote}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Real-Time Joint Telemetry + Biomechanical Specifications */}
        <div className="lg:col-span-5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-mono-sm text-light-secondary uppercase">
                Live Joint Telemetry &amp; Target Specs
              </div>
              {telemetry && (
                <span className="rounded-sm bg-light-secondary-container text-light-on-secondary-container px-2 py-0.5 font-mono text-[11px] font-semibold">
                  {telemetry.phaseLabel}
                </span>
              )}
            </div>

            {telemetry && (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setInspectedJoint('kneeChamber')}
                  className={`text-left rounded-sm p-2.5 border transition-colors ${
                    inspectedJoint === 'kneeChamber'
                      ? 'bg-light-surface-container-low border-light-secondary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-light-on-surface-variant">
                    <span>Knee Chamber</span>
                    <span className="text-light-secondary font-bold tabular-nums">
                      {telemetry.kneeChamberDeg}°
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-light-secondary transition-all duration-150"
                      style={{ width: `${telemetry.chamberAccuracyPct}%` }}
                    />
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-light-on-surface-variant tabular-nums">
                    Accuracy {telemetry.chamberAccuracyPct}%
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setInspectedJoint('kickExtension')}
                  className={`text-left rounded-sm p-2.5 border transition-colors ${
                    inspectedJoint === 'kickExtension'
                      ? 'bg-light-surface-container-low border-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-light-on-surface-variant">
                    <span>Kick Extension</span>
                    <span className="text-light-primary font-bold tabular-nums">
                      {telemetry.extensionAccuracyPct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-light-primary transition-all duration-150"
                      style={{ width: `${telemetry.extensionAccuracyPct}%` }}
                    />
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-light-on-surface-variant tabular-nums">
                    Strike Y {telemetry.strikeHeightMeters.toFixed(2)}m · Hip {telemetry.hipLiftDeg}°
                  </div>
                </button>
              </div>
            )}

            <dl className="grid grid-cols-1 gap-2 border-t border-light-outline-variant pt-3 font-body text-body-sm">
              <div className="flex justify-between gap-2 py-1 border-b border-light-outline-variant/60">
                <dt className="text-light-on-surface-variant">Hip Flexion</dt>
                <dd className="font-mono text-mono-sm text-light-on-surface">
                  {activeDrill.biomechanics.hipFlexion}
                </dd>
              </div>
              <div className="flex justify-between gap-2 py-1 border-b border-light-outline-variant/60">
                <dt className="text-light-on-surface-variant">Supporting Knee</dt>
                <dd className="font-mono text-mono-sm text-light-on-surface">
                  {activeDrill.biomechanics.supportingKnee}
                </dd>
              </div>
              <div className="flex justify-between gap-2 py-1 border-b border-light-outline-variant/60">
                <dt className="text-light-on-surface-variant">Base Pivot Foot</dt>
                <dd className="font-mono text-mono-sm text-light-on-surface">
                  {activeDrill.biomechanics.pivotFoot}
                </dd>
              </div>
              <div className="flex justify-between gap-2 py-1 border-b border-light-outline-variant/60">
                <dt className="text-light-on-surface-variant">Weight Split</dt>
                <dd className="font-mono text-mono-sm text-light-on-surface">
                  {activeDrill.biomechanics.stanceSplit}
                </dd>
              </div>
              <div className="flex justify-between gap-2 py-1">
                <dt className="text-light-on-surface-variant">Guard Discipline</dt>
                <dd className="font-mono text-mono-sm text-light-on-surface">
                  {activeDrill.biomechanics.guardPosition}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3.5">
            <div className="font-mono text-mono-sm text-light-primary uppercase mb-1.5">
              Common Deductions &amp; Corrections
            </div>
            <ul className="list-disc ps-4 flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant">
              {activeDrill.commonMistakes.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
