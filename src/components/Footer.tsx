import { LocalizedStrings, STITCH_IMAGES } from '../data/ptfData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  copy: LocalizedStrings;
}

export function Footer({ copy }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <SafeImage
            src={STITCH_IMAGES.crest}
            alt="Pakistan Taekwondo Federation crest"
            isCrest
            className="w-9 h-9 rounded-full object-contain bg-light-surface-container-lowest border border-light-outline-variant p-0.5 shrink-0"
          />
          <div className="flex flex-col gap-1">
            <span className="font-headline text-title-md text-light-on-surface">{copy.brandTitle}</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">{copy.footerNote}</span>
          </div>
        </div>
        <span className="font-mono text-mono-sm text-light-on-surface-variant">
          EN · اردو · العربية · PWA READY
        </span>
      </div>
    </footer>
  );
}
