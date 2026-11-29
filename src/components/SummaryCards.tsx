import type { CrisisLevel, DashboardSummary } from '../data/crisisData';

interface SummaryCardsProps {
  summary: DashboardSummary;
}

function getCrisisCardClasses(level: CrisisLevel) {
  switch (level) {
    case 'Tinggi':
      return {
        container: 'bg-red-50/70 border-red-300',
        label: 'text-red-700',
        value: 'text-red-700',
        subtext: 'text-red-600',
      };
    case 'Sedang':
      return {
        container: 'bg-amber-50/70 border-amber-300',
        label: 'text-amber-700',
        value: 'text-amber-700',
        subtext: 'text-amber-600',
      };
    case 'Rendah':
      return {
        container: 'bg-emerald-50/70 border-emerald-300',
        label: 'text-emerald-700',
        value: 'text-emerald-700',
        subtext: 'text-emerald-600',
      };
  }
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const crisisStyle = getCrisisCardClasses(summary.crisisLevel);
  const formattedNeg = `${summary.negativePct.toFixed(1).replace('.', ',')}%`;
  const formattedDelta = `${summary.deltaPercentage >= 0 ? '+' : ''}${summary.deltaPercentage
    .toFixed(1)
    .replace('.', ',')}%`;

  return (
    <section
      id="ringkasan"
      aria-label="Ringkasan metrik krisis"
      className="grid grid-cols-3 gap-2.5 sm:gap-4"
    >
      {/* Kartu 1: Jumlah Mention (Biru) */}
      <article className="bg-blue-50/55 border border-blue-200 rounded-xl px-3 py-3 sm:px-4 sm:py-3.5 text-center sm:text-left">
        <h2 className="text-[11px] sm:text-xs font-medium text-blue-700 truncate">
          Jumlah Mention
        </h2>
        <p className="mt-1 text-lg sm:text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
          {summary.totalMentions.toLocaleString('id-ID')}
        </p>
        <p className="mt-0.5 text-[11px] text-blue-700 font-medium tabular-nums truncate">
          {formattedDelta} pekan ini
        </p>
      </article>

      {/* Kartu 2: Sentimen Negatif (Biru) */}
      <article className="bg-blue-50/55 border border-blue-200 rounded-xl px-3 py-3 sm:px-4 sm:py-3.5 text-center sm:text-left">
        <h2 className="text-[11px] sm:text-xs font-medium text-blue-700 truncate">
          Sentimen Negatif
        </h2>
        <p className="mt-1 text-lg sm:text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
          {formattedNeg}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-600 tabular-nums truncate">
          Positif {summary.positivePct.toFixed(0)}% · Netral {summary.neutralPct.toFixed(0)}%
        </p>
      </article>

      {/* Kartu 3: Level Krisis (Merah jika Tinggi) */}
      <article
        className={`border rounded-xl px-3 py-3 sm:px-4 sm:py-3.5 text-center sm:text-left transition-colors ${crisisStyle.container}`}
      >
        <h2 className={`text-[11px] sm:text-xs font-medium truncate ${crisisStyle.label}`}>
          Level Krisis
        </h2>
        <p className={`mt-1 text-lg sm:text-2xl font-bold tracking-tight ${crisisStyle.value}`}>
          {summary.crisisLevel}
        </p>
        <p className={`mt-0.5 text-[11px] font-medium truncate ${crisisStyle.subtext}`}>
          {summary.crisisLevel === 'Tinggi'
            ? 'Perlu eskalasi segera'
            : summary.crisisLevel === 'Sedang'
            ? 'Pantau intensif'
            : 'Situasi terkendali'}
        </p>
      </article>
    </section>
  );
}
