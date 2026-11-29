import { ShieldAlert } from 'lucide-react';

interface CrisisBannerProps {
  visible: boolean;
  negativePct: number;
  issueSummary: string;
}

export function CrisisBanner({ visible, negativePct, issueSummary }: CrisisBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="bg-red-600 text-white rounded-xl px-4 py-3 border border-red-700"
    >
      <div className="flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-red-100 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-bold leading-snug">
              Peringatan: Krisis Tinggi Terdeteksi
            </span>
            <span className="text-[11px] font-mono tabular-nums text-red-100 whitespace-nowrap">
              {negativePct.toFixed(1).replace('.', ',')}% Negatif
            </span>
          </div>
          <p className="text-xs text-red-50 leading-relaxed">{issueSummary}</p>
        </div>
      </div>
    </div>
  );
}
