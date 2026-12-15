import { useEffect, useRef, useState } from 'react';
import { TrainingDrill3D } from '../data/training3dData';
import {
  CameraPresetId,
  DojangThreeController,
  InspectableJointId,
  TelemetrySnapshot,
} from '../three/dojangScene';

interface ThreeDojangStageProps {
  drill: TrainingDrill3D;
  progress: number;
  playing: boolean;
  speed: number;
  showTargetPad: boolean;
  showAngleGuides: boolean;
  showTelemetry: boolean;
  inspectedJoint: InspectableJointId;
  telemetry: TelemetrySnapshot | null;
  onProgressChange: (next: number) => void;
  onTogglePlaying: () => void;
  onSpeedChange: (speed: number) => void;
  onToggleTargetPad: () => void;
  onToggleAngleGuides: () => void;
  onToggleTelemetry: () => void;
  onSelectJoint: (joint: InspectableJointId) => void;
  onTelemetryUpdate: (snapshot: TelemetrySnapshot) => void;
}

const CAMERA_PRESETS: { id: CameraPresetId; label: string }[] = [
  { id: 'orbit', label: '360°' },
  { id: 'front', label: 'Front' },
  { id: 'side', label: 'Side' },
  { id: 'rear', label: 'Rear' },
  { id: 'footwork', label: 'Footwork' },
];

const DEFAULT_TELEMETRY: TelemetrySnapshot = {
  kneeChamberDeg: 174,
  kickExtensionDeg: 174,
  hipLiftDeg: 12,
  baseKneeDeg: 174,
  chamberAccuracyPct: 68,
  extensionAccuracyPct: 84,
  strikeHeightMeters: 0.9,
  phaseLabel: 'READY',
  joints: {
    kneeChamber: { x: 300, y: 260, visible: false },
    kickExtension: { x: 320, y: 340, visible: false },
    hipLift: { x: 300, y: 190, visible: false },
    baseKnee: { x: 260, y: 270, visible: false },
  },
};

export function ThreeDojangStage({
  drill,
  progress,
  playing,
  speed,
  showTargetPad,
  showAngleGuides,
  showTelemetry,
  inspectedJoint,
  telemetry,
  onProgressChange,
  onTogglePlaying,
  onSpeedChange,
  onToggleTargetPad,
  onToggleAngleGuides,
  onToggleTelemetry,
  onSelectJoint,
  onTelemetryUpdate,
}: ThreeDojangStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<DojangThreeController | null>(null);
  const progressCallbackRef = useRef(onProgressChange);
  const telemetryCallbackRef = useRef(onTelemetryUpdate);
  const selectJointCallbackRef = useRef(onSelectJoint);
  progressCallbackRef.current = onProgressChange;
  telemetryCallbackRef.current = onTelemetryUpdate;
  selectJointCallbackRef.current = onSelectJoint;

  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('orbit');
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const liveTelemetry = telemetry ?? DEFAULT_TELEMETRY;

  // Determine current active keyframe stage label
  let activeStage = drill.keyframes[0];
  for (let i = 0; i < drill.keyframes.length; i++) {
    if (progress >= drill.keyframes[i].timeRatio - 0.08) {
      activeStage = drill.keyframes[i];
    }
  }

  // Mount Three.js scene once in dedicated empty div ref
  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    const controller = new DojangThreeController(mountEl, {
      keyframes: drill.keyframes,
      progress,
      playing,
      speed,
      beltHex: drill.beltHex,
      isBlackCollar: drill.isBlackCollar,
      showHogu: drill.showHogu,
      showTargetPad,
      showAngleGuides,
      showTelemetry,
      inspectedJoint,
      targetHeightMeters: drill.targetHeightMeters,
      onProgressTick: (p) => {
        progressCallbackRef.current(p);
      },
      onTelemetryTick: (snap) => {
        telemetryCallbackRef.current(snap);
      },
      onSelectJoint: (joint) => {
        selectJointCallbackRef.current(joint);
      },
    });
    controllerRef.current = controller;

    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
    // Mount once; state updates flow cleanly via updateState()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Push reactive props cleanly without tearing down WebGL canvas
  useEffect(() => {
    controllerRef.current?.updateState({
      keyframes: drill.keyframes,
      progress,
      playing,
      speed,
      beltHex: drill.beltHex,
      isBlackCollar: drill.isBlackCollar,
      showHogu: drill.showHogu,
      showTargetPad,
      showAngleGuides,
      showTelemetry,
      inspectedJoint,
      targetHeightMeters: drill.targetHeightMeters,
    });
  }, [
    drill,
    progress,
    playing,
    speed,
    showTargetPad,
    showAngleGuides,
    showTelemetry,
    inspectedJoint,
  ]);

  // Keyboard shortcut 'H' for Zen/Hide Controls drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectCamera = (preset: CameraPresetId) => {
    setCameraPreset(preset);
    controllerRef.current?.setCameraPreset(preset);
  };

  const vpW = containerRef.current?.clientWidth ?? 780;
  const vpH = containerRef.current?.clientHeight ?? 520;

  const callouts: {
    id: InspectableJointId;
    title: string;
    valueText: string;
    subText: string;
    accentColor: string;
    offsetX: number;
    offsetY: number;
  }[] = [
    {
      id: 'kneeChamber',
      title: 'Knee Chamber',
      valueText: `${liveTelemetry.kneeChamberDeg}°`,
      subText: `Chamber ${liveTelemetry.chamberAccuracyPct}%`,
      accentColor: '#5EEAD4',
      offsetX: 68,
      offsetY: -38,
    },
    {
      id: 'kickExtension',
      title: 'Kick Extension',
      valueText: `${liveTelemetry.extensionAccuracyPct}%`,
      subText: `Height ${liveTelemetry.strikeHeightMeters.toFixed(2)}m`,
      accentColor: '#FB923C',
      offsetX: 74,
      offsetY: 14,
    },
    {
      id: 'hipLift',
      title: 'Hip Flexion',
      valueText: `${liveTelemetry.hipLiftDeg}°`,
      subText: liveTelemetry.phaseLabel,
      accentColor: '#FBBF24',
      offsetX: -148,
      offsetY: -44,
    },
    {
      id: 'baseKnee',
      title: 'Base Knee',
      valueText: `${liveTelemetry.baseKneeDeg}°`,
      subText: 'Pivot Anchor',
      accentColor: '#60A5FA',
      offsetX: -142,
      offsetY: 20,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="relative rounded-md overflow-hidden border border-light-outline-variant bg-[#161c24] h-[460px] lg:h-[540px] select-none"
    >
      {/* Dedicated isolated WebGL canvas mount — zero React siblings inside */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D Taekwondo training viewport: ${drill.title}`}
      />

      {/* Interactive Projected Joint Angle Telemetry Overlay Layer (no backdrop-blur, no pulsing dots) */}
      {showTelemetry && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
            {callouts.map((c) => {
              const pt = liveTelemetry.joints[c.id];
              if (!pt || !pt.visible) return null;
              const bx = Math.max(12, Math.min(vpW - 148, pt.x + c.offsetX));
              const by = Math.max(82, Math.min(vpH - 130, pt.y + c.offsetY));
              const anchorX = c.offsetX >= 0 ? bx : bx + 132;
              const anchorY = by + 18;
              const isSelected = inspectedJoint === c.id;
              return (
                <g key={c.id}>
                  <line
                    x1={pt.x}
                    y1={pt.y}
                    x2={anchorX}
                    y2={anchorY}
                    stroke={c.accentColor}
                    strokeWidth={isSelected ? 2 : 1.25}
                    strokeDasharray={isSelected ? undefined : '4 3'}
                    opacity={isSelected ? 0.95 : 0.72}
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 5.5 : 4}
                    fill={c.accentColor}
                    stroke="#161C24"
                    strokeWidth={1.5}
                  />
                </g>
              );
            })}
          </svg>

          {callouts.map((c) => {
            const pt = liveTelemetry.joints[c.id];
            if (!pt || !pt.visible) return null;
            const bx = Math.max(12, Math.min(vpW - 148, pt.x + c.offsetX));
            const by = Math.max(82, Math.min(vpH - 130, pt.y + c.offsetY));
            const isSelected = inspectedJoint === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectJoint(c.id)}
                style={{
                  left: `${bx}px`,
                  top: `${by}px`,
                  borderColor: isSelected ? c.accentColor : 'rgba(255,255,255,0.2)',
                }}
                className={`pointer-events-auto absolute w-[134px] text-left rounded-sm border px-2 py-1 text-[#FCF9F4] transition-colors ${
                  isSelected
                    ? 'bg-[#111923]'
                    : 'bg-[rgba(22,28,36,0.88)] hover:bg-[#1A2431]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className="font-mono text-[10px] uppercase tracking-wide"
                    style={{ color: c.accentColor }}
                  >
                    {c.title}
                  </span>
                  <span className="font-mono text-[12px] font-bold tabular-nums text-white">
                    {c.valueText}
                  </span>
                </div>
                <div className="font-mono text-[10px] text-[#CBD5E1] tabular-nums">
                  {c.subText}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Minimal Top-Left Spec Badge (No backdrop-filter, no pulsating dots) */}
      <div className="pointer-events-none absolute top-4 left-4 max-w-[330px] rounded bg-[rgba(22,28,36,0.92)] border border-white/15 px-3.5 py-2.5 text-[#FCF9F4]">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#99EFE5]">
          {drill.beltRank}
        </div>
        <div className="font-headline text-title-md leading-tight mt-0.5">
          {drill.title} · {drill.korean}
        </div>
        <div className="font-mono text-[11px] text-[#E6DDD3] mt-1">
          {activeStage.label} — {activeStage.koreanCue}
        </div>
        {showTelemetry && (
          <div className="mt-2 pt-1.5 border-t border-white/15 flex items-center gap-3 font-mono text-[10.5px] tabular-nums">
            <span className="text-[#5EEAD4]">
              CHAMBER {liveTelemetry.kneeChamberDeg}° ({liveTelemetry.chamberAccuracyPct}%)
            </span>
            <span className="text-[#FB923C]">
              EXTENSION {liveTelemetry.extensionAccuracyPct}%
            </span>
          </div>
        )}
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(920px,95%)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="mb-1.5 rounded-t bg-[rgba(22,28,36,0.94)] border border-white/20 px-3 py-1 font-mono text-[11px] text-[#FCF9F4] hover:bg-[#222b36] transition-colors"
        >
          {dockCollapsed ? '▴ Show Controls (H)' : '▾ Hide Controls (H)'}
        </button>

        {!dockCollapsed && (
          <div className="w-full rounded bg-[rgba(22,28,36,0.94)] border border-white/15 px-4 py-3 text-[#FCF9F4] flex flex-col gap-2.5">
            {/* Row 1: Play/Pause + Phase Keyframe Scrubber + Speed */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onTogglePlaying}
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#903F00] hover:bg-[#B45309] px-3 py-1.5 font-label text-label-sm text-white transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {playing ? 'pause' : 'play_arrow'}
                </span>
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>

              <div className="flex-1 min-w-[180px] flex items-center gap-2.5">
                <label htmlFor="drill-phase-slider" className="font-mono text-[11px] text-[#E6DDD3] whitespace-nowrap">
                  Phase
                </label>
                <input
                  id="drill-phase-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(progress * 100)}
                  onChange={(e) => {
                    if (playing) onTogglePlaying();
                    onProgressChange(Number(e.target.value) / 100);
                  }}
                  className="w-full accent-[#99EFE5] cursor-pointer"
                />
                <span className="font-mono text-[11px] text-[#99EFE5] tabular-nums w-9 text-right">
                  {Math.round(progress * 100)}%
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Playback speed">
                {[0.25, 0.5, 1].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => onSpeedChange(spd)}
                    className={`px-2 py-1 rounded-sm font-mono text-[11px] border transition-colors ${
                      speed === spd
                        ? 'bg-[#006A63] border-[#99EFE5]/60 text-white'
                        : 'bg-[#1D2530] border-white/15 text-[#D8D0C5] hover:text-white'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2: Camera Angle Presets + Stage / Telemetry Overlays */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Camera presets">
                <span className="font-mono text-[11px] text-[#B8C0CC] mr-1">Camera:</span>
                {CAMERA_PRESETS.map((cam) => (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => handleSelectCamera(cam.id)}
                    className={`px-2.5 py-1 rounded-sm font-label text-label-sm border transition-colors ${
                      cameraPreset === cam.id
                        ? 'bg-[#005998] border-[#6EB8F5] text-white'
                        : 'bg-[#1D2530] border-white/15 text-[#D8D0C5] hover:text-white'
                    }`}
                  >
                    {cam.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={onToggleTelemetry}
                  aria-pressed={showTelemetry}
                  className={`px-2.5 py-1 rounded-sm font-mono text-[11px] border transition-colors ${
                    showTelemetry
                      ? 'bg-[#005998] border-[#5EEAD4] text-white'
                      : 'bg-[#1D2530] border-white/15 text-[#D8D0C5] hover:text-white'
                  }`}
                >
                  Joint Telemetry
                </button>
                <button
                  type="button"
                  onClick={onToggleTargetPad}
                  aria-pressed={showTargetPad}
                  className={`px-2.5 py-1 rounded-sm font-mono text-[11px] border transition-colors ${
                    showTargetPad
                      ? 'bg-[#903F00] border-[#F0A060] text-white'
                      : 'bg-[#1D2530] border-white/15 text-[#D8D0C5] hover:text-white'
                  }`}
                >
                  Target Pad
                </button>
                <button
                  type="button"
                  onClick={onToggleAngleGuides}
                  aria-pressed={showAngleGuides}
                  className={`px-2.5 py-1 rounded-sm font-mono text-[11px] border transition-colors ${
                    showAngleGuides
                      ? 'bg-[#006A63] border-[#99EFE5] text-white'
                      : 'bg-[#1D2530] border-white/15 text-[#D8D0C5] hover:text-white'
                  }`}
                >
                  Stance Ring
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
