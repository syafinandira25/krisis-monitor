import { useMemo, useState } from 'react';
import { CrisisBanner } from './components/CrisisBanner';
import {
  CrisisWorkflowPanel,
  type PublishedStatement,
  type TimelineStageId,
  type TimelineState,
} from './components/CrisisWorkflowPanel';
import { Header } from './components/Header';
import { RecentMentions } from './components/RecentMentions';
import { SentimentTrendChart } from './components/SentimentTrendChart';
import { StatementModal } from './components/StatementModal';
import { SummaryCards } from './components/SummaryCards';
import {
  getDashboardSummary,
  HIGH_CRISIS_ISSUE_SUMMARY,
  INITIAL_MENTIONS,
  type PlatformFilter,
  type SentimentFilter,
} from './data/crisisData';

const PLATFORM_OPTIONS: { value: PlatformFilter; label: string }[] = [
  { value: 'Semua', label: 'Semua' },
  { value: 'X', label: 'X' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'TikTok', label: 'TikTok' },
  { value: 'Facebook', label: 'Facebook' },
];

const INITIAL_TIMELINE: TimelineState = {
  terdeteksi: true,
  tim_krisis_aktif: false,
  pernyataan_dirilis: false,
  mereda: false,
  evaluasi: false,
};

export default function App() {
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('Semua');
  const [sentimentFilter, setSentimentFilter] = useState<SentimentFilter>('semua');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const [timeline, setTimeline] = useState<TimelineState>(INITIAL_TIMELINE);
  const [statementModalOpen, setStatementModalOpen] = useState(false);
  const [publishedStatement, setPublishedStatement] = useState<PublishedStatement | null>(null);

  const summary = useMemo(
    () => getDashboardSummary(platformFilter),
    [platformFilter]
  );

  const platformScopedMentions = useMemo(() => {
    if (platformFilter === 'Semua') return INITIAL_MENTIONS;
    return INITIAL_MENTIONS.filter((m) => m.platform === platformFilter);
  }, [platformFilter]);

  const filteredMentions = useMemo(() => {
    if (sentimentFilter === 'semua') return platformScopedMentions;
    return platformScopedMentions.filter((item) => item.sentiment === sentimentFilter);
  }, [platformScopedMentions, sentimentFilter]);

  const showNotice = (message: string) => {
    setStatusNotice(message);
    window.setTimeout(() => {
      setStatusNotice(null);
    }, 3500);
  };

  const handleActivateTeam = () => {
    setTimeline((prev) => {
      const nextActive = !prev.tim_krisis_aktif;
      showNotice(
        nextActive
          ? 'Tim Krisis diaktifkan dan eskalasi ke atasan telah dikirim.'
          : 'Status aktivasi Tim Krisis dibatalkan.'
      );
      return {
        ...prev,
        tim_krisis_aktif: nextActive,
      };
    });
  };

  const handlePublishStatement = (statement: PublishedStatement) => {
    setPublishedStatement(statement);
    setStatementModalOpen(false);
    setTimeline((prev) => ({
      ...prev,
      pernyataan_dirilis: true,
    }));
    showNotice('Pernyataan resmi (Fakta, Empati, Tindakan) berhasil dipublikasikan.');
  };

  const handleToggleTimelineStage = (stage: TimelineStageId) => {
    if (stage === 'terdeteksi') return;
    if (stage === 'pernyataan_dirilis' && !timeline.pernyataan_dirilis) {
      setStatementModalOpen(true);
      return;
    }
    setTimeline((prev) => ({
      ...prev,
      [stage]: !prev[stage],
    }));
  };

  const handleResetWorkflow = () => {
    setTimeline(INITIAL_TIMELINE);
    setPublishedStatement(null);
    showNotice('Alur penanganan krisis diatur ulang ke tahap deteksi awal.');
  };

  const handleExportCsv = () => {
    const headers = ['Nama Akun', 'Handle', 'Platform', 'Sentimen', 'Waktu', 'Komentar'];
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;

    const rows = filteredMentions.map((item) => [
      escapeCell(item.accountName),
      escapeCell(item.handle),
      escapeCell(item.platform),
      escapeCell(item.sentiment),
      escapeCell(item.timestamp),
      escapeCell(item.comment),
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `krisis-monitor-${platformFilter.toLowerCase()}-2026-11-22.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showNotice(`Laporan CSV (${filteredMentions.length} mention) berhasil diunduh.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        platformFilter={platformFilter}
        onPlatformChange={setPlatformFilter}
        onExportCsv={handleExportCsv}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 space-y-4">
        {/* Mobile platform filter */}
        <div
          className="sm:hidden flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg overflow-x-auto"
          role="group"
          aria-label="Filter platform media sosial"
        >
          {PLATFORM_OPTIONS.map((option) => {
            const active = platformFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setPlatformFilter(option.value)}
                aria-pressed={active}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-blue-600 text-white' : 'text-slate-600'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {statusNotice && (
          <div
            role="status"
            aria-live="polite"
            className="px-4 py-2.5 bg-blue-50 border border-blue-200 rounded-lg text-xs sm:text-sm font-medium text-blue-800"
          >
            {statusNotice}
          </div>
        )}

        {/* 2. Three Compact Summary Cards in 1 Row */}
        <SummaryCards summary={summary} />

        {/* 3. Compact 7-Day Sentiment Trend Chart */}
        <SentimentTrendChart trend={summary.trend} platformFilter={platformFilter} />

        {/* 4 & 5. Mention Terbaru (left, 5 rows) beside Banner + Action Buttons + Timeline Penanganan (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7">
            <RecentMentions
              mentions={filteredMentions}
              sentimentFilter={sentimentFilter}
              onSentimentFilterChange={setSentimentFilter}
              onResetFilters={() => setSentimentFilter('semua')}
            />
          </div>

          <div className="lg:col-span-5 space-y-3">
            <CrisisBanner
              visible={summary.crisisLevel === 'Tinggi'}
              negativePct={summary.negativePct}
              issueSummary={HIGH_CRISIS_ISSUE_SUMMARY}
            />

            <CrisisWorkflowPanel
              timeline={timeline}
              publishedStatement={publishedStatement}
              onActivateTeam={handleActivateTeam}
              onOpenStatementModal={() => setStatementModalOpen(true)}
              onToggleStage={handleToggleTimelineStage}
              onResetWorkflow={handleResetWorkflow}
            />
          </div>
        </div>
      </main>

      {statementModalOpen && (
        <StatementModal
          open={statementModalOpen}
          initialValue={publishedStatement}
          onClose={() => setStatementModalOpen(false)}
          onPublish={handlePublishStatement}
        />
      )}
    </div>
  );
}
