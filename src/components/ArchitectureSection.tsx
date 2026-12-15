const ARCH_CARDS = [
  {
    kicker: 'FRONTEND & PWA',
    accent: 'primary',
    title: 'React + TypeScript + Tailwind',
    desc: 'Responsive web and offline-ready PWA with EN, UR, and RTL Arabic support.',
  },
  {
    kicker: '3D & ARENA ENGINE',
    accent: 'primary',
    title: 'Three.js + React Three Fiber',
    desc: 'Interactive 360° dojang, animated techniques, and competition arenas.',
  },
  {
    kicker: 'AI & POSE VISION',
    accent: 'secondary',
    title: 'Gemini API + MediaPipe Pose',
    desc: 'Curated knowledge citations and biomechanical movement feedback.',
  },
  {
    kicker: 'DATA & AUTH',
    accent: 'secondary',
    title: 'Supabase + PostgreSQL',
    desc: 'Role-based permissions, audit logs, brackets, and rule versions.',
  },
  {
    kicker: 'MEDIA DELIVERY',
    accent: 'muted',
    title: 'Object Storage + CDN',
    desc: 'Licensed video references, match clips, and international edge delivery.',
  },
  {
    kicker: 'EDGE & MOBILE',
    accent: 'muted',
    title: 'Vercel + Cloudflare + Native',
    desc: 'PWA first, followed by Android and iOS wrappers or native clients.',
  },
] as const;

export function ArchitectureSection() {
  return (
    <section id="architecture" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-mono-sm text-light-secondary uppercase">
          Recommended Technical Stack
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
          Modern web, 3D WebGL, and curated AI architecture
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ARCH_CARDS.map((card) => (
          <div
            key={card.kicker}
            className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-1.5"
          >
            <span
              className={`font-mono text-mono-sm ${
                card.accent === 'primary'
                  ? 'text-light-primary'
                  : card.accent === 'secondary'
                  ? 'text-light-secondary'
                  : 'text-light-on-surface-variant'
              }`}
            >
              {card.kicker}
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">{card.title}</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
