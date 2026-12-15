import { useId } from 'react';
import {
  GearSpecIconKind,
  TaekwondoEquipmentItem,
} from '../data/taekwondoEquipmentData';

interface TaekwondoGearArtworkProps {
  item: TaekwondoEquipmentItem;
  className?: string;
}

export function SpecHexIcon({
  kind,
  className = 'ico',
}: {
  kind: GearSpecIconKind;
  className?: string;
}) {
  switch (kind) {
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6l7-3z" />
          <path d="M9.5 11.8l1.8 1.8 3.5-3.6" />
        </svg>
      );
    case 'sensor':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <circle cx="6.5" cy="7" r="1.6" />
          <circle cx="12" cy="7" r="1.6" />
          <circle cx="17.5" cy="7" r="1.6" />
          <circle cx="9.2" cy="11.5" r="1.6" />
          <circle cx="14.8" cy="11.5" r="1.6" />
          <circle cx="6.5" cy="16" r="1.6" />
          <circle cx="12" cy="16" r="1.6" />
          <circle cx="17.5" cy="16" r="1.6" />
        </svg>
      );
    case 'airflow':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <path d="M4 9h11a2.5 2.5 0 1 0-2.5-2.5" />
          <path d="M4 13h14a2.5 2.5 0 1 1-2.5 2.5" />
          <path d="M4 17h7.5a2 2 0 1 1-2 2" />
        </svg>
      );
    case 'strap':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="8" width="16" height="8" rx="2.5" />
          <path d="M9 8v8M14 11h3" />
        </svg>
      );
    case 'acoustic':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
        </svg>
      );
    case 'foam':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17.5h10a3.8 3.8 0 0 0 .5-7.55A5.3 5.3 0 0 0 7.2 8.9 4.2 4.2 0 0 0 7 17.5z" />
        </svg>
      );
    case 'weave':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <path d="M5 7l14 10M5 12l14-5M5 17l14-5" />
        </svg>
      );
    case 'fabric':
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4l8 5-8 5-8-5 8-5z" />
          <path d="M4 13l8 5 8-5" />
        </svg>
      );
  }
}

export function TaekwondoGearArtwork({
  item,
  className = 'w-full h-full object-contain',
}: TaekwondoGearArtworkProps) {
  const rawId = useId().replace(/:/g, '');
  const g1 = `tkd-g1-${rawId}`;
  const g2 = `tkd-g2-${rawId}`;
  const g3 = `tkd-g3-${rawId}`;
  const t = item.theme;

  const renderShape = () => {
    switch (item.shape) {
      case 'dobok':
        return (
          <g transform="translate(230 176) rotate(-5)">
            {/* Sleeves & Jacket Body */}
            <path
              d="M-60,-108 L-148,-46 L-118,-4 L-72,-34 L-70,104 L70,104 L72,-34 L118,-4 L148,-46 L60,-108 L26,-116 C12,-96 -12,-96 -26,-116 Z"
              fill={`url(#${g1})`}
              stroke="#C9D3E0"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Diamond rib texture lines */}
            <path d="M-54,-64 L54,-64 M-58,-28 L58,-28 M-62,62 L62,62" stroke="#D7E0EC" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.7" />
            {/* V-neck Black Dan Collar */}
            <path d="M-28,-115 L0,-34 L28,-115 L14,-118 L0,-66 L-14,-118 Z" fill="#182238" stroke="#0E1524" strokeWidth="2" />
            {/* Lapel fold */}
            <path d="M0,-34 L-2,102" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* PTF / WT Chest Crest */}
            <circle cx="38" cy="-42" r="14" fill={t.esp} stroke={t.gold} strokeWidth="2.5" />
            <path d="M32,-42 A6,6 0 0,1 44,-42 A3,3 0 0,1 38,-42 A3,3 0 0,0 32,-42 Z" fill={t.gold} />
            {/* Black Belt & Hanging Ends */}
            <rect x="-74" y="18" width="148" height="20" rx="5" fill="#161E31" stroke="#334155" strokeWidth="2" />
            <path d="M-18,32 L-46,118 L-24,124 L-2,38 Z" fill="#161E31" stroke="#0F172A" strokeWidth="1.5" />
            <path d="M18,32 L46,118 L24,124 L2,38 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
            <rect x="-15" y="15" width="30" height="26" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="2" />
            {/* Gold Dan Stripes on belt */}
            <rect x="28" y="96" width="14" height="4" transform="rotate(-14 35 98)" fill="#F4C430" />
            <rect x="25" y="88" width="14" height="4" transform="rotate(-14 32 90)" fill="#F4C430" />
            <rect x="22" y="80" width="14" height="4" transform="rotate(-14 29 82)" fill="#F4C430" />
          </g>
        );

      case 'hogu-hong':
      case 'hogu-chong': {
        const isHong = item.shape === 'hogu-hong';
        const primaryA = isHong ? '#D93829' : '#1E64B4';
        const primaryB = isHong ? '#9E1F16' : '#0E3972';
        const trimCol = isHong ? '#2A1A14' : '#0B2447';
        const accentGold = isHong ? '#F6A35C' : '#6FE0DE';
        return (
          <g transform="translate(230 176) rotate(-7)">
            <defs>
              <linearGradient id={`hg-${rawId}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={primaryA} />
                <stop offset="100%" stopColor={primaryB} />
              </linearGradient>
            </defs>
            {/* Back Lacing Straps */}
            <path d="M-85,-32 L-124,-10 M85,-32 L124,-10 M-96,42 L-134,54 M96,42 L134,54" stroke="#F8FAFC" strokeWidth="9" strokeLinecap="round" />
            {/* Shoulder Guards */}
            <path d="M-82,-104 C-112,-104 -126,-70 -106,-38 L-68,-44 L-50,-112 Z" fill={trimCol} stroke="#F8FAFC" strokeWidth="4" />
            <path d="M82,-104 C112,-104 126,-70 106,-38 L68,-44 L50,-112 Z" fill={trimCol} stroke="#F8FAFC" strokeWidth="4" />
            {/* Main Hogu Shell */}
            <path
              d="M-66,-98 L-34,-104 C-14,-82 14,-82 34,-104 L66,-98 L94,-32 C110,18 112,74 88,108 L46,118 C16,104 -16,104 -46,118 L-88,108 C-112,74 -110,18 -94,-32 Z"
              fill={`url(#hg-${rawId})`}
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Inner Collar Binding */}
            <path d="M-40,-102 C-16,-74 16,-74 40,-102" fill="none" stroke={trimCol} strokeWidth="9" strokeLinecap="round" />
            {/* Rib / Piezo Sensor Target Matrix */}
            <circle cx="0" cy="-2" r="44" fill="none" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.92" />
            <circle cx="0" cy="-2" r="24" fill="none" stroke={accentGold} strokeWidth="3" strokeDasharray="6 4" />
            <path d="M-54,-4 L-26,-4 M26,-4 L54,-4 M0,-54 L0,-28 M0,24 L0,54" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.88" />
            {/* Side Piezo Bars */}
            <rect x="-78" y="-12" width="18" height="58" rx="7" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="60" y="-12" width="18" height="58" rx="7" fill="rgba(255,255,255,0.16)" stroke="#FFFFFF" strokeWidth="2.5" />
            {/* Electronic Sensor Core Badge */}
            <rect x="-24" y="64" width="48" height="26" rx="8" fill={trimCol} stroke={accentGold} strokeWidth="2.5" />
            <text x="0" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              {isHong ? 'HONG K2' : 'CHONG K2'}
            </text>
            {/* Gloss Highlight */}
            <path d="M-48,-62 C-18,-50 18,-50 52,-68" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="6" strokeLinecap="round" />
          </g>
        );
      }

      case 'kick-paddle':
        return (
          <g transform="translate(230 176) rotate(-26)">
            {/* Wrist loop */}
            <path d="M-142,20 C-178,44 -158,76 -118,52" fill="none" stroke={t.esp} strokeWidth="9" strokeLinecap="round" />
            {/* Handle */}
            <rect x="-126" y="-14" width="84" height="34" rx="14" fill={t.esp} stroke="#FFFFFF" strokeWidth="3.5" />
            {/* Double Leaf Back Leaf (Shadow Leaf) */}
            <path
              d="M-46,-20 L58,-68 C108,-82 146,-46 146,-4 C146,38 108,74 58,60 L-46,16 Z"
              fill={t.bgDeep}
              stroke="#FFFFFF"
              strokeWidth="4"
              transform="translate(8, 12)"
            />
            {/* Front Strike Leaf */}
            <path
              d="M-46,-20 L58,-68 C108,-82 146,-46 146,-4 C146,38 108,74 58,60 L-46,16 Z"
              fill={`url(#${g1})`}
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Target Bullseye */}
            <circle cx="64" cy="-4" r="32" fill="none" stroke="#FFFFFF" strokeWidth="4" />
            <circle cx="64" cy="-4" r="14" fill={t.gold} stroke={t.esp} strokeWidth="3" />
            {/* Stitch accent */}
            <path d="M-32,-8 L14,-8 M-32,6 L14,6" stroke={t.pale} strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'headgear-volt':
      case 'headgear-navy': {
        const isVolt = item.shape === 'headgear-volt';
        const bodyA = isVolt ? '#2D302B' : '#1E346E';
        const bodyB = isVolt ? '#181A17' : '#0E1B42';
        const accent = isVolt ? '#C8F04A' : '#F4C430';
        return (
          <g transform="translate(230 180) rotate(-6)">
            <defs>
              <radialGradient id={`hd-${rawId}`} cx="40%" cy="32%" r="68%">
                <stop offset="0%" stopColor={bodyA} />
                <stop offset="100%" stopColor={bodyB} />
              </radialGradient>
            </defs>
            {/* Outer Helmet Shell */}
            <path
              d="M-84,-64 C-56,-126 56,-126 92,-68 C118,-26 112,34 86,86 L46,98 C56,64 62,32 54,4 C42,-16 -24,-22 -48,-6 C-62,6 -52,44 -36,88 L-72,96 C-108,54 -106,-18 -84,-64 Z"
              fill={`url(#hd-${rawId})`}
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Crown Airflow Ribs */}
            <ellipse cx="-14" cy="-78" rx="18" ry="6" fill={accent} opacity="0.92" />
            <ellipse cx="26" cy="-72" rx="18" ry="6" fill={accent} opacity="0.92" />
            <ellipse cx="-32" cy="-54" rx="12" ry="5" fill="#FFFFFF" opacity="0.7" />
            {/* Ear Protection Ring */}
            <circle cx="-54" cy="24" r="24" fill={bodyB} stroke={accent} strokeWidth="4" />
            <circle cx="-54" cy="24" r="10" fill={accent} opacity="0.85" />
            {/* Chin Strap */}
            <path d="M-38,88 C-10,122 38,118 68,86" fill="none" stroke="#F8FAFC" strokeWidth="14" strokeLinecap="round" />
            <rect x="2" y="96" width="38" height="16" rx="5" fill={accent} stroke={bodyB} strokeWidth="2" />
            {/* Proximity Sensor Emblem */}
            <path d="M62,-26 L88,-20 L84,8 L58,2 Z" fill={accent} />
          </g>
        );
      }

      case 'shin-guard':
        return (
          <g transform="translate(230 176) rotate(-14)">
            {/* Back Guard (Instep pair) */}
            <g transform="translate(36, -12) scale(0.92)">
              <path
                d="M-26,-106 C-6,-116 24,-108 32,-88 L42,46 C58,64 82,80 90,98 C70,114 34,112 14,94 L-12,72 L-30,-84 Z"
                fill={t.bgDeep}
                stroke="#FFFFFF"
                strokeWidth="4"
              />
            </g>
            {/* Front Guard */}
            <path
              d="M-46,-110 C-24,-122 10,-112 20,-90 L32,48 C50,68 78,86 86,104 C64,122 26,120 4,102 L-22,76 L-48,-86 Z"
              fill={`url(#${g1})`}
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* TPU Tibia Spine Ridge */}
            <path d="M-12,-94 L4,52 L38,88" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
            {/* Twin Velcro Straps */}
            <rect x="-48" y="-60" width="76" height="16" rx="6" fill={t.esp} stroke={t.gold} strokeWidth="2" />
            <rect x="-36" y="-4" width="74" height="16" rx="6" fill={t.esp} stroke={t.gold} strokeWidth="2" />
            <rect x="-26" y="48" width="66" height="15" rx="6" fill={t.esp} stroke="#FFFFFF" strokeWidth="2" />
          </g>
        );

      case 'e-foot-sock':
        return (
          <g transform="translate(230 182) rotate(-10)">
            {/* Ankle Cuff */}
            <path d="M-64,-98 L16,-106 L28,-22 L-54,-12 Z" fill={t.esp} stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
            {/* Main Foot Sock Body */}
            <path
              d="M-54,-14 L26,-24 C40,10 66,34 114,52 C132,60 134,88 106,96 L-64,96 C-88,94 -94,68 -74,48 L-54,-14 Z"
              fill={`url(#${g1})`}
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Exposed Heel & Toe Grip Cutouts */}
            <path d="M-74,64 C-80,84 -68,96 -46,96 L-36,74 Z" fill="#1E1E1E" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M96,62 L120,68 C126,82 114,94 96,94 Z" fill="#1E1E1E" stroke="#FFFFFF" strokeWidth="3" />
            {/* RFID Instep Sensor Pads */}
            <polygon points="-24,-4 26,-8 46,24 -4,28" fill="#FFFFFF" stroke={t.esp} strokeWidth="2.5" />
            <polygon points="10,28 58,34 86,58 34,62" fill={t.gold} stroke={t.esp} strokeWidth="2.5" />
            <circle cx="14" cy="10" r="6" fill={t.burnt} />
            <circle cx="48" cy="45" r="6" fill={t.esp} />
            {/* Arch Lock Band */}
            <path d="M-12,32 L18,96" stroke={t.esp} strokeWidth="14" strokeLinecap="round" />
          </g>
        );

      case 'sparring-glove':
        return (
          <g transform="translate(230 176) rotate(-12)">
            {/* Back Glove */}
            <g transform="translate(46, -16) scale(0.9)">
              <rect x="-44" y="42" width="84" height="44" rx="10" fill={t.esp} stroke="#FFFFFF" strokeWidth="4" />
              <path d="M-50,42 L-62,-28 C-60,-78 44,-82 48,-24 L42,42 Z" fill={t.bgDeep} stroke="#FFFFFF" strokeWidth="4" />
            </g>
            {/* Front Glove */}
            <rect x="-74" y="46" width="90" height="48" rx="12" fill={t.esp} stroke="#FFFFFF" strokeWidth="4.5" />
            <path
              d="M-76,46 L-84,-24 C-82,-86 24,-90 30,-22 L20,46 Z"
              fill={`url(#${g1})`}
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Finger Loops */}
            <path d="M-66,-68 C-60,-88 -42,-88 -38,-68 M-36,-72 C-30,-94 -12,-94 -8,-72 M-6,-68 C0,-88 18,-88 22,-68" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            {/* Padded Knuckle Cushion */}
            <rect x="-74" y="-36" width="94" height="36" rx="16" fill="#FFFFFF" opacity="0.92" stroke={t.esp} strokeWidth="3" />
            {/* Wrist Velcro Tag */}
            <rect x="-56" y="60" width="56" height="18" rx="6" fill={t.gold} />
          </g>
        );

      case 'forearm-guard':
        return (
          <g transform="translate(230 176) rotate(-18)">
            {/* Twin Companion Blocker */}
            <path
              d="M-10,-102 C18,-108 42,-92 46,-62 L58,76 C56,98 22,106 -4,94 L-18,-74 Z"
              fill={t.bgDeep}
              stroke="#FFFFFF"
              strokeWidth="4"
              transform="translate(46, 10)"
            />
            {/* Primary Forearm Guard */}
            <path
              d="M-64,-104 C-32,-116 4,-96 8,-62 L20,82 C16,108 -22,116 -52,100 L-68,-72 Z"
              fill={`url(#${g1})`}
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Ulna Spine */}
            <rect x="-44" y="-84" width="26" height="162" rx="12" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="2.5" />
            {/* Straps */}
            <rect x="-74" y="-54" width="92" height="18" rx="7" fill={t.esp} stroke={t.gold} strokeWidth="2" />
            <rect x="-66" y="34" width="92" height="18" rx="7" fill={t.esp} stroke={t.gold} strokeWidth="2" />
          </g>
        );

      case 'poomsae-belt':
        return (
          <g transform="translate(230 176) rotate(-8)">
            {/* Coiled Satin Belt Rings */}
            <ellipse cx="0" cy="6" rx="116" ry="52" fill={t.esp} stroke="#FFFFFF" strokeWidth="4.5" />
            <ellipse cx="0" cy="-12" rx="108" ry="46" fill={`url(#${g2})`} stroke="#FFFFFF" strokeWidth="4" />
            <ellipse cx="0" cy="-26" rx="92" ry="36" fill={t.bgDeep} stroke={t.gold} strokeWidth="3" />
            <ellipse cx="0" cy="-28" rx="60" ry="20" fill={t.pale} opacity="0.22" />
            {/* Center Kukkiwon Knot & Trailing Tails */}
            <path d="M-24,20 L-96,112 L-54,126 L6,36 Z" fill={t.esp} stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M24,20 L98,112 L56,126 L-6,36 Z" fill={t.esp} stroke="#FFFFFF" strokeWidth="3.5" />
            <rect x="-26" y="-4" width="52" height="44" rx="12" fill={t.burnt} stroke="#FFFFFF" strokeWidth="4" />
            {/* 4th Dan Gold Embroidery Bars */}
            <rect x="46" y="88" width="26" height="6" transform="rotate(-38 59 91)" fill="#F4C430" />
            <rect x="54" y="98" width="26" height="6" transform="rotate(-38 67 101)" fill="#F4C430" />
            <rect x="62" y="108" width="26" height="6" transform="rotate(-38 75 111)" fill="#F4C430" />
            <rect x="70" y="118" width="26" height="6" transform="rotate(-38 83 121)" fill="#F4C430" />
          </g>
        );

      case 'break-board':
        return (
          <g transform="translate(230 176) rotate(-10)">
            {/* EVA Grip Perimeter */}
            <rect x="-126" y="-92" width="252" height="184" rx="22" fill={t.esp} stroke="#FFFFFF" strokeWidth="4.5" />
            {/* Top Slab */}
            <rect x="-112" y="-78" width="224" height="72" rx="10" fill={`url(#${g1})`} stroke="#FFFFFF" strokeWidth="3" />
            {/* Bottom Slab */}
            <rect x="-112" y="6" width="224" height="72" rx="10" fill={`url(#${g2})`} stroke="#FFFFFF" strokeWidth="3" />
            {/* Interlocking Tongue-and-Groove Fracture Seam */}
            <path
              d="M-112,0 L-56,0 L-44,-12 L-14,-12 L-4,0 L4,0 L14,12 L44,12 L56,0 L112,0"
              fill="none"
              stroke={t.gold}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Strike Impact Bullseye */}
            <circle cx="0" cy="0" r="36" fill="none" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.85" />
            <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="Space Grotesk, sans-serif">
              GYEOKPA PRO
            </text>
          </g>
        );

      default:
        return null;
    }
  };

  return (
    <svg
      viewBox="0 0 460 360"
      className={className}
      role="img"
      aria-label={`${item.modelName} ${item.name}`}
    >
      <defs>
        <linearGradient id={g1} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={t.pale} />
          <stop offset="48%" stopColor={t.bgA} />
          <stop offset="100%" stopColor={t.bgDeep} />
        </linearGradient>
        <linearGradient id={g2} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={t.tip} />
          <stop offset="100%" stopColor={t.esp} />
        </linearGradient>
        <radialGradient id={g3} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={t.glow} stopOpacity="0.45" />
          <stop offset="100%" stopColor={t.glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="230" cy="176" r="142" fill={`url(#${g3})`} />
      {renderShape()}
    </svg>
  );
}
