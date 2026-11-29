import { useState, type FormEvent } from 'react';
import { FileText, Send, X } from 'lucide-react';
import type { PublishedStatement } from './CrisisWorkflowPanel';

interface StatementModalProps {
  open: boolean;
  initialValue: PublishedStatement | null;
  onClose: () => void;
  onPublish: (statement: PublishedStatement) => void;
}

const DEFAULT_FAKTA =
  'Terjadi kendala teknis pada layanan transaksi QRIS dan pengiriman kode OTP sejak pukul 09.15 WIB.';
const DEFAULT_EMPATI =
  'Kami memahami ketidaknyamanan yang dialami nasabah dan mitra merchant dalam bertransaksi hari ini.';
const DEFAULT_TINDAKAN =
  'Tim teknis telah melakukan pemulihan kapasitas server dan proses rekonsiliasi saldo berjalan otomatis dalam 1x24 jam.';

export function StatementModal({
  open,
  initialValue,
  onClose,
  onPublish,
}: StatementModalProps) {
  const [fakta, setFakta] = useState(initialValue?.fakta ?? DEFAULT_FAKTA);
  const [empati, setEmpati] = useState(initialValue?.empati ?? DEFAULT_EMPATI);
  const [tindakan, setTindakan] = useState(initialValue?.tindakan ?? DEFAULT_TINDAKAN);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const timeStr = now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
    onPublish({
      fakta: fakta.trim() || DEFAULT_FAKTA,
      empati: empati.trim() || DEFAULT_EMPATI,
      tindakan: tindakan.trim() || DEFAULT_TINDAKAN,
      publishedAt: `${timeStr} WIB`,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="statement-modal-title"
    >
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 id="statement-modal-title" className="text-base font-semibold text-slate-900">
                Buat Pernyataan Resmi Humas
              </h2>
              <p className="text-xs text-slate-500">
                Struktur komunikasi krisis: Fakta, Empati, dan Tindakan.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir pernyataan resmi"
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="stmt-fakta" className="block text-xs font-semibold text-slate-700 mb-1.5">
              1. Fakta Kejadian
            </label>
            <textarea
              id="stmt-fakta"
              rows={2}
              value={fakta}
              onChange={(e) => setFakta(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="stmt-empati" className="block text-xs font-semibold text-slate-700 mb-1.5">
              2. Empati kepada Publik
            </label>
            <textarea
              id="stmt-empati"
              rows={2}
              value={empati}
              onChange={(e) => setEmpati(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="stmt-tindakan" className="block text-xs font-semibold text-slate-700 mb-1.5">
              3. Tindakan Perbaikan
            </label>
            <textarea
              id="stmt-tindakan"
              rows={2}
              value={tindakan}
              onChange={(e) => setTindakan(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Publikasikan Pernyataan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
