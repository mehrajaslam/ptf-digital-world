import { useState } from 'react';
import { NEWS_ITEMS, NewsItem } from '../data/ptfData';
import { SafeImage } from './SafeImage';

type NewsFilter = 'all' | 'championships' | 'refereeing' | 'dan-exams';

export function NewsSection() {
  const [filter, setFilter] = useState<NewsFilter>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const visibleItems = NEWS_ITEMS.filter((item) => filter === 'all' || item.category === filter);

  return (
    <section id="news" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-light-secondary uppercase">
            PTF Dispatch &amp; Visual Archive
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Federation news &amp; media gallery
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Official updates, national championship highlights, referee seminars, and Kukkiwon Dan examination
            coverage.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 rounded bg-light-surface-container p-1 border border-light-outline-variant"
          role="group"
          aria-label="Filter federation news by category"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'championships', label: 'Championships' },
              { id: 'refereeing', label: 'Refereeing & ATU' },
              { id: 'dan-exams', label: 'National & Poomsae' },
            ] as { id: NewsFilter; label: string }[]
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              aria-pressed={filter === btn.id}
              className={`rounded-sm px-3 py-1.5 font-label text-label-md transition-colors duration-state-change whitespace-nowrap ${
                filter === btn.id
                  ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedArticle(item)}
            className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col cursor-pointer hover:border-light-primary transition-colors"
          >
            <SafeImage
              src={item.image}
              alt={item.imageAlt}
              fallbackLabel={item.categoryLabel}
              className="w-full h-44 object-cover border-b border-light-outline-variant"
            />
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-mono-sm uppercase ${
                      item.accent === 'primary' ? 'text-light-primary' : 'text-light-secondary'
                    }`}
                  >
                    {item.categoryLabel}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {item.date}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface text-balance">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {item.summary}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-secondary pt-1">
                Read full dispatch →
              </span>
            </div>
          </article>
        ))}
      </div>

      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="max-w-xl w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={selectedArticle.image}
              alt={selectedArticle.imageAlt}
              fallbackLabel={selectedArticle.categoryLabel}
              className="w-full h-56 object-cover border-b border-light-outline-variant"
            />
            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  {selectedArticle.categoryLabel} · {selectedArticle.date} · {selectedArticle.location}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close dispatch article"
                  className="w-8 h-8 rounded-sm border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <h3 id="news-modal-title" className="font-headline text-headline-sm text-light-on-surface">
                {selectedArticle.title}
              </h3>
              <div className="flex flex-col gap-3 font-body text-body-md text-light-on-surface-variant">
                {selectedArticle.fullBody.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
