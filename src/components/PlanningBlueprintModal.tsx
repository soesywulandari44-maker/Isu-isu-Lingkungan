import React, { useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { MEETING_BLUEPRINTS } from '../data/curriculumBlueprint';

interface PlanningBlueprintModalProps {
  open: boolean;
  onClose: () => void;
}

export const PlanningBlueprintModal: React.FC<PlanningBlueprintModalProps> = ({ open, onClose }) => {
  const [selectedMeeting, setSelectedMeeting] = useState<number>(1);
  if (!open) return null;

  const active = MEETING_BLUEPRINTS.find((m) => m.id === selectedMeeting) || MEETING_BLUEPRINTS[0];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-teal-700 shrink-0" />
            <div>
              <h2 className="font-display font-semibold text-base text-slate-900">
                Dokumen Perancangan MPI 3D — Menyelamatkan Masa Depan
              </h2>
              <p className="text-xs text-slate-500">
                Alur Pembelajaran 5 Pertemuan (2 JP/Pertemuan) · Storyboard 3D · Desain Aktivitas Interaktif
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dokumen perancangan"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Meeting Filter Tabs */}
        <div className="px-5 py-2.5 border-b border-slate-200 bg-slate-50 flex flex-wrap gap-1.5">
          {MEETING_BLUEPRINTS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedMeeting(m.id)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                selectedMeeting === m.id
                  ? 'bg-teal-700 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {m.shortTitle}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Objective & Missing Reference Notice */}
          <section className="space-y-2">
            <h3 className="font-display font-semibold text-sm text-slate-900">{active.fullTitle}</h3>
            <p className="text-xs text-slate-700 leading-relaxed">
              <strong className="font-semibold text-slate-900">Tujuan Pembelajaran ({active.durationJp}):</strong>{' '}
              {active.objective}
            </p>
            <div className="p-3 rounded-lg border border-amber-200 bg-amber-50 text-xs text-amber-950 space-y-1">
              <p className="font-semibold">Penanda Materi Lampiran (Belum Dilampirkan pada Sesi Ini):</p>
              {active.missingReferenceSlots.map((slot, i) => (
                <p key={i} className="font-mono-tabular text-[11px]">
                  • {slot}
                </p>
              ))}
            </div>
          </section>

          {/* Alur Pembelajaran */}
          <section className="space-y-2.5">
            <h4 className="font-display font-semibold text-sm text-slate-900">
              1. Alur Pembelajaran & Mekanika Aktivitas Interaktif
            </h4>
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">Tahap</th>
                    <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Durasi</th>
                    <th className="px-3 py-2.5 font-semibold">Aktivitas Guru & Siswa</th>
                    <th className="px-3 py-2.5 font-semibold">Mekanika 3D</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {active.learningFlow.map((row) => (
                    <tr key={row.stage} className="align-top">
                      <td className="px-3 py-2.5 font-medium text-slate-900">{row.title}</td>
                      <td className="px-3 py-2.5 font-mono-tabular text-slate-600 whitespace-nowrap">
                        {row.durationMinutes} mnt
                      </td>
                      <td className="px-3 py-2.5 text-slate-700 leading-relaxed">{row.teacherAndStudentActivity}</td>
                      <td className="px-3 py-2.5 text-teal-800 leading-relaxed">{row.interactiveMechanic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Storyboard */}
          <section className="space-y-2.5">
            <h4 className="font-display font-semibold text-sm text-slate-900">2. Storyboard Adegan 3D</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {active.storyboard.map((sb) => (
                <div key={sb.sceneNumber} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-display font-semibold text-slate-900">
                    <span>{sb.sceneNumber}</span>
                    <span className="text-teal-700">{sb.stage}</span>
                  </div>
                  <p className="text-slate-700">
                    <strong className="text-slate-900">Visual 3D:</strong> {sb.visual3D}
                  </p>
                  <p className="text-slate-700">
                    <strong className="text-slate-900">Kamera & Interaksi:</strong> {sb.cameraAndInteraction}
                  </p>
                  <p className="text-slate-700">
                    <strong className="text-slate-900">Narasi Ringkas:</strong> {sb.narrationSummary}
                  </p>
                  <p className="text-slate-600 font-mono-tabular text-[11px]">
                    <strong className="text-slate-800">Alur Layar:</strong> {sb.navigationFlow}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
