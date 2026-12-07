import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Download, RotateCcw, X } from 'lucide-react';
import { MEETING_BLUEPRINTS } from '../data/curriculumBlueprint';
import { StudentProgress } from '../types/curriculum';

interface PortfolioSummaryModalProps {
  open: boolean;
  onClose: () => void;
  progress: StudentProgress;
  onResetProgress: () => void;
}

export const PortfolioSummaryModal: React.FC<PortfolioSummaryModalProps> = ({
  open,
  onClose,
  progress,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  if (!open) return null;

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ringkasan-kerja-menyelamatkan-masa-depan.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ClipboardCheck className="w-5 h-5 text-teal-700 shrink-0" />
            <div>
              <h2 className="font-display font-semibold text-base text-slate-900">
                Ringkasan Hasil Kerja & Progres Belajar Siswa
              </h2>
              <p className="text-xs text-slate-500">
                Rekapitulasi inspeksi 3D, hasil kuis analisis, proyek pangan lokal, dan refleksi 5 pertemuan
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup ringkasan kerja"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Per-Meeting Progress Table */}
          <div className="border border-slate-200 rounded-lg overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Pertemuan</th>
                  <th className="px-3 py-2.5 font-semibold">Titik 3D</th>
                  <th className="px-3 py-2.5 font-semibold">Simulasi</th>
                  <th className="px-3 py-2.5 font-semibold">Analisis Tepat</th>
                  <th className="px-3 py-2.5 font-semibold">Refleksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MEETING_BLUEPRINTS.map((m) => {
                  const spots = (progress.inspectedHotspots[m.id] || []).length;
                  const simDone = Boolean(progress.simulationExplored[m.id]);
                  const qTotal = m.inquiryQuestions.length;
                  const qCorrect = m.inquiryQuestions.filter(
                    (q) => progress.answeredQuestions[q.id]?.isCorrect
                  ).length;
                  const hasNote = (progress.reflectionNotes[m.id] || '').trim().length >= 10;

                  return (
                    <tr key={m.id}>
                      <td className="px-3 py-2.5 font-medium text-slate-900">{m.shortTitle}</td>
                      <td className="px-3 py-2.5 font-mono-tabular text-slate-700">
                        {spots}/{m.hotspots.length}
                      </td>
                      <td className="px-3 py-2.5">
                        <span className={simDone ? 'text-emerald-700 font-medium' : 'text-slate-500'}>
                          {simDone ? 'Selesai' : 'Belum'}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 font-mono-tabular text-slate-700">
                        {qCorrect}/{qTotal}
                      </td>
                      <td className="px-3 py-2.5">
                        <span className={hasNote ? 'text-emerald-700 font-medium' : 'text-slate-500'}>
                          {hasNote ? 'Terisi' : 'Kosong'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Food Project Plan Summary (P4 -> P5) */}
          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-display font-semibold text-sm text-slate-900">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span>Rancangan Proyek Pangan Lokal (Pertemuan 4 & 5)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-slate-700">
              <p>
                <strong className="text-slate-900">Judul Proyek:</strong>{' '}
                {progress.projectPlan.projectTitle || 'Belum diisi'}
              </p>
              <p>
                <strong className="text-slate-900">Komoditas Lokal:</strong>{' '}
                {progress.projectPlan.localCommodity || 'Belum diisi'}
              </p>
              <p>
                <strong className="text-slate-900">Variabel Bebas:</strong>{' '}
                {progress.projectPlan.independentVariable || 'Belum diisi'}
              </p>
              <p>
                <strong className="text-slate-900">Variabel Terikat:</strong>{' '}
                {progress.projectPlan.dependentVariable || 'Belum diisi'}
              </p>
            </div>
            <p className="text-slate-700">
              <strong className="text-slate-900">Rumusan Masalah:</strong>{' '}
              {progress.projectPlan.problemStatement || 'Belum diisi'}
            </p>
            <p className="text-slate-700">
              <strong className="text-slate-900">Hipotesis Solusi:</strong>{' '}
              {progress.projectPlan.solutionHypothesis || 'Belum diisi'}
            </p>
          </div>

          {/* Reflection Notes */}
          <div className="space-y-2">
            <h3 className="font-display font-semibold text-sm text-slate-900">Catatan Refleksi Siswa</h3>
            <div className="space-y-2">
              {MEETING_BLUEPRINTS.map((m) => {
                const note = progress.reflectionNotes[m.id];
                return (
                  <div key={m.id} className="p-3 rounded-lg border border-slate-200 bg-white text-xs">
                    <p className="font-semibold text-slate-900 mb-1">{m.shortTitle}</p>
                    <p className="text-slate-600 leading-relaxed">
                      {note && note.trim().length > 0 ? note : 'Belum ada catatan refleksi.'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Atur Ulang Progres</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-rose-700 font-medium">Hapus semua catatan?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[34px] px-2.5 py-1 rounded bg-rose-700 text-white text-xs font-medium cursor-pointer"
              >
                Ya, Hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[34px] px-2.5 py-1 rounded border border-slate-300 bg-white text-xs text-slate-700 cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleDownloadJson}
            className="min-h-[38px] px-4 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh Ringkasan (.json)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
