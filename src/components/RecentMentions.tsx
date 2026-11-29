import { AlertTriangle, CheckCircle2, MinusCircle, RotateCcw } from 'lucide-react';
import type { MentionItem, Sentiment, SentimentFilter } from '../data/crisisData';

interface RecentMentionsProps {
  mentions: MentionItem[];
  sentimentFilter: SentimentFilter;
  onSentimentFilterChange: (value: SentimentFilter) => void;
  onResetFilters: () => void;
}

const SENTIMENT_TABS: { value: SentimentFilter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'negatif', label: 'Negatif' },
  { value: 'netral', label: 'Netral' },
  { value: 'positif', label: 'Positif' },
];

function SentimentLabel({ sentiment }: { sentiment: Sentiment }) {
  if (sentiment === 'positif') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
        <span>Positif</span>
      </span>
    );
  }
  if (sentiment === 'negatif') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0">
        <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0" aria-hidden="true" />
        <span>Negatif</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 whitespace-nowrap shrink-0">
      <MinusCircle className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
      <span>Netral</span>
    </span>
  );
}

export function RecentMentions({
  mentions,
  sentimentFilter,
  onSentimentFilterChange,
  onResetFilters,
}: RecentMentionsProps) {
  const latestFive = mentions.slice(0, 5);

  return (
    <section
      id="mention-terbaru"
      aria-label="Daftar mention terbaru"
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-baseline gap-2">
            <h2 className="text-sm sm:text-base font-semibold text-slate-900">Mention Terbaru</h2>
            <span className="text-xs text-slate-400 tabular-nums">5 terbaru</span>
          </div>

          <div
            className="inline-flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg"
            role="group"
            aria-label="Filter sentimen mention"
          >
            {SENTIMENT_TABS.map((tab) => {
              const active = sentimentFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => onSentimentFilterChange(tab.value)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    active
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {latestFive.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-slate-800">
              Tidak ada mention untuk filter ini.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tampilkan Semua</span>
            </button>
          </div>
        ) : (
          <ul className="mt-3 space-y-2">
            {latestFive.map((item) => (
              <li
                key={item.id}
                className="px-3.5 py-2.5 bg-slate-50/70 border border-slate-200/80 rounded-lg hover:border-blue-200 transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 min-w-0 text-xs">
                    <span className="font-semibold text-slate-900 truncate">
                      {item.accountName}
                    </span>
                    <span className="text-slate-400 truncate hidden sm:inline">
                      {item.handle}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500 whitespace-nowrap shrink-0">
                      {item.platform}
                    </span>
                  </div>
                  <SentimentLabel sentiment={item.sentiment} />
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-1">
                  {item.comment}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
