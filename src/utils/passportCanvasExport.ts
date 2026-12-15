import {
  AthletePassportProfile,
  buildVerificationCode,
  generateDeterministicQrMatrix,
  resolveWtWeightDivision,
} from '../data/passportData';

function triggerDownload(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function drawQrOnCanvas(
  ctx: CanvasRenderingContext2D,
  matrix: boolean[][],
  x: number,
  y: number,
  totalPx: number,
  fg = '#1C1C19',
  bg = '#FFFFFF'
) {
  const n = matrix.length;
  const cell = Math.floor(totalPx / n);
  const actual = cell * n;
  ctx.fillStyle = bg;
  ctx.fillRect(x - 8, y - 8, actual + 16, actual + 16);
  ctx.strokeStyle = '#DDC1B3';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 8, y - 8, actual + 16, actual + 16);

  ctx.fillStyle = fg;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (matrix[r][c]) {
        ctx.fillRect(x + c * cell, y + r * cell, cell, cell);
      }
    }
  }
}

export function exportPassportCardPng(profile: AthletePassportProfile) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 740;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sortedGradings = [...profile.gradingRecords].sort((a, b) =>
    a.examDate.localeCompare(b.examDate)
  );
  const latestRank = sortedGradings[sortedGradings.length - 1];
  const sortedWeights = [...profile.weightLogs].sort((a, b) => a.date.localeCompare(b.date));
  const latestWeight = sortedWeights[sortedWeights.length - 1];
  const division = resolveWtWeightDivision(latestWeight?.weightKg ?? 65, profile.sex);
  const verifyCode = buildVerificationCode(profile);
  const qr = generateDeterministicQrMatrix(verifyCode);

  // Alabaster paper background
  ctx.fillStyle = '#FCF9F4';
  ctx.fillRect(0, 0, 1200, 740);

  // Outer border frame
  ctx.strokeStyle = '#DDC1B3';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, 1160, 700);

  // Top dark header band
  ctx.fillStyle = '#1C1C19';
  ctx.fillRect(20, 20, 1160, 112);

  // Terracotta accent stripe
  ctx.fillStyle = '#903F00';
  ctx.fillRect(20, 132, 1160, 10);

  ctx.fillStyle = '#99EFE5';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('PTF DIGITAL TAEKWONDO WORLD · ATHLETE DIGITAL PASSPORT', 52, 62);

  ctx.fillStyle = '#FCF9F4';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(profile.federation.toUpperCase(), 52, 106);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#E6DDD3';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(`WT ID: ${profile.wtLicenseId}`, 1144, 68);
  ctx.fillText(`TCON: ${profile.kukkiwonTconId}`, 1144, 102);
  ctx.textAlign = 'left';

  // Monogram / Crest Circle
  ctx.fillStyle = '#005998';
  ctx.beginPath();
  ctx.arc(118, 254, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#903F00';
  ctx.lineWidth = 5;
  ctx.stroke();

  const initials = profile.fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 40px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(initials || 'TK', 118, 268);
  ctx.textAlign = 'left';

  // Athlete Identity Details
  ctx.fillStyle = '#1C1C19';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText(profile.fullName, 212, 232);

  ctx.fillStyle = '#564236';
  ctx.font = '22px monospace';
  ctx.fillText(
    `${profile.koreanName ? `${profile.koreanName} · ` : ''}${profile.nationalityCode} · DOB ${profile.dob} · ${profile.sex.toUpperCase()}`,
    212,
    270
  );
  ctx.fillText(`${profile.club} (${profile.city}) · ${profile.discipline}`, 212, 304);

  // Two-column spec blocks
  const drawCard = (x: number, y: number, w: number, h: number, label: string, val: string, sub: string) => {
    ctx.fillStyle = '#F5EFE7';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#DDC1B3';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = '#006A63';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(label, x + 20, y + 32);

    ctx.fillStyle = '#1C1C19';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(val, x + 20, y + 72);

    ctx.fillStyle = '#564236';
    ctx.font = '18px sans-serif';
    ctx.fillText(sub, x + 20, y + 104);
  };

  drawCard(
    52,
    356,
    430,
    128,
    'HIGHEST KUKKIWON / PTF RANK',
    latestRank?.rankLabel ?? 'Unranked',
    `Cert: ${latestRank?.certificateNumber ?? 'Pending'} · Issued ${latestRank?.examDate ?? '—'}`
  );

  drawCard(
    504,
    356,
    420,
    128,
    'WT WEIGHT CATEGORY TRACKER',
    `${division.seniorDivision} (${latestWeight ? `${latestWeight.weightKg.toFixed(1)} kg` : '—'})`,
    `Olympic Bracket: ${division.olympicDivision}`
  );

  drawCard(
    52,
    506,
    872,
    118,
    'GRADING & SAFE-SPORT RECORD SUMMARY',
    `${sortedGradings.length} Recorded Promotions · Medical / Safe-Sport: ${profile.medicalSafeSportDate}`,
    profile.passportSummary.slice(0, 78)
  );

  // QR Verification Block on Right
  drawQrOnCanvas(ctx, qr, 964, 212, 168);
  ctx.fillStyle = '#1C1C19';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('VERIFICATION HASH', 1048, 412);
  ctx.fillStyle = '#903F00';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(verifyCode, 1048, 442);
  ctx.fillStyle = '#564236';
  ctx.font = '14px sans-serif';
  ctx.fillText('Scan for PTF record check', 1048, 470);
  ctx.textAlign = 'left';

  // Footer governance watermark
  ctx.fillStyle = '#EFE8DD';
  ctx.fillRect(20, 650, 1160, 70);
  ctx.fillStyle = '#564236';
  ctx.font = '15px monospace';
  ctx.fillText(
    'RECORD PREVIEW ONLY · Verify official Dan status via kukkiwon.or.kr / tcon.net · Does not independently confer Kukkiwon certification.',
    44,
    692
  );

  const safeSlug = profile.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  triggerDownload(canvas.toDataURL('image/png'), `${safeSlug}-ptf-passport.png`);
}

export function exportKukkiwonCertificatePng(profile: AthletePassportProfile) {
  const canvas = document.createElement('canvas');
  canvas.width = 1400;
  canvas.height = 960;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sortedGradings = [...profile.gradingRecords].sort((a, b) =>
    a.examDate.localeCompare(b.examDate)
  );
  const latestRank = sortedGradings[sortedGradings.length - 1];
  const verifyCode = buildVerificationCode(profile);
  const qr = generateDeterministicQrMatrix(`${verifyCode}|CERT|${latestRank?.certificateNumber ?? ''}`);

  // Warm parchment certificate paper
  ctx.fillStyle = '#FCF9F4';
  ctx.fillRect(0, 0, 1400, 960);

  // Ornamental Double Frame
  ctx.strokeStyle = '#903F00';
  ctx.lineWidth = 8;
  ctx.strokeRect(36, 36, 1328, 888);

  ctx.strokeStyle = '#005998';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(52, 52, 1296, 856);

  // Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#903F00';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('KUKKIWON · TCON & FEDERATION RECORD PREVIEW', 700, 122);

  ctx.fillStyle = '#1C1C19';
  ctx.font = 'bold 54px serif';
  ctx.fillText('CERTIFICATE OF DAN / POOM RECORD', 700, 190);

  ctx.fillStyle = '#564236';
  ctx.font = 'bold 22px monospace';
  ctx.fillText(
    `CERTIFICATE NO: ${latestRank?.certificateNumber ?? profile.kukkiwonTconId} · TCON ID: ${profile.kukkiwonTconId}`,
    700,
    240
  );

  // Divider line
  ctx.strokeStyle = '#DDC1B3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(260, 274);
  ctx.lineTo(1140, 274);
  ctx.stroke();

  // Recipient Name
  ctx.fillStyle = '#564236';
  ctx.font = '24px sans-serif';
  ctx.fillText('This athlete grading record certifies the documented progression of', 700, 344);

  ctx.fillStyle = '#005998';
  ctx.font = 'bold 58px sans-serif';
  ctx.fillText(profile.fullName.toUpperCase(), 700, 422);

  ctx.fillStyle = '#564236';
  ctx.font = '24px monospace';
  ctx.fillText(
    `DOB: ${profile.dob} · ${profile.nationalityCode} · ${profile.club}, ${profile.city}`,
    700,
    468
  );

  // Rank Seal Box
  ctx.fillStyle = '#F5EFE7';
  ctx.fillRect(390, 512, 620, 138);
  ctx.strokeStyle = '#903F00';
  ctx.lineWidth = 3;
  ctx.strokeRect(390, 512, 620, 138);

  ctx.fillStyle = '#903F00';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('DOCUMENTED RANK / GRADE', 700, 554);

  ctx.fillStyle = '#1C1C19';
  ctx.font = 'bold 48px sans-serif';
  ctx.fillText(latestRank?.rankLabel ?? '1st Dan', 700, 616);

  // Examiner & Issue Info (Bottom Left)
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1C1C19';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(`ISSUED: ${latestRank?.examDate ?? '—'}`, 110, 738);
  ctx.fillStyle = '#564236';
  ctx.font = '20px sans-serif';
  ctx.fillText(`Issuing Authority: ${latestRank?.issuingBody ?? profile.federation}`, 110, 774);
  ctx.fillText(`Examiner: ${latestRank?.examinerName ?? 'Authorized Kukkiwon Panel'}`, 110, 808);

  // QR Verification (Bottom Right)
  drawQrOnCanvas(ctx, qr, 1136, 680, 147);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#903F00';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(verifyCode, 1210, 858);

  // Governance disclaimer footer
  ctx.fillStyle = '#564236';
  ctx.font = '15px monospace';
  ctx.fillText(
    'DIGITAL PORTFOLIO PREVIEW — NOT AN OFFICIAL KUKKIWON CERTIFICATE. VERIFY AUTHENTICITY AT TCON.NET.',
    700,
    886
  );

  const safeSlug = profile.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  triggerDownload(canvas.toDataURL('image/png'), `${safeSlug}-kukkiwon-record-preview.png`);
}
