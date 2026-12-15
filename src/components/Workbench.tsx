import { useEffect, useState } from 'react';
import {
  KYORUGI_TRAINING_MATRIX,
  POOMSAE_CATALOG,
  REFEREE_CASES,
  STITCH_IMAGES,
  WT_REFEREE_COMMANDS,
} from '../data/ptfData';
import { SafeImage } from './SafeImage';

type WorkbenchTab = 'poomsae' | 'kyorugi' | 'pss' | 'referee';

interface PssLogEntry {
  id: number;
  time: string;
  actor: 'CHONG' | 'HONG' | 'SYSTEM';
  detail: string;
  accepted: boolean;
}

const RULE_COMPARISONS = [
  {
    id: 'scoring',
    label: 'Scoring & Sensors',
    conventional:
      'Best-of-3 rounds (2 min / 1 min rest). 1 pt punch or Gam-jeom · 2 pts trunk kick · 3 pts head kick · 4 pts turning trunk · 5 pts turning head.',
    virtual:
      'May 2025 WT Virtual Taekwondo: Optical body-tracking avatars (AXIS), non-contact virtual hit-box power gauge & distance synchronization.',
  },
  {
    id: 'contact',
    label: 'Physical Contact & Safety',
    conventional:
      'Full-contact sparring within regulated weight categories; minimum PSI impact required on KP&P K2 / Daedo electronic protectors.',
    virtual:
      'Zero physical contact; unisex/age-open virtual brackets managed by certified WT Match Operators in an isolated software engine.',
  },
  {
    id: 'penalties',
    label: 'Penalties & IVR',
    conventional:
      'Gam-jeom (+1 pt opponent) for boundary crossing, falling, grabbing, avoiding match, or prohibited kicks; 5 Gam-jeoms forfeit the round.',
    virtual:
      'Virtual TKD boundary & calibration rules enforced by system tracking with referee oversight.',
  },
];

export function Workbench() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('poomsae');

  // Tab 1: Poomsae 3D & Pose AI state
  const [poomsaeSeries, setPoomsaeSeries] = useState<'Taegeuk (Colour-Belt)' | 'Yudanja (Black-Belt)'>(
    'Taegeuk (Colour-Belt)'
  );
  const filteredForms = POOMSAE_CATALOG.filter((f) => f.series === poomsaeSeries);
  const [selectedFormId, setSelectedFormId] = useState<string>(POOMSAE_CATALOG[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [showPoseVectors, setShowPoseVectors] = useState(true);
  const [showRubric, setShowRubric] = useState(false);

  const selectedForm =
    filteredForms.find((f) => f.id === selectedFormId) ?? filteredForms[0] ?? POOMSAE_CATALOG[0];
  const currentStep = selectedForm.steps[stepIdx] ?? selectedForm.steps[0];

  // Tab 2: Kyorugi vs Virtual TKD state
  const [ruleFocusId, setRuleFocusId] = useState(RULE_COMPARISONS[0].id);
  const [showTrainingMatrix, setShowTrainingMatrix] = useState(false);

  // Tab 3: KP&P K2 PSS Simulator state
  const [chongScore, setChongScore] = useState(14);
  const [hongScore, setHongScore] = useState(11);
  const [chongGamjeom, setChongGamjeom] = useState(1);
  const [hongGamjeom, setHongGamjeom] = useState(0);
  const [chongTrunkHits, setChongTrunkHits] = useState(5);
  const [hongHeadHits, setHongHeadHits] = useState(2);
  const [clockSeconds, setClockSeconds] = useState(78);
  const [clockRunning, setClockRunning] = useState(false);
  const [testCaseLabel, setTestCaseLabel] = useState('TEST CASE: TURNING HEAD KICK');
  const [psiThreshold, setPsiThreshold] = useState(42);
  const [lastImpactPsi, setLastImpactPsi] = useState(48);
  const [pssLogs, setPssLogs] = useState<PssLogEntry[]>([
    {
      id: 1,
      time: '01:18',
      actor: 'HONG',
      detail: 'Turning Head Kick registered (+5 pts · 48 PSI ≥ 42 PSI threshold)',
      accepted: true,
    },
    {
      id: 2,
      time: '01:26',
      actor: 'CHONG',
      detail: 'Gam-jeom boundary crossing (+1 pt to Hong)',
      accepted: true,
    },
  ]);

  useEffect(() => {
    if (!clockRunning) return;
    const timer = window.setInterval(() => {
      setClockSeconds((prev) => {
        if (prev <= 1) {
          setClockRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [clockRunning]);

  const formatClock = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const triggerPssEvent = (
    actor: 'CHONG' | 'HONG',
    points: number,
    label: string,
    impactPsi: number,
    isGamjeom = false
  ) => {
    const timeStr = formatClock(clockSeconds);
    setLastImpactPsi(impactPsi);
    setTestCaseLabel(`TEST CASE: ${label.toUpperCase()}`);

    if (!isGamjeom && impactPsi < psiThreshold) {
      setPssLogs((prev) => [
        {
          id: Date.now(),
          time: timeStr,
          actor,
          detail: `${label} rejected (${impactPsi} PSI < ${psiThreshold} PSI threshold)`,
          accepted: false,
        },
        ...prev.slice(0, 4),
      ]);
      return;
    }

    if (isGamjeom) {
      if (actor === 'CHONG') {
        setChongGamjeom((g) => g + 1);
        setHongScore((s) => s + 1);
      } else {
        setHongGamjeom((g) => g + 1);
        setChongScore((s) => s + 1);
      }
    } else if (actor === 'CHONG') {
      setChongScore((s) => s + points);
      if (points === 2 || points === 4) setChongTrunkHits((h) => h + 1);
    } else {
      setHongScore((s) => s + points);
      if (points === 3 || points === 5) setHongHeadHits((h) => h + 1);
    }

    setPssLogs((prev) => [
      {
        id: Date.now(),
        time: timeStr,
        actor,
        detail: isGamjeom
          ? `Gam-jeom on ${actor} (+1 pt opponent)`
          : `${label} (+${points} pts · ${impactPsi} PSI)`,
        accepted: true,
      },
      ...prev.slice(0, 4),
    ]);
  };

  const resetPss = () => {
    setClockRunning(false);
    setChongScore(14);
    setHongScore(11);
    setChongGamjeom(1);
    setHongGamjeom(0);
    setChongTrunkHits(5);
    setHongHeadHits(2);
    setClockSeconds(78);
    setTestCaseLabel('TEST CASE: TURNING HEAD KICK');
    setLastImpactPsi(48);
    setPssLogs([
      {
        id: Date.now(),
        time: '01:18',
        actor: 'SYSTEM',
        detail: 'Simulated scoreboard reset to Round 2 baseline',
        accepted: true,
      },
    ]);
  };

  // Tab 4: IR Referee Challenge state
  const [caseIndex, setCaseIndex] = useState(0);
  const [selectedAction, setSelectedAction] = useState<string>('');
  const [selectedSignal, setSelectedSignal] = useState<string>('');
  const [verified, setVerified] = useState(false);

  const activeCase = REFEREE_CASES[caseIndex] ?? REFEREE_CASES[0];
  const isRulingCorrect =
    verified &&
    selectedAction === activeCase.correctActionId &&
    selectedSignal === activeCase.correctSignalId;

  const selectCase = (idx: number) => {
    setCaseIndex(idx);
    setSelectedAction('');
    setSelectedSignal('');
    setVerified(false);
  };

  return (
    <section id="workbench" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-mono-sm text-light-secondary uppercase">
          Live Software Architecture Preview
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
          Four flagship simulators, one shared athlete passport
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
          Switch between the core interactive engines to inspect how PTF Digital Taekwondo World pairs 3D
          biomechanics, rule-accurate WT/ATU/Kukkiwon officiating, and independent PSS education.
        </p>
      </div>

      <div className="w-full">
        <div
          role="tablist"
          aria-label="Flagship software modules"
          className="inline-flex flex-wrap gap-1 rounded bg-light-surface-container p-1 border border-light-outline-variant mb-6"
        >
          {(
            [
              { id: 'poomsae', label: 'Poomsae 3D & Pose AI' },
              { id: 'kyorugi', label: 'Kyorugi vs Virtual TKD' },
              { id: 'pss', label: 'KP&P K2 PSS Simulator' },
              { id: 'referee', label: 'IR Referee Challenge' },
            ] as { id: WorkbenchTab; label: string }[]
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-sm px-4 py-2 transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <span className="font-label text-label-lg">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Panel 1: Poomsae 3D & Pose AI */}
        {activeTab === 'poomsae' && (
          <div
            role="tabpanel"
            id="panel-poomsae"
            aria-labelledby="tab-poomsae"
            className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-6 relative rounded overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                <SafeImage
                  src={STITCH_IMAGES.poomsaePose}
                  alt="Taekwondo athlete side kick with MediaPipe pose alignment vectors"
                  fallbackLabel="Poomsae 3D & Pose Telemetry"
                  className="w-full h-64 object-cover"
                />
                {showPoseVectors && (
                  <svg
                    viewBox="0 0 320 200"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <rect
                      x="10"
                      y="10"
                      width="148"
                      height="24"
                      rx="4"
                      fill="rgba(28, 28, 25, 0.78)"
                    />
                    <text
                      x="18"
                      y="26"
                      fill="#99EFE5"
                      fontSize="10"
                      fontFamily="Source Code Pro, monospace"
                    >
                      MEDIAPIPE LANDMARKS · ON
                    </text>
                  </svg>
                )}
              </div>

              <div className="md:col-span-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-secondary uppercase">
                    Taegeuk 1–8 &amp; Koryo–Ilyeo
                  </span>
                  <span className="rounded-sm bg-light-surface-variant text-light-on-surface-variant px-2 py-0.5 font-label text-label-sm">
                    AI Practice Feedback
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  360° Form Breakdown &amp; MediaPipe Pose Telemetry
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Front, rear, and 360-degree 3D demonstrations paired with slow-motion stance, breathing, and
                  Kihap cues. Pose estimation reports confidence levels with camera/lighting caveats—kept
                  strictly separate from official WT judging.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-light-outline-variant">
                  <div className="rounded-sm bg-light-surface-container-low p-3">
                    <div className="font-mono text-mono-sm text-light-on-surface-variant">
                      STANCE CONSISTENCY
                    </div>
                    <div className="font-headline text-title-lg text-light-secondary tabular-nums">
                      {selectedForm.stanceConsistency} · {selectedForm.confidenceLabel}
                    </div>
                  </div>
                  <div className="rounded-sm bg-light-surface-container-low p-3">
                    <div className="font-mono text-mono-sm text-light-on-surface-variant">FORMS COVERED</div>
                    <div className="font-headline text-title-lg text-light-on-surface tabular-nums">
                      8 Geup · 9 Dan
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Complete Kukkiwon 17-Form Selector & Step Inspector */}
            <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-sm bg-light-surface-container p-1 border border-light-outline-variant">
                  {(['Taegeuk (Colour-Belt)', 'Yudanja (Black-Belt)'] as const).map((series) => (
                    <button
                      key={series}
                      type="button"
                      onClick={() => {
                        setPoomsaeSeries(series);
                        const first = POOMSAE_CATALOG.find((f) => f.series === series);
                        if (first) {
                          setSelectedFormId(first.id);
                          setStepIdx(0);
                        }
                      }}
                      className={`px-3 py-1 rounded-sm font-label text-label-sm transition-colors ${
                        poomsaeSeries === series
                          ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {series}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowRubric((r) => !r)}
                    className="px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm text-light-secondary hover:bg-light-surface-container transition-colors whitespace-nowrap"
                  >
                    {showRubric ? 'Hide WT 10.0 Scoring Rubric' : 'WT 10.0 Judging Rubric'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPoseVectors((v) => !v)}
                    className="px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm text-light-on-surface hover:bg-light-surface-container transition-colors whitespace-nowrap"
                  >
                    {showPoseVectors ? 'Hide Pose Overlay' : 'Show Pose Overlay'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {filteredForms.map((form) => (
                  <button
                    key={form.id}
                    type="button"
                    onClick={() => {
                      setSelectedFormId(form.id);
                      setStepIdx(0);
                    }}
                    className={`px-2.5 py-1 rounded-sm font-label text-label-sm border transition-colors duration-state-change whitespace-nowrap ${
                      form.id === selectedForm.id
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface'
                    }`}
                  >
                    {form.name}
                  </button>
                ))}
              </div>

              {/* Selected Kukkiwon Form Metadata */}
              <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-8 flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-mono-sm text-light-secondary">
                    <span>
                      {selectedForm.korean} · {selectedForm.grade}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Symbol: {selectedForm.symbol}</span>
                    <span aria-hidden="true">·</span>
                    <span>Floor: {selectedForm.floorPattern}</span>
                  </div>
                  <div className="font-title text-title-md text-light-on-surface">
                    Move {currentStep.stepNumber}/{selectedForm.totalMovements}: {currentStep.technique} —{' '}
                    <span className="text-light-on-surface-variant font-normal">
                      {currentStep.koreanTerm}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{currentStep.cue}</p>
                  <div className="font-body text-body-sm text-light-on-surface-variant pt-1">
                    <strong className="text-light-on-surface">Key Curriculum Movements:</strong>{' '}
                    {selectedForm.keyMovements}
                  </div>
                </div>

                <div className="md:col-span-4 flex flex-col gap-2 md:border-s md:border-light-outline-variant md:ps-4">
                  <div className="flex justify-between font-mono text-mono-sm">
                    <span className="text-light-on-surface-variant">STANCE</span>
                    <span className="text-light-on-surface">{currentStep.stance}</span>
                  </div>
                  <div className="flex justify-between font-mono text-mono-sm">
                    <span className="text-light-on-surface-variant">KNEE ANGLE</span>
                    <span className="text-light-on-surface tabular-nums">{currentStep.kneeAngle}</span>
                  </div>
                  <div className="flex justify-between font-mono text-mono-sm">
                    <span className="text-light-on-surface-variant">ALIGNMENT</span>
                    <span className="text-light-secondary font-semibold tabular-nums">
                      {currentStep.alignmentScore}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setStepIdx((i) => (i - 1 + selectedForm.steps.length) % selectedForm.steps.length)
                      }
                      className="flex-1 px-2.5 py-1 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
                    >
                      Prev Keyframe
                    </button>
                    <button
                      type="button"
                      onClick={() => setStepIdx((i) => (i + 1) % selectedForm.steps.length)}
                      className="flex-1 px-2.5 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-sm hover:opacity-90"
                    >
                      Next Keyframe
                    </button>
                  </div>
                </div>
              </div>

              {showRubric && (
                <div className="rounded-sm bg-light-surface-container border border-light-outline-variant p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="font-mono text-mono-sm text-light-primary">
                      WT 10.0 SCORING ARCHITECTURE
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      Accuracy (4.0 pts max) + Presentation (6.0 pts max: Speed, Power, Rhythm &amp; Energy).
                      Recognized Poomsae ≤ 90s; Freestyle Poomsae 90–100s.
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-mono-sm text-light-secondary">
                      0.1 MINOR DEDUCTION
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      Slight stance angle deviation, minor balance wobble, imprecise block height, or slight
                      breathing/timing mismatch.
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-mono-sm text-light-error">0.3 MAJOR DEDUCTION</div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      Falling/touching mat, omitted or out-of-sequence movement, pause &gt; 3 seconds, or
                      wrong kick height/stance.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Panel 2: Kyorugi vs Virtual TKD */}
        {activeTab === 'kyorugi' && (
          <div
            role="tabpanel"
            id="panel-kyorugi"
            aria-labelledby="tab-kyorugi"
            className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-4">
                <div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    Two Distinct Competition Rule Engines
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Never merged: conventional WT Kyorugi and WT Virtual Taekwondo run on isolated rulebooks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTrainingMatrix((m) => !m)}
                  className="px-3 py-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm text-light-secondary hover:bg-light-surface-container"
                >
                  {showTrainingMatrix ? 'Hide 9-Category Curriculum' : 'View 9-Category Kyorugi Curriculum'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col gap-3">
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    Mode 01 · Conventional Arena
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    WT Kyorugi 3D Simulation
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Best-of-3 rounds (2 min / 1 min rest). Red &amp; blue athletes executing Ap Chagi,
                    Dollyo Chagi, Dwi Huryeo Chagi, ring control, Gam-jeom penalties (5 forfeits round), and
                    PSS point scoring (1–5 pts).
                  </p>
                </div>

                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col gap-3">
                  <span className="font-label text-label-sm uppercase text-light-secondary">
                    Mode 02 · Virtual Sport
                  </span>
                  <h4 className="font-title text-title-lg text-light-on-surface">
                    WT Virtual Taekwondo Mode
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Dedicated non-contact simulation governed by the May 2025 WT Virtual Taekwondo
                    regulations—AXIS motion-tracking avatars, power-gauge depletion, and WT Match Operator
                    protocol.
                  </p>
                </div>
              </div>

              {/* Interactive Rule Boundary Comparator */}
              <div className="pt-2 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    INSPECT BOUNDARY:
                  </span>
                  {RULE_COMPARISONS.map((rule) => (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => setRuleFocusId(rule.id)}
                      className={`px-3 py-1 rounded-sm font-label text-label-sm border transition-colors ${
                        ruleFocusId === rule.id
                          ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface'
                      }`}
                    >
                      {rule.label}
                    </button>
                  ))}
                </div>
                {(() => {
                  const active = RULE_COMPARISONS.find((r) => r.id === ruleFocusId) ?? RULE_COMPARISONS[0];
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-sm bg-light-surface-container-low border border-light-outline-variant p-4">
                      <div>
                        <div className="font-mono text-mono-sm text-light-primary mb-1">
                          CONVENTIONAL KYORUGI ENGINE
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface">{active.conventional}</p>
                      </div>
                      <div className="md:border-s md:border-light-outline-variant md:ps-4">
                        <div className="font-mono text-mono-sm text-light-secondary mb-1">
                          MAY 2025 VIRTUAL TAEKWONDO ENGINE
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface">{active.virtual}</p>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {showTrainingMatrix && (
                <div className="rounded-sm border border-light-outline-variant bg-light-surface-container-low overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-light-outline-variant bg-light-surface-container">
                        <th className="py-2.5 px-4 font-label text-label-sm uppercase text-light-on-surface">
                          Kyorugi Training Category
                        </th>
                        <th className="py-2.5 px-4 font-label text-label-sm uppercase text-light-on-surface">
                          Extracted Curriculum Content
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
              )}
            </div>
          </div>
        )}

        {/* Panel 3: KP&P K2 PSS Simulator */}
        {activeTab === 'pss' && (
          <div
            role="tabpanel"
            id="panel-pss"
            aria-labelledby="tab-pss"
            className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6"
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-4">
                <div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    Independent PSS &amp; KP&amp;P K2 Education Simulator
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Mock scoreboard, referee tablet, and simulated hogu/headgear/foot-sensor events for
                    training only.
                  </p>
                </div>
                <span className="rounded-sm bg-light-surface-variant text-light-on-surface-variant px-2.5 py-1 font-mono text-mono-sm">
                  NO UNAUTHORIZED HARDWARE LINK
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-4 text-center">
                  <div className="font-label text-label-sm uppercase text-light-tertiary">CHONG (BLUE)</div>
                  <div className="font-display text-display-md text-light-on-surface tabular-nums">
                    {chongScore}
                  </div>
                  <div className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    Gam-jeom: {chongGamjeom} · Trunk: {chongTrunkHits}
                  </div>
                </div>

                <div className="rounded-sm bg-light-surface-container border border-light-outline-variant p-4 text-center flex flex-col justify-center">
                  <div className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    ROUND 2 · SIMULATED CLOCK
                  </div>
                  <div className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                    {formatClock(clockSeconds)}
                  </div>
                  <div className="font-mono text-mono-sm text-light-secondary">{testCaseLabel}</div>
                </div>

                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-4 text-center">
                  <div className="font-label text-label-sm uppercase text-light-primary">HONG (RED)</div>
                  <div className="font-display text-display-md text-light-on-surface tabular-nums">
                    {hongScore}
                  </div>
                  <div className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    Gam-jeom: {hongGamjeom} · Head: {hongHeadHits}
                  </div>
                </div>
              </div>

              {/* Interactive Mock Referee Tablet & Sensor Triggers */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 border-t border-light-outline-variant">
                <div className="lg:col-span-7 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-label-md text-light-on-surface">
                      Simulated Sensor &amp; Referee Tablet Controls
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setClockRunning((r) => !r)}
                        className="px-3 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-sm"
                      >
                        {clockRunning ? 'Pause Clock' : 'Start Clock'}
                      </button>
                      <button
                        type="button"
                        onClick={resetPss}
                        className="px-3 py-1 rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-sm"
                      >
                        Reset Match
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => triggerPssEvent('CHONG', 2, 'Chong Trunk Kick', 46)}
                      className="px-2.5 py-2 rounded-sm bg-light-tertiary text-light-on-tertiary font-label text-label-sm hover:opacity-90"
                    >
                      Chong +2 Trunk
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPssEvent('CHONG', 3, 'Chong Head Kick', 44)}
                      className="px-2.5 py-2 rounded-sm bg-light-tertiary text-light-on-tertiary font-label text-label-sm hover:opacity-90"
                    >
                      Chong +3 Head
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPssEvent('CHONG', 2, 'Light Grazing Hit', 34)}
                      className="px-2.5 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-sm hover:bg-light-surface-container"
                    >
                      Test Sub-Threshold
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPssEvent('CHONG', 1, 'Gam-jeom', 0, true)}
                      className="px-2.5 py-2 rounded-sm border border-light-outline-variant bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm"
                    >
                      Chong Gam-jeom
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPssEvent('HONG', 2, 'Hong Trunk Kick', 49)}
                      className="px-2.5 py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container"
                    >
                      Hong +2 Trunk
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPssEvent('HONG', 5, 'Hong Turning Head', 52)}
                      className="px-2.5 py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container"
                    >
                      Hong +5 Turn Head
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPssEvent('HONG', 1, 'Hong Body Punch', 45)}
                      className="px-2.5 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-sm hover:bg-light-surface-container"
                    >
                      Hong +1 Punch
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPssEvent('HONG', 1, 'Gam-jeom', 0, true)}
                      className="px-2.5 py-2 rounded-sm border border-light-outline-variant bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm"
                    >
                      Hong Gam-jeom
                    </button>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <label
                      htmlFor="psi-threshold"
                      className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap"
                    >
                      Weight-Class Threshold:
                    </label>
                    <input
                      id="psi-threshold"
                      type="range"
                      min={30}
                      max={60}
                      value={psiThreshold}
                      onChange={(e) => setPsiThreshold(Number(e.target.value))}
                      className="flex-1 accent-light-secondary cursor-pointer"
                    />
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {psiThreshold} PSI (Last: {lastImpactPsi} PSI)
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col gap-2">
                  <div className="font-mono text-mono-sm text-light-on-surface-variant">
                    SIMULATED TELEMETRY LOG
                  </div>
                  <ul className="flex flex-col gap-1.5 font-mono text-mono-sm">
                    {pssLogs.map((entry) => (
                      <li
                        key={entry.id}
                        className={entry.accepted ? 'text-light-on-surface' : 'text-light-error'}
                      >
                        [{entry.time}] {entry.actor}: {entry.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Panel 4: IR Referee Challenge */}
        {activeTab === 'referee' && (
          <div
            role="tabpanel"
            id="panel-referee"
            aria-labelledby="tab-referee"
            className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Decision-Point Video Case Study &amp; IVR Workflow
                </h3>
                <span className="font-mono text-mono-sm text-light-secondary">{activeCase.code}</span>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">
                Match clips pause at critical moments. Trainees identify whether the technique is valid,
                assign Gam-jeom if applicable, choose the official hand signal, and verify against
                expert-reviewed WT &amp; ATU answer keys.
              </p>

              {/* Case selector */}
              <div className="flex flex-wrap items-center gap-2">
                {REFEREE_CASES.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectCase(idx)}
                    className={`px-3 py-1.5 rounded-sm font-label text-label-md border transition-colors ${
                      idx === caseIndex
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface'
                    }`}
                  >
                    Case 0{idx + 1} · {c.discipline}
                  </button>
                ))}
              </div>

              {/* Active Decision-Point Brief */}
              <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2">
                <div className="font-title text-title-md text-light-on-surface">{activeCase.title}</div>
                <p className="font-body text-body-sm text-light-on-surface-variant">{activeCase.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col gap-2">
                  <div className="font-label text-label-md text-light-on-surface">1. Identify Action</div>
                  <div className="flex flex-col gap-1.5">
                    {activeCase.actionOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelectedAction(opt.id);
                          setVerified(false);
                        }}
                        className={`text-left px-2.5 py-2 rounded-sm border font-body text-body-sm transition-colors ${
                          selectedAction === opt.id
                            ? 'bg-light-surface-container-lowest border-light-primary text-light-on-surface font-medium'
                            : 'bg-light-surface-container-lowest/60 border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col gap-2">
                  <div className="font-label text-label-md text-light-on-surface">
                    2. Select Hand Signal
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {activeCase.signalOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelectedSignal(opt.id);
                          setVerified(false);
                        }}
                        className={`text-left px-2.5 py-2 rounded-sm border font-body text-body-sm transition-colors ${
                          selectedSignal === opt.id
                            ? 'bg-light-surface-container-lowest border-light-secondary text-light-on-surface font-medium'
                            : 'bg-light-surface-container-lowest/60 border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col justify-between gap-3">
                  <div>
                    <div className="font-label text-label-md text-light-on-surface mb-1">
                      3. Rule Citation
                    </div>
                    {!verified ? (
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Select an action and hand signal, then verify your ruling against the official WT
                        answer key.
                      </p>
                    ) : (
                      <div className="flex flex-col gap-1.5">
                        <div
                          className={`font-label text-label-md ${
                            isRulingCorrect ? 'text-light-secondary' : 'text-light-primary'
                          }`}
                        >
                          {isRulingCorrect
                            ? 'Ruling Verified Correct'
                            : 'Review Official Answer Key'}
                        </div>
                        <div className="font-mono text-mono-sm text-light-on-surface">
                          {activeCase.citation}
                        </div>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {activeCase.rationale}
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={!selectedAction || !selectedSignal}
                    onClick={() => setVerified(true)}
                    className="w-full px-3 py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md disabled:opacity-40 hover:bg-light-primary-container transition-colors"
                  >
                    Verify Ruling
                  </button>
                </div>
              </div>

              {/* WT / ATU Official Referee Command Reference */}
              <div className="pt-3 border-t border-light-outline-variant">
                <div className="font-mono text-mono-sm text-light-on-surface-variant mb-2">
                  OFFICIAL WT / ATU KYORUGI REFEREE COMMANDS
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {WT_REFEREE_COMMANDS.map((cmd) => (
                    <div
                      key={cmd.korean}
                      className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-2.5 flex flex-col gap-0.5"
                    >
                      <div className="font-label text-label-md text-light-on-surface">
                        {cmd.korean}{' '}
                        <span className="font-normal text-light-on-surface-variant">({cmd.hangul})</span>
                      </div>
                      <div className="font-mono text-mono-sm text-light-secondary">{cmd.meaning}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
