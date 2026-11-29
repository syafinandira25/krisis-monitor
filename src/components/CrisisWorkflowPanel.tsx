import { Check, FileText, RotateCcw, Users } from 'lucide-react';

export type TimelineStageId =
  | 'terdeteksi'
  | 'tim_krisis_aktif'
  | 'pernyataan_dirilis'
  | 'mereda'
  | 'evaluasi';

export interface TimelineState {
  terdeteksi: boolean;
  tim_krisis_aktif: boolean;
  pernyataan_dirilis: boolean;
  mereda: boolean;
  evaluasi: boolean;
}

export interface PublishedStatement {
  fakta: string;
  empati: string;
  tindakan: string;
  publishedAt: string;
}

interface CrisisWorkflowPanelProps {
  timeline: TimelineState;
  publishedStatement: PublishedStatement | null;
  onActivateTeam: () => void;
  onOpenStatementModal: () => void;
  onToggleStage: (stage: TimelineStageId) => void;
  onResetWorkflow: () => void;
}

const TIMELINE_STAGES: {
  id: TimelineStageId;
  number: string;
  label: string;
  detail: string;
}[] = [
  { id: 'terdeteksi', number: '1', label: 'Terdeteksi', detail: 'Monitoring & klasifikasi level' },
  { id: 'tim_krisis_aktif', number: '2', label: 'Tim Krisis Aktif', detail: 'Eskalasi ke atasan' },
  { id: 'pernyataan_dirilis', number: '3', label: 'Pernyataan Dirilis', detail: 'Fakta, empati, tindakan' },
  { id: 'mereda', number: '4', label: 'Mereda', detail: 'Pantau respons publik' },
  { id: 'evaluasi', number: '5', label: 'Evaluasi', detail: 'Laporan & pelajaran SOP' },
];

export function CrisisWorkflowPanel({
  timeline,
  publishedStatement,
  onActivateTeam,
  onOpenStatementModal,
  onToggleStage,
  onResetWorkflow,
}: CrisisWorkflowPanelProps) {
  const teamActive = timeline.tim_krisis_aktif;
  const statementReleased = timeline.pernyataan_dirilis;
  const completedCount = Object.values(timeline).filter(Boolean).length;

  return (
    <section
      aria-label="Timeline penanganan dan aksi respons krisis"
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3.5">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
          <div className="flex items-baseline gap-2">
            <h2 className="text-sm sm:text-base font-semibold text-slate-900">
              Timeline Penanganan
            </h2>
            <span className="text-xs text-slate-400 tabular-nums">{completedCount}/5</span>
          </div>

          <button
            type="button"
            onClick={onResetWorkflow}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-blue-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        {/* Two Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onActivateTeam}
            aria-pressed={teamActive}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              teamActive
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                : 'bg-red-600 border-red-600 text-white hover:bg-red-700'
            }`}
          >
            {teamActive ? (
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{teamActive ? 'Tim Krisis Aktif' : 'Aktifkan Tim Krisis'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenStatementModal}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              statementReleased
                ? 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
                : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {statementReleased ? 'Perbarui Pernyataan' : 'Buat Pernyataan Resmi'}
            </span>
          </button>
        </div>

        {/* Compact Vertical Checklist */}
        <ol className="space-y-1.5">
          {TIMELINE_STAGES.map((stage) => {
            const isCompleted = timeline[stage.id];
            const isLocked = stage.id === 'terdeteksi';

            return (
              <li key={stage.id}>
                <button
                  type="button"
                  onClick={() => !isLocked && onToggleStage(stage.id)}
                  disabled={isLocked}
                  aria-pressed={isCompleted}
                  className={`w-full text-left px-3 py-2 rounded-lg border transition-colors flex items-center justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isCompleted
                      ? 'bg-blue-50/65 border-blue-200'
                      : 'bg-slate-50/60 border-slate-200/80 hover:border-blue-300 hover:bg-white'
                  } ${isLocked ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[11px] font-semibold tabular-nums ${
                        isCompleted
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-slate-300 text-slate-500'
                      }`}
                      aria-hidden="true"
                    >
                      {isCompleted ? <Check className="w-3 h-3 stroke-[2.5]" /> : stage.number}
                    </span>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-slate-900 block truncate">
                        {stage.label}
                      </span>
                      <span className="text-[11px] text-slate-500 block truncate">
                        {stage.detail}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-medium whitespace-nowrap shrink-0 ${
                      isCompleted ? 'text-blue-700' : 'text-slate-400'
                    }`}
                  >
                    {isCompleted ? 'Selesai' : 'Menunggu'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {publishedStatement && (
        <p className="text-[11px] text-slate-600 bg-blue-50/60 border border-blue-100 rounded-lg px-3 py-2 leading-relaxed">
          <span className="font-semibold text-slate-800">
            Rilis ({publishedStatement.publishedAt}):
          </span>{' '}
          {publishedStatement.fakta}
        </p>
      )}
    </section>
  );
}
