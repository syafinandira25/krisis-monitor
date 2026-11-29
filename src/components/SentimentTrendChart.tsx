import { useState } from 'react';
import type { DailyPlatformMetric, PlatformFilter } from '../data/crisisData';

interface SentimentTrendChartProps {
  trend: DailyPlatformMetric[];
  platformFilter: PlatformFilter;
}

type SeriesKey = 'negatif' | 'netral' | 'positif';

const SERIES_META: {
  key: SeriesKey;
  label: string;
  stroke: string;
  dotBg: string;
}[] = [
  { key: 'negatif', label: 'Negatif', stroke: '#DC2626', dotBg: 'bg-red-600' },
  { key: 'netral', label: 'Netral', stroke: '#2563EB', dotBg: 'bg-blue-600' },
  { key: 'positif', label: 'Positif', stroke: '#16A34A', dotBg: 'bg-emerald-600' },
];

export function SentimentTrendChart({ trend, platformFilter }: SentimentTrendChartProps) {
  const [activeIndex, setActiveIndex] = useState<number>(trend.length - 1);
  const [visibleSeries, setVisibleSeries] = useState<Record<SeriesKey, boolean>>({
    negatif: true,
    netral: true,
    positif: true,
  });

  const toggleSeries = (key: SeriesKey) => {
    setVisibleSeries((prev) => {
      const enabledCount = Object.values(prev).filter(Boolean).length;
      if (prev[key] && enabledCount === 1) return prev;
      return { ...prev, [key]: !prev[key] };
    });
  };

  // Compact SVG dimensions to match sketch proportion
  const width = 800;
  const height = 155;
  const padding = { top: 12, right: 20, bottom: 26, left: 38 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const maxY = 70;
  const yTicks = [0, 30, 60];

  const getX = (index: number) => {
    if (trend.length <= 1) return padding.left;
    return padding.left + (index / (trend.length - 1)) * plotWidth;
  };

  const getY = (value: number) => {
    const clamped = Math.max(0, Math.min(maxY, value));
    return padding.top + plotHeight - (clamped / maxY) * plotHeight;
  };

  const buildPath = (key: SeriesKey) =>
    trend
      .map((point, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx).toFixed(1)} ${getY(point[key]).toFixed(1)}`)
      .join(' ');

  const safeActiveIndex = Math.min(activeIndex, trend.length - 1);
  const activeDay = trend[safeActiveIndex];

  return (
    <section
      id="tren-sentimen"
      aria-label="Grafik tren sentimen 7 hari terakhir"
      className="bg-white border border-slate-200 rounded-xl px-4 py-3.5 sm:px-5 sm:py-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
        <div className="flex flex-wrap items-baseline gap-2">
          <h2 className="text-sm sm:text-base font-semibold text-slate-900">Tren Sentimen</h2>
          <span className="text-xs text-slate-500">
            7 hari terakhir · {platformFilter === 'Semua' ? 'Semua Platform' : platformFilter}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {activeDay && (
            <div className="hidden md:flex items-center gap-2.5 text-xs tabular-nums text-slate-600 pr-2 border-r border-slate-200">
              <span className="font-semibold text-slate-800">{activeDay.dateLabel}:</span>
              <span className="text-red-700">Neg {activeDay.negatif.toFixed(0)}%</span>
              <span className="text-blue-700">Net {activeDay.netral.toFixed(0)}%</span>
              <span className="text-emerald-700">Pos {activeDay.positif.toFixed(0)}%</span>
            </div>
          )}

          <div className="flex items-center gap-1.5" role="group" aria-label="Pilih garis sentimen">
            {SERIES_META.map((series) => {
              const isVisible = visibleSeries[series.key];
              return (
                <button
                  key={series.key}
                  type="button"
                  onClick={() => toggleSeries(series.key)}
                  aria-pressed={isVisible}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    isVisible
                      ? 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <span
                    className={`w-2 h-0.5 rounded-full ${isVisible ? series.dotBg : 'bg-slate-300'}`}
                    aria-hidden="true"
                  />
                  <span>{series.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile readout */}
      {activeDay && (
        <div className="mt-2 md:hidden flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-md">
          <span className="font-semibold text-slate-800">{activeDay.fullDate}</span>
          <div className="flex items-center gap-2.5">
            <span className="text-red-700">Neg {activeDay.negatif.toFixed(0)}%</span>
            <span className="text-blue-700">Net {activeDay.netral.toFixed(0)}%</span>
            <span className="text-emerald-700">Pos {activeDay.positif.toFixed(0)}%</span>
          </div>
        </div>
      )}

      <div className="mt-2 w-full overflow-x-auto">
        <div className="min-w-[460px]">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto select-none"
            role="img"
            aria-label="Grafik garis tren sentimen 7 hari terakhir"
          >
            {yTicks.map((tick) => {
              const yPos = getY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padding.left}
                    y1={yPos}
                    x2={width - padding.right}
                    y2={yPos}
                    stroke="#E2E8F0"
                    strokeDasharray={tick === 0 ? undefined : '4 4'}
                    strokeWidth="1"
                  />
                  <text
                    x={padding.left - 8}
                    y={yPos + 4}
                    textAnchor="end"
                    className="fill-slate-400 text-[10px] font-mono tabular-nums"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            {activeDay && (
              <line
                x1={getX(safeActiveIndex)}
                y1={padding.top}
                x2={getX(safeActiveIndex)}
                y2={height - padding.bottom}
                stroke="#93C5FD"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />
            )}

            {SERIES_META.map((series) => {
              if (!visibleSeries[series.key]) return null;
              return (
                <path
                  key={series.key}
                  d={buildPath(series.key)}
                  fill="none"
                  stroke={series.stroke}
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}

            {trend.map((day, idx) => {
              const x = getX(idx);
              const isActive = idx === safeActiveIndex;
              return (
                <g key={day.dateLabel}>
                  {SERIES_META.map((series) => {
                    if (!visibleSeries[series.key]) return null;
                    const y = getY(day[series.key]);
                    return (
                      <circle
                        key={`${day.dateLabel}-${series.key}`}
                        cx={x}
                        cy={y}
                        r={isActive ? 4.5 : 3}
                        fill={isActive ? series.stroke : '#FFFFFF'}
                        stroke={series.stroke}
                        strokeWidth={isActive ? 2 : 1.75}
                      />
                    );
                  })}

                  <text
                    x={x}
                    y={height - 7}
                    textAnchor="middle"
                    className={`text-[10px] tabular-nums ${
                      isActive ? 'fill-blue-700 font-semibold' : 'fill-slate-500 font-medium'
                    }`}
                  >
                    {day.dateLabel}
                  </text>

                  <rect
                    x={x - plotWidth / (trend.length * 2)}
                    y={padding.top}
                    width={plotWidth / trend.length}
                    height={plotHeight + padding.bottom - 2}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Lihat sentimen tanggal ${day.fullDate}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
