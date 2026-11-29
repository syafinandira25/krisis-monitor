import { Download } from 'lucide-react';
import type { PlatformFilter } from '../data/crisisData';

interface HeaderProps {
  platformFilter: PlatformFilter;
  onPlatformChange: (value: PlatformFilter) => void;
  onExportCsv: () => void;
}

const PLATFORM_OPTIONS: { value: PlatformFilter; label: string }[] = [
  { value: 'Semua', label: 'Semua' },
  { value: 'X', label: 'X' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'TikTok', label: 'TikTok' },
  { value: 'Facebook', label: 'Facebook' },
];

export function Header({
  platformFilter,
  onPlatformChange,
  onExportCsv,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <a
          href="#ringkasan"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#1D4ED8" />
            <path
              d="M16 6.5L8.5 9.8V15.4C8.5 20.1 11.7 24.4 16 25.5C20.3 24.4 23.5 20.1 23.5 15.4V9.8L16 6.5Z"
              stroke="#FFFFFF"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M11.5 16.2H13.8L15.1 13.4L17.1 18.6L18.4 16.2H20.5"
              stroke="#93C5FD"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Krisis Monitor
          </span>
        </a>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="hidden sm:inline-flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg"
            role="group"
            aria-label="Filter platform media sosial"
          >
            {PLATFORM_OPTIONS.map((option) => {
              const active = platformFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onPlatformChange(option.value)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    active
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onExportCsv}
            aria-label="Unduh laporan CSV"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">Unduh</span>
          </button>
        </div>
      </div>
    </header>
  );
}
