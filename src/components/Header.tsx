import { useState } from 'react';
import { LanguageCode, LocalizedStrings, STITCH_IMAGES } from '../data/ptfData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  copy: LocalizedStrings;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  activeSection: string;
}

const NAV_ITEMS: { id: string; key: keyof LocalizedStrings['nav'] }[] = [
  { id: 'workbench', key: 'platform' },
  { id: 'athletes', key: 'athletes' },
  { id: 'news', key: 'news' },
  { id: 'modules', key: 'modules' },
  { id: 'governance', key: 'governance' },
  { id: 'architecture', key: 'architecture' },
  { id: 'roadmap', key: 'roadmap' },
];

export function Header({ copy, lang, onChangeLang, activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-16 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 shrink-0">
          <SafeImage
            src={STITCH_IMAGES.crest}
            alt="Pakistan Taekwondo Federation crest"
            isCrest
            className="w-10 h-10 rounded-full object-contain bg-light-surface-container-lowest border border-light-outline-variant p-0.5 shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface leading-none whitespace-nowrap">
              {copy.brandTitle}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
              {copy.brandSubtitle}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isActive
                    ? 'text-light-primary underline underline-offset-4'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {copy.nav[item.key]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="hidden sm:inline-flex items-center gap-1 rounded bg-light-surface-container border border-light-outline-variant p-0.5"
          >
            <span
              className="material-symbols-outlined text-[16px] text-light-secondary ps-2 pe-0.5"
              aria-hidden="true"
            >
              translate
            </span>
            {(
              [
                { code: 'en', label: 'EN' },
                { code: 'ur', label: 'اردو' },
                { code: 'ar', label: 'العربية' },
              ] as { code: LanguageCode; label: string }[]
            ).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                aria-pressed={lang === opt.code}
                className={`px-2 py-0.5 rounded-sm font-mono text-mono-sm whitespace-nowrap transition-colors duration-state-change ${
                  lang === opt.code
                    ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-semibold'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <a
            href="#modules"
            className="inline-flex items-center justify-center gap-2 rounded bg-light-primary text-light-on-primary px-4 py-2 transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">{copy.inspectModules}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-4 flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-1.5 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface"
              >
                {copy.nav[item.key]}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-light-outline-variant sm:hidden">
            <span className="material-symbols-outlined text-[16px] text-light-secondary" aria-hidden="true">
              translate
            </span>
            {(['en', 'ur', 'ar'] as LanguageCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  onChangeLang(code);
                  setMobileMenuOpen(false);
                }}
                className={`px-2.5 py-1 rounded-sm font-mono text-mono-sm border ${
                  lang === code
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
                }`}
              >
                {code === 'en' ? 'EN' : code === 'ur' ? 'اردو' : 'العربية'}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
