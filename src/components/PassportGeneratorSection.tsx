import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import {
  AthletePassportProfile,
  DEFAULT_PASSPORT_TEMPLATES,
  GradingRecord,
  KUKKIWON_RANK_OPTIONS,
  SexCode,
  WeightLogEntry,
  buildVerificationCode,
  evaluateTconEligibility,
  generateDeterministicQrMatrix,
  resolveWtWeightDivision,
} from '../data/passportData';
import { STITCH_IMAGES } from '../data/ptfData';
import {
  exportKukkiwonCertificatePng,
  exportPassportCardPng,
} from '../utils/passportCanvasExport';
import { SafeImage } from './SafeImage';

type BuilderTab = 'identity' | 'grading' | 'weight';
type PreviewMode = 'passport' | 'certificate';

const PASSPORTS_STORAGE_KEY = 'ptf_digital_passports_v1';

interface PassportGeneratorSectionProps {
  externalSelectedProfile?: AthletePassportProfile | null;
}

function getInitials(fullName: string): string {
  return (
    fullName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'TK'
  );
}

export function PassportGeneratorSection({
  externalSelectedProfile,
}: PassportGeneratorSectionProps) {
  const [savedPassports, setSavedPassports] = useState<AthletePassportProfile[]>(() => {
    try {
      const raw = window.localStorage.getItem(PASSPORTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AthletePassportProfile[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return DEFAULT_PASSPORT_TEMPLATES;
  });

  const [draft, setDraft] = useState<AthletePassportProfile>(() => savedPassports[0] ?? DEFAULT_PASSPORT_TEMPLATES[0]);
  const [builderTab, setBuilderTab] = useState<BuilderTab>('identity');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('passport');
  const [selectedCertRecordId, setSelectedCertRecordId] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [copiedHash, setCopiedHash] = useState(false);

  // Add Grading Record Form State
  const [newRankId, setNewRankId] = useState<string>('dan-4');
  const [newExamDate, setNewExamDate] = useState<string>('2026-12-10');
  const [newCertNo, setNewCertNo] = useState<string>('KKW-PK-061420');
  const [newIssuingBody, setNewIssuingBody] = useState<string>('Kukkiwon / PTF National Board');
  const [newExaminer, setNewExaminer] = useState<string>('Master H. Siddiqui (1st Class Examiner)');
  const [newAssessNotes, setNewAssessNotes] = useState<string>('Poomsae, Kyorugi & Korean theory evaluation');
  const [newRecordStatus, setNewRecordStatus] = useState<'authorized-record' | 'preparation-log'>(
    'authorized-record'
  );

  // Add Weight Log Form State
  const [newWeightDate, setNewWeightDate] = useState<string>('2026-12-14');
  const [newWeightKg, setNewWeightKg] = useState<string>('67.2');
  const [newWeightContext, setNewWeightContext] = useState<string>('Pre-Tournament Morning Check');
  const [newHydrationNote, setNewHydrationNote] = useState<string>('Normal hydration & nutrition compliance');

  useEffect(() => {
    try {
      window.localStorage.setItem(PASSPORTS_STORAGE_KEY, JSON.stringify(savedPassports));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [savedPassports]);

  useEffect(() => {
    if (!externalSelectedProfile) return;
    setDraft(externalSelectedProfile);
    setStatusMessage(`Loaded ${externalSelectedProfile.fullName} into the Digital Passport Generator.`);
  }, [externalSelectedProfile]);

  const sortedGradings = useMemo(
    () => [...draft.gradingRecords].sort((a, b) => a.examDate.localeCompare(b.examDate)),
    [draft.gradingRecords]
  );

  const highestGrading = sortedGradings[sortedGradings.length - 1];
  const highestRankMeta =
    KUKKIWON_RANK_OPTIONS.find((r) => r.id === highestGrading?.rankId) ?? KUKKIWON_RANK_OPTIONS[0];

  const activeCertificateRecord =
    sortedGradings.find((g) => g.id === selectedCertRecordId) ?? highestGrading;
  const activeCertificateRankMeta =
    KUKKIWON_RANK_OPTIONS.find((r) => r.id === activeCertificateRecord?.rankId) ?? highestRankMeta;

  const sortedWeights = useMemo(
    () => [...draft.weightLogs].sort((a, b) => a.date.localeCompare(b.date)),
    [draft.weightLogs]
  );
  const latestWeight = sortedWeights[sortedWeights.length - 1];
  const prevWeight = sortedWeights.length >= 2 ? sortedWeights[sortedWeights.length - 2] : null;
  const weightDropPct =
    latestWeight && prevWeight && prevWeight.weightKg > 0
      ? ((prevWeight.weightKg - latestWeight.weightKg) / prevWeight.weightKg) * 100
      : 0;

  const wtDivision = useMemo(
    () => resolveWtWeightDivision(latestWeight?.weightKg ?? 65, draft.sex),
    [latestWeight?.weightKg, draft.sex]
  );

  const tconEligibility = useMemo(() => evaluateTconEligibility(draft), [draft]);
  const verifyCode = useMemo(() => buildVerificationCode(draft), [draft]);
  const qrMatrix = useMemo(
    () =>
      generateDeterministicQrMatrix(
        previewMode === 'certificate'
          ? `${verifyCode}|CERT|${activeCertificateRecord?.certificateNumber ?? ''}`
          : verifyCode
      ),
    [verifyCode, previewMode, activeCertificateRecord?.certificateNumber]
  );

  const updateField = <K extends keyof AthletePassportProfile>(
    key: K,
    value: AthletePassportProfile[K]
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveToRoster = () => {
    setSavedPassports((prev) => {
      const exists = prev.some((p) => p.id === draft.id);
      if (exists) {
        return prev.map((p) => (p.id === draft.id ? draft : p));
      }
      return [draft, ...prev];
    });
    setStatusMessage(`Saved passport for ${draft.fullName} (${verifyCode}) to local roster.`);
  };

  const handleCreateNew = () => {
    const newId = `athlete-${Date.now()}`;
    const fresh: AthletePassportProfile = {
      id: newId,
      fullName: 'New PTF Athlete',
      koreanName: '',
      dob: '2006-05-15',
      sex: 'male',
      nationalityCode: 'PAK',
      federation: 'Pakistan Taekwondo Federation (PTF)',
      club: 'National Training Academy',
      city: 'Islamabad',
      discipline: 'Kyorugi',
      wtLicenseId: `PAK-${Math.floor(20000 + Math.random() * 70000)}`,
      kukkiwonTconId: `KKW-PK-${Math.floor(100000 + Math.random() * 899999)}`,
      gradingRecords: [
        {
          id: `${newId}-g1`,
          rankId: 'dan-1',
          rankLabel: '1st Dan',
          examDate: '2025-05-20',
          certificateNumber: 'KKW-PK-742110',
          issuingBody: 'Kukkiwon / PTF Promotion Board',
          examinerName: 'Authorized PTF Examiner',
          assessmentNotes: 'Taegeuk 1–8, Koryo & basic sparring',
          verifiedStatus: 'authorized-record',
        },
      ],
      weightLogs: [
        {
          id: `${newId}-w1`,
          date: '2026-10-01',
          weightKg: 66.8,
          eventContext: 'Regional Baseline Check',
          hydrationNote: 'Normal hydration',
        },
        {
          id: `${newId}-w2`,
          date: '2026-12-10',
          weightKg: 66.4,
          eventContext: 'Camp Morning Check',
          hydrationNote: 'Within -68 kg division limit',
        },
      ],
      medicalSafeSportDate: '2026-12-01',
      passportSummary: 'New athlete digital passport profile ready for verification.',
    };
    setDraft(fresh);
    setBuilderTab('identity');
    setStatusMessage('Created blank athlete passport draft. Customize details and click Save to Roster.');
  };

  const handleResetPresets = () => {
    setSavedPassports(DEFAULT_PASSPORT_TEMPLATES);
    setDraft(DEFAULT_PASSPORT_TEMPLATES[0]);
    setStatusMessage('Restored default PTF athlete roster templates.');
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoDataUrl', reader.result);
        setStatusMessage('Uploaded athlete portrait photo to passport preview.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGrading = () => {
    const rankOpt = KUKKIWON_RANK_OPTIONS.find((r) => r.id === newRankId);
    if (!rankOpt || !newExamDate) return;
    const rec: GradingRecord = {
      id: `gr-${Date.now()}`,
      rankId: rankOpt.id,
      rankLabel: rankOpt.label,
      examDate: newExamDate,
      certificateNumber: newCertNo.trim() || draft.kukkiwonTconId,
      issuingBody: newIssuingBody.trim() || draft.federation,
      examinerName: newExaminer.trim() || 'Authorized Kukkiwon Examiner',
      assessmentNotes: newAssessNotes.trim() || 'Curriculum evaluation recorded',
      verifiedStatus: newRecordStatus,
    };
    setDraft((prev) => ({
      ...prev,
      gradingRecords: [...prev.gradingRecords, rec],
    }));
    setSelectedCertRecordId(rec.id);
    setStatusMessage(`Added ${rankOpt.label} grading record (${rec.certificateNumber}).`);
  };

  const handleRemoveGrading = (id: string) => {
    if (draft.gradingRecords.length <= 1) {
      setStatusMessage('At least one baseline grading record must remain on the passport.');
      return;
    }
    setDraft((prev) => ({
      ...prev,
      gradingRecords: prev.gradingRecords.filter((g) => g.id !== id),
    }));
  };

  const handleAddWeightLog = () => {
    const kg = Number(newWeightKg);
    if (!Number.isFinite(kg) || kg < 20 || kg > 200 || !newWeightDate) return;
    const entry: WeightLogEntry = {
      id: `wt-${Date.now()}`,
      date: newWeightDate,
      weightKg: Number(kg.toFixed(1)),
      eventContext: newWeightContext.trim() || 'Official Weigh-In',
      hydrationNote: newHydrationNote.trim() || 'Safe-sport hydration compliant',
    };
    setDraft((prev) => ({
      ...prev,
      weightLogs: [...prev.weightLogs, entry],
    }));
    setStatusMessage(`Logged ${entry.weightKg.toFixed(1)} kg weigh-in on ${entry.date}.`);
  };

  const handleRemoveWeightLog = (id: string) => {
    if (draft.weightLogs.length <= 1) {
      setStatusMessage('Keep at least one weigh-in entry for WT division calculation.');
      return;
    }
    setDraft((prev) => ({
      ...prev,
      weightLogs: prev.weightLogs.filter((w) => w.id !== id),
    }));
  };

  const handleExportJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      verificationCode: verifyCode,
      wtWeightDivision: wtDivision,
      tconEligibility,
      profile: draft,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = draft.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `${slug}-digital-passport.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatusMessage('Exported portable JSON digital passport record.');
  };

  const handleCopyVerification = async () => {
    try {
      await navigator.clipboard.writeText(
        `${verifyCode} | ${draft.fullName} | ${highestRankMeta.label} | ${wtDivision.seniorDivision}`
      );
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      setStatusMessage(`Verification Hash: ${verifyCode}`);
    }
  };

  // Weight SVG Chart scaling
  const chartMinKg = useMemo(() => {
    const vals = sortedWeights.map((w) => w.weightKg);
    if (wtDivision.seniorUpperKg) vals.push(wtDivision.seniorUpperKg);
    return Math.floor(Math.min(...vals) - 2);
  }, [sortedWeights, wtDivision.seniorUpperKg]);

  const chartMaxKg = useMemo(() => {
    const vals = sortedWeights.map((w) => w.weightKg);
    if (wtDivision.seniorUpperKg) vals.push(wtDivision.seniorUpperKg);
    return Math.ceil(Math.max(...vals) + 2);
  }, [sortedWeights, wtDivision.seniorUpperKg]);

  const mapWeightY = (kg: number) => {
    const span = Math.max(1, chartMaxKg - chartMinKg);
    return 118 - ((kg - chartMinKg) / span) * 96;
  };

  return (
    <section id="passport-generator" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-light-primary uppercase">
            Module 14 &amp; 08 · Interactive Builder &amp; Record Verification
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            Athlete Digital Passport &amp; Kukkiwon Record Generator
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Build portable athlete passports with Kukkiwon grading histories, TCON waiting/age eligibility
            checks, WT weight-category tracking, and QR-coded certificate previews.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCreateNew}
            className="inline-flex items-center gap-1.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              person_add
            </span>
            <span>New Athlete</span>
          </button>
          <button
            type="button"
            onClick={handleSaveToRoster}
            className="inline-flex items-center gap-1.5 rounded-sm bg-light-secondary text-light-on-secondary px-3.5 py-2 font-label text-label-sm hover:opacity-90"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              save
            </span>
            <span>Save to Roster</span>
          </button>
          <button
            type="button"
            onClick={handleResetPresets}
            className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-mono text-mono-sm text-light-on-surface-variant hover:text-light-on-surface"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Saved / Preset Roster Switcher */}
      <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-mono-sm text-light-on-surface-variant me-1">
            ROSTER RECORDS ({savedPassports.length}):
          </span>
          {savedPassports.map((item) => {
            const active = item.id === draft.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDraft(item);
                  setSelectedCertRecordId('');
                  setStatusMessage(`Switched passport workspace to ${item.fullName}.`);
                }}
                className={`rounded-sm px-2.5 py-1 font-label text-label-sm border transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {item.fullName}
              </button>
            );
          })}
        </div>

        {statusMessage && (
          <span className="font-mono text-mono-sm text-light-secondary">{statusMessage}</span>
        )}
      </div>

      {/* Main Generator Split: Editor (Left) + Live Card/Certificate Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: 3-Tab Data Studio */}
        <div className="lg:col-span-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-5">
          <div
            role="tablist"
            aria-label="Passport builder tabs"
            className="inline-flex flex-wrap gap-1 rounded bg-light-surface-container p-1 border border-light-outline-variant"
          >
            {(
              [
                { id: 'identity', label: '1. Identity' },
                { id: 'grading', label: `2. Grading (${draft.gradingRecords.length})` },
                { id: 'weight', label: `3. Weight (${draft.weightLogs.length})` },
              ] as { id: BuilderTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={builderTab === tab.id}
                onClick={() => setBuilderTab(tab.id)}
                className={`flex-1 rounded-sm px-3 py-1.5 font-label text-label-md transition-colors whitespace-nowrap ${
                  builderTab === tab.id
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: ATHLETE IDENTITY */}
          {builderTab === 'identity' && (
            <div className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">FULL NAME</span>
                  <input
                    type="text"
                    value={draft.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    KOREAN / ROMANIZED SUBTITLE
                  </span>
                  <input
                    type="text"
                    value={draft.koreanName}
                    onChange={(e) => updateField('koreanName', e.target.value)}
                    placeholder="e.g. 함자 타리크"
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    DATE OF BIRTH (AGE: {tconEligibility.athleteAge})
                  </span>
                  <input
                    type="date"
                    value={draft.dob}
                    onChange={(e) => updateField('dob', e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-mono text-mono-sm text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    WT COMPETITION SEX
                  </span>
                  <select
                    value={draft.sex}
                    onChange={(e) => updateField('sex', e.target.value as SexCode)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface"
                  >
                    <option value="male">Male (WT Men&apos;s Divisions)</option>
                    <option value="female">Female (WT Women&apos;s Divisions)</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">CLUB / DOJANG</span>
                  <input
                    type="text"
                    value={draft.club}
                    onChange={(e) => updateField('club', e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">CITY &amp; NOC</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={draft.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      className="flex-1 rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface"
                    />
                    <input
                      type="text"
                      maxLength={3}
                      value={draft.nationalityCode}
                      onChange={(e) => updateField('nationalityCode', e.target.value.toUpperCase())}
                      className="w-16 rounded-sm border border-light-outline-variant bg-light-surface-container-low px-2 py-2 font-mono text-mono-sm text-center text-light-on-surface"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    PRIMARY DISCIPLINE
                  </span>
                  <select
                    value={draft.discipline}
                    onChange={(e) =>
                      updateField(
                        'discipline',
                        e.target.value as AthletePassportProfile['discipline']
                      )
                    }
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface"
                  >
                    <option value="Kyorugi">Kyorugi</option>
                    <option value="Recognized Poomsae">Recognized Poomsae</option>
                    <option value="Freestyle Poomsae">Freestyle Poomsae</option>
                    <option value="Virtual Taekwondo">Virtual Taekwondo</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    KUKKIWON TCON ID
                  </span>
                  <input
                    type="text"
                    value={draft.kukkiwonTconId}
                    onChange={(e) => updateField('kukkiwonTconId', e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-mono text-mono-sm text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    WT GLOBAL / PTF ID
                  </span>
                  <input
                    type="text"
                    value={draft.wtLicenseId}
                    onChange={(e) => updateField('wtLicenseId', e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-mono text-mono-sm text-light-on-surface"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    MEDICAL &amp; SAFE-SPORT CLEARANCE
                  </span>
                  <input
                    type="date"
                    value={draft.medicalSafeSportDate}
                    onChange={(e) => updateField('medicalSafeSportDate', e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-mono text-mono-sm text-light-on-surface"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  ATHLETE PORTRAIT PHOTO (OPTIONAL LOCAL UPLOAD)
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="text-body-sm text-light-on-surface-variant file:mr-3 file:rounded-sm file:border file:border-light-outline-variant file:bg-light-surface-container-low file:px-3 file:py-1.5 file:font-label file:text-label-sm file:text-light-on-surface"
                  />
                  {draft.photoDataUrl && (
                    <button
                      type="button"
                      onClick={() => updateField('photoDataUrl', undefined)}
                      className="rounded-sm border border-light-outline-variant px-2.5 py-1 font-mono text-mono-sm text-light-error"
                    >
                      Remove Photo
                    </button>
                  )}
                </div>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  FEDERATION &amp; TECHNICAL SUMMARY
                </span>
                <textarea
                  rows={2}
                  value={draft.passportSummary}
                  onChange={(e) => updateField('passportSummary', e.target.value)}
                  className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface"
                />
              </label>
            </div>
          )}

          {/* TAB 2: GRADING RECORDS & KUKKIWON TCON */}
          {builderTab === 'grading' && (
            <div className="flex flex-col gap-4">
              {/* Kukkiwon TCON Eligibility Calculator Card */}
              <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3.5 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-secondary uppercase">
                    Kukkiwon TCON Next Promotion Check
                  </span>
                  <span
                    className={`rounded-sm px-2 py-0.5 font-mono text-mono-sm ${
                      tconEligibility.isWaitMet && tconEligibility.isAgeMet
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-light-surface-variant text-light-on-surface'
                    }`}
                  >
                    Next: {tconEligibility.nextRankLabel}
                  </span>
                </div>
                <div className="font-label text-label-md text-light-on-surface">
                  {tconEligibility.statusHeadline}
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {tconEligibility.guidanceDetail}
                </p>
              </div>

              {/* Recorded Grading History */}
              <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
                {sortedGradings.map((rec) => {
                  const meta = KUKKIWON_RANK_OPTIONS.find((r) => r.id === rec.rankId);
                  return (
                    <div
                      key={rec.id}
                      className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3 flex items-start justify-between gap-3"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-sm px-2 py-0.5 font-label text-label-sm ${
                              meta?.beltClass ?? 'bg-light-inverse-surface text-white'
                            }`}
                          >
                            {rec.rankLabel}
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface">
                            {rec.examDate}
                          </span>
                          <span className="font-mono text-mono-sm text-light-secondary">
                            {rec.certificateNumber}
                          </span>
                        </div>
                        <div className="font-body text-body-sm text-light-on-surface-variant">
                          {rec.issuingBody} · Examiner: {rec.examinerName}
                        </div>
                        <div className="font-body text-body-sm text-light-on-surface">
                          {rec.assessmentNotes}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCertRecordId(rec.id);
                            setPreviewMode('certificate');
                          }}
                          className="font-mono text-mono-sm text-light-primary hover:underline"
                        >
                          View Cert
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveGrading(rec.id)}
                          aria-label={`Remove ${rec.rankLabel} record`}
                          className="font-mono text-mono-sm text-light-error hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add Grading Form */}
              <div className="rounded-sm border border-light-outline-variant bg-light-surface-container-low p-3.5 flex flex-col gap-3">
                <div className="font-mono text-mono-sm text-light-primary uppercase">
                  + Log New Geup / Poom / Dan Grading Record
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <select
                    value={newRankId}
                    onChange={(e) => setNewRankId(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-body text-body-sm text-light-on-surface"
                  >
                    {KUKKIWON_RANK_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label} ({opt.korean})
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    value={newExamDate}
                    onChange={(e) => setNewExamDate(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-mono text-mono-sm text-light-on-surface"
                  />
                  <input
                    type="text"
                    value={newCertNo}
                    onChange={(e) => setNewCertNo(e.target.value)}
                    placeholder="Certificate No. (e.g. KKW-PK-061420)"
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-mono text-mono-sm text-light-on-surface"
                  />
                  <input
                    type="text"
                    value={newExaminer}
                    onChange={(e) => setNewExaminer(e.target.value)}
                    placeholder="Authorized Examiner Name"
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-body text-body-sm text-light-on-surface"
                  />
                  <input
                    type="text"
                    value={newIssuingBody}
                    onChange={(e) => setNewIssuingBody(e.target.value)}
                    placeholder="Issuing Body"
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-body text-body-sm text-light-on-surface"
                  />
                  <select
                    value={newRecordStatus}
                    onChange={(e) =>
                      setNewRecordStatus(
                        e.target.value as 'authorized-record' | 'preparation-log'
                      )
                    }
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-body text-body-sm text-light-on-surface"
                  >
                    <option value="authorized-record">Authorized Kukkiwon / PTF Record</option>
                    <option value="preparation-log">Mock / Academy Prep Log</option>
                  </select>
                </div>
                <input
                  type="text"
                  value={newAssessNotes}
                  onChange={(e) => setNewAssessNotes(e.target.value)}
                  placeholder="Assessment notes (Poomsae, Kyorugi, Breaking)"
                  className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-body text-body-sm text-light-on-surface"
                />
                <button
                  type="button"
                  onClick={handleAddGrading}
                  className="rounded-sm bg-light-primary text-light-on-primary px-3 py-2 font-label text-label-md hover:bg-light-primary-container"
                >
                  Add Grading Record
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: WEIGHT CATEGORY TRACKING */}
          {builderTab === 'weight' && (
            <div className="flex flex-col gap-4">
              {/* Live WT Division Calculation Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3">
                  <div className="font-mono text-mono-sm text-light-on-surface-variant">LATEST WEIGH-IN</div>
                  <div className="font-headline text-title-lg text-light-on-surface tabular-nums">
                    {latestWeight ? `${latestWeight.weightKg.toFixed(1)} kg` : '—'}
                  </div>
                </div>
                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3">
                  <div className="font-mono text-mono-sm text-light-secondary">WT SENIOR DIVISION</div>
                  <div className="font-label text-label-lg text-light-on-surface">
                    {wtDivision.seniorDivision}
                  </div>
                  <div className="font-mono text-mono-sm text-light-on-surface-variant">
                    {wtDivision.marginToCeilingKg !== null
                      ? `${wtDivision.marginToCeilingKg.toFixed(1)} kg below limit`
                      : 'Open heavyweight ceiling'}
                  </div>
                </div>
                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3">
                  <div className="font-mono text-mono-sm text-light-primary">OLYMPIC BRACKET</div>
                  <div className="font-label text-label-md text-light-on-surface">
                    {wtDivision.olympicDivision}
                  </div>
                </div>
              </div>

              {/* Blueprint Page 8 Youth / Rapid Weight-Loss Safety Guardrail */}
              {(tconEligibility.athleteAge < 18 || weightDropPct >= 3) && (
                <div className="rounded-sm border border-light-primary bg-light-surface-container-low p-3 font-body text-body-sm text-light-on-surface">
                  <strong className="text-light-primary">Safe-Sport Weight Advisory:</strong>{' '}
                  {weightDropPct >= 3
                    ? `Detected ${weightDropPct.toFixed(1)}% weight drop since previous entry. `
                    : 'Youth athlete (<18 yrs) profile active. '}
                  PTF Blueprint governance prohibits unsafe rapid weight-loss or dehydration protocols; adjust
                  competition division upward instead of extreme cutting.
                </div>
              )}

              {/* SVG Weight Trend & Division Ceiling Chart */}
              <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    WEIGHT LOG TREND vs. WT DIVISION CEILING
                  </span>
                  {wtDivision.seniorUpperKg && (
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                      Limit: {wtDivision.seniorUpperKg} kg
                    </span>
                  )}
                </div>
                <svg viewBox="0 0 420 140" className="w-full h-36" aria-label="Weight category trend chart">
                  {wtDivision.seniorUpperKg && (
                    <>
                      <line
                        x1="28"
                        y1={mapWeightY(wtDivision.seniorUpperKg)}
                        x2="404"
                        y2={mapWeightY(wtDivision.seniorUpperKg)}
                        stroke="#903F00"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                      <text
                        x="32"
                        y={Math.max(14, mapWeightY(wtDivision.seniorUpperKg) - 5)}
                        fill="#903F00"
                        fontSize="10"
                        fontFamily="Source Code Pro, monospace"
                      >
                        MAX {wtDivision.seniorUpperKg} kg
                      </text>
                    </>
                  )}
                  {sortedWeights.length >= 2 && (
                    <polyline
                      fill="none"
                      stroke="#006A63"
                      strokeWidth="2.5"
                      points={sortedWeights
                        .map((w, idx) => {
                          const x = 36 + (idx / Math.max(1, sortedWeights.length - 1)) * 356;
                          const y = mapWeightY(w.weightKg);
                          return `${x},${y}`;
                        })
                        .join(' ')}
                    />
                  )}
                  {sortedWeights.map((w, idx) => {
                    const x =
                      sortedWeights.length === 1
                        ? 210
                        : 36 + (idx / (sortedWeights.length - 1)) * 356;
                    const y = mapWeightY(w.weightKg);
                    return (
                      <g key={w.id}>
                        <circle cx={x} cy={y} r="4.5" fill="#005998" stroke="#FCF9F4" strokeWidth="1.5" />
                        <text
                          x={x}
                          y={y - 8}
                          textAnchor="middle"
                          fill="#1C1C19"
                          fontSize="10"
                          fontFamily="Source Code Pro, monospace"
                        >
                          {w.weightKg.toFixed(1)}
                        </text>
                        <text
                          x={x}
                          y="134"
                          textAnchor="middle"
                          fill="#564236"
                          fontSize="9"
                          fontFamily="Source Code Pro, monospace"
                        >
                          {w.date.slice(2, 10)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Weigh-In History Entries */}
              <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto pr-1">
                {sortedWeights.map((w) => {
                  const mapped = resolveWtWeightDivision(w.weightKg, draft.sex);
                  return (
                    <div
                      key={w.id}
                      className="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3 py-2 flex items-center justify-between gap-2 text-body-sm"
                    >
                      <div>
                        <span className="font-mono text-mono-sm text-light-on-surface">{w.date}</span> ·{' '}
                        <strong className="text-light-primary tabular-nums">{w.weightKg.toFixed(1)} kg</strong>{' '}
                        <span className="text-light-secondary">({mapped.seniorDivision})</span>
                        <div className="text-light-on-surface-variant text-xs">
                          {w.eventContext} — {w.hydrationNote}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveWeightLog(w.id)}
                        className="font-mono text-mono-sm text-light-error hover:underline shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Log New Weigh-in Form */}
              <div className="rounded-sm border border-light-outline-variant bg-light-surface-container-low p-3.5 flex flex-col gap-2.5">
                <div className="font-mono text-mono-sm text-light-secondary uppercase">
                  + Log Official or Conditioning Weigh-In
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="date"
                    value={newWeightDate}
                    onChange={(e) => setNewWeightDate(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-mono text-mono-sm text-light-on-surface"
                  />
                  <input
                    type="number"
                    step="0.1"
                    min={20}
                    max={180}
                    value={newWeightKg}
                    onChange={(e) => setNewWeightKg(e.target.value)}
                    placeholder="Weight (kg)"
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-mono text-mono-sm text-light-on-surface"
                  />
                  <input
                    type="text"
                    value={newWeightContext}
                    onChange={(e) => setNewWeightContext(e.target.value)}
                    placeholder="Event / Check Context"
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-body text-body-sm text-light-on-surface"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newHydrationNote}
                    onChange={(e) => setNewHydrationNote(e.target.value)}
                    placeholder="Hydration / Safe-Sport Readiness Note"
                    className="flex-1 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 font-body text-body-sm text-light-on-surface"
                  />
                  <button
                    type="button"
                    onClick={handleAddWeightLog}
                    className="rounded-sm bg-light-secondary text-light-on-secondary px-4 py-1.5 font-label text-label-md hover:opacity-90 whitespace-nowrap"
                  >
                    Log Weight
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: LIVE PASSPORT & KUKKIWON CERTIFICATE PREVIEW + EXPORT */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* Preview Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded bg-light-surface-container p-1 border border-light-outline-variant">
              <button
                type="button"
                onClick={() => setPreviewMode('passport')}
                className={`rounded-sm px-3 py-1.5 font-label text-label-sm transition-colors ${
                  previewMode === 'passport'
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Digital Passport Card
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('certificate')}
                className={`rounded-sm px-3 py-1.5 font-label text-label-sm transition-colors ${
                  previewMode === 'certificate'
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Kukkiwon Certificate Sheet
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyVerification}
              className="rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1.5 font-mono text-mono-sm text-light-secondary hover:bg-light-surface-container"
            >
              {copiedHash ? 'Hash Copied' : `Hash: ${verifyCode}`}
            </button>
          </div>

          {/* PREVIEW MODE A: PTF ATHLETE DIGITAL PASSPORT CARD */}
          {previewMode === 'passport' && (
            <div className="rounded-md overflow-hidden border-2 border-light-outline-variant bg-light-surface-container-lowest">
              {/* Header Bar */}
              <div className="bg-light-inverse-surface text-light-inverse-on-surface px-5 py-4 border-b-4 border-light-primary flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <SafeImage
                    src={STITCH_IMAGES.crest}
                    alt="PTF Crest"
                    isCrest
                    className="w-10 h-10 rounded-full object-contain bg-white p-0.5 shrink-0"
                  />
                  <div>
                    <div className="font-mono text-[11px] text-light-inverse-primary uppercase">
                      Athlete Digital Passport · {draft.nationalityCode}
                    </div>
                    <div className="font-headline text-title-md leading-tight">{draft.federation}</div>
                  </div>
                </div>
                <div className="text-right font-mono text-[11px] text-[#E6DDD3]">
                  <div>WT: {draft.wtLicenseId}</div>
                  <div>TCON: {draft.kukkiwonTconId}</div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {draft.photoDataUrl ? (
                      <img
                        src={draft.photoDataUrl}
                        alt={draft.fullName}
                        className="w-16 h-16 rounded-full object-cover border-2 border-light-primary shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-light-tertiary text-light-on-tertiary border-2 border-light-primary flex items-center justify-center font-headline text-headline-sm shrink-0">
                        {getInitials(draft.fullName)}
                      </div>
                    )}

                    <div>
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        {draft.fullName}
                      </h3>
                      <div className="font-mono text-mono-sm text-light-on-surface-variant">
                        {draft.koreanName ? `${draft.koreanName} · ` : ''}
                        DOB {draft.dob} ({tconEligibility.athleteAge} yrs)
                      </div>
                      <div className="font-body text-body-sm text-light-on-surface-variant">
                        {draft.club} ({draft.city}) · {draft.discipline}
                      </div>
                    </div>
                  </div>

                  {/* Deterministic SVG QR Verification Matrix */}
                  <div className="flex flex-col items-center gap-1 rounded-sm border border-light-outline-variant bg-white p-2">
                    <svg
                      viewBox="0 0 21 21"
                      className="w-16 h-16"
                      shapeRendering="crispEdges"
                      aria-label={`QR verification matrix for ${verifyCode}`}
                    >
                      <rect width="21" height="21" fill="#FFFFFF" />
                      {qrMatrix.map((row, r) =>
                        row.map((on, c) =>
                          on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#1C1C19" /> : null
                        )
                      )}
                    </svg>
                    <span className="font-mono text-[10px] text-light-primary">{verifyCode}</span>
                  </div>
                </div>

                {/* Belt Rank Strip */}
                <div
                  className={`rounded-sm px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 ${
                    highestRankMeta.beltClass
                  } ${highestRankMeta.stripeClass ?? ''}`}
                >
                  <span className="font-headline text-title-md">
                    {highestRankMeta.label} · {highestRankMeta.korean}
                  </span>
                  <span className="font-mono text-mono-sm opacity-90">
                    Cert: {highestGrading?.certificateNumber ?? '—'} ({highestGrading?.examDate ?? '—'})
                  </span>
                </div>

                {/* Weight & TCON Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3">
                    <div className="font-mono text-mono-sm text-light-secondary uppercase">
                      WT Weight Category
                    </div>
                    <div className="font-title text-title-md text-light-on-surface mt-0.5">
                      {wtDivision.seniorDivision}
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      {wtDivision.olympicDivision} · Last: {latestWeight?.weightKg.toFixed(1) ?? '—'} kg
                    </div>
                  </div>

                  <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-3">
                    <div className="font-mono text-mono-sm text-light-primary uppercase">
                      Kukkiwon TCON Status
                    </div>
                    <div className="font-title text-title-md text-light-on-surface mt-0.5">
                      Next: {tconEligibility.nextRankLabel}
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      {tconEligibility.isWaitMet && tconEligibility.isAgeMet
                        ? 'Waiting period & age satisfied'
                        : `Earliest: ${tconEligibility.earliestEligibleDate}`}
                    </div>
                  </div>
                </div>

                <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                  <span>{sortedGradings.length} Promotion Records · {sortedWeights.length} Weigh-Ins</span>
                  <span>Medical/Safe-Sport: {draft.medicalSafeSportDate}</span>
                </div>
              </div>

              <div className="px-5 py-2.5 bg-light-surface-container border-t border-light-outline-variant font-mono text-[11px] text-light-on-surface-variant">
                RECORD PREVIEW ONLY · Official Kukkiwon certification must be verified via kukkiwon.or.kr /
                tcon.net.
              </div>
            </div>
          )}

          {/* PREVIEW MODE B: KUKKIWON DAN / POOM CERTIFICATE SHEET */}
          {previewMode === 'certificate' && (
            <div className="rounded-md border-4 border-light-primary bg-light-surface-container-lowest p-5">
              <div className="border-2 border-light-tertiary p-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
                  <span className="font-mono text-mono-sm text-light-primary uppercase">
                    Kukkiwon / TCON Record Preview
                  </span>
                  <select
                    aria-label="Select grading record to preview as certificate"
                    value={activeCertificateRecord?.id ?? ''}
                    onChange={(e) => setSelectedCertRecordId(e.target.value)}
                    className="rounded-sm border border-light-outline-variant bg-light-surface-container-low px-2.5 py-1 font-mono text-mono-sm text-light-on-surface"
                  >
                    {sortedGradings.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.rankLabel} ({g.examDate})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-center flex flex-col items-center gap-2 py-2">
                  <div className="font-headline text-headline-md text-light-on-surface tracking-wide">
                    CERTIFICATE OF DAN / POOM RECORD
                  </div>
                  <div className="font-mono text-mono-sm text-light-secondary">
                    CERT NO: {activeCertificateRecord?.certificateNumber ?? draft.kukkiwonTconId} · TCON:{' '}
                    {draft.kukkiwonTconId}
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
                    This portfolio record documents the belt promotion examination of
                  </p>
                  <div className="font-display text-headline-lg text-light-tertiary">
                    {draft.fullName.toUpperCase()}
                  </div>
                  <div className="font-mono text-mono-sm text-light-on-surface-variant">
                    DOB {draft.dob} · {draft.nationalityCode} · {draft.club}, {draft.city}
                  </div>

                  <div className="mt-3 rounded-sm border-2 border-light-primary bg-light-surface-container-low px-8 py-3">
                    <div className="font-mono text-mono-sm text-light-primary uppercase">
                      Documented Grade
                    </div>
                    <div className="font-headline text-headline-md text-light-on-surface">
                      {activeCertificateRankMeta.label} · {activeCertificateRankMeta.korean}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-3 border-t border-light-outline-variant">
                  <div className="sm:col-span-8 flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant">
                    <div>
                      <strong className="text-light-on-surface">Exam Date:</strong>{' '}
                      {activeCertificateRecord?.examDate ?? '—'}
                    </div>
                    <div>
                      <strong className="text-light-on-surface">Issuing Body:</strong>{' '}
                      {activeCertificateRecord?.issuingBody ?? draft.federation}
                    </div>
                    <div>
                      <strong className="text-light-on-surface">Examiner:</strong>{' '}
                      {activeCertificateRecord?.examinerName ?? '—'}
                    </div>
                    <div>
                      <strong className="text-light-on-surface">Assessment:</strong>{' '}
                      {activeCertificateRecord?.assessmentNotes ?? '—'}
                    </div>
                  </div>

                  <div className="sm:col-span-4 flex flex-col items-center gap-1">
                    <div className="rounded-sm border border-light-outline-variant bg-white p-1.5">
                      <svg viewBox="0 0 21 21" className="w-16 h-16" shapeRendering="crispEdges">
                        <rect width="21" height="21" fill="#FFFFFF" />
                        {qrMatrix.map((row, r) =>
                          row.map((on, c) =>
                            on ? (
                              <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#1C1C19" />
                            ) : null
                          )
                        )}
                      </svg>
                    </div>
                    <span className="font-mono text-[10px] text-light-primary">{verifyCode}</span>
                  </div>
                </div>

                <div className="rounded-sm bg-light-surface-container px-3 py-2 font-mono text-[11px] text-light-on-surface-variant text-center">
                  EDUCATIONAL &amp; FEDERATION RECORD PREVIEW · DOES NOT INDEPENDENTLY AWARD KUKKIWON
                  RANK. VERIFY AT TCON.NET.
                </div>
              </div>
            </div>
          )}

          {/* Export Actions Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => exportPassportCardPng(draft)}
              className="inline-flex items-center justify-center gap-1.5 rounded bg-light-primary text-light-on-primary px-3.5 py-2.5 font-label text-label-md hover:bg-light-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                badge
              </span>
              <span>Download Passport PNG</span>
            </button>

            <button
              type="button"
              onClick={() => exportKukkiwonCertificatePng(draft)}
              className="inline-flex items-center justify-center gap-1.5 rounded bg-light-secondary text-light-on-secondary px-3.5 py-2.5 font-label text-label-md hover:opacity-90 transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                workspace_premium
              </span>
              <span>Download Cert PNG</span>
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center justify-center gap-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-3.5 py-2.5 font-label text-label-md hover:bg-light-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
