import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  FlaskConical,
  Info,
  Layers,
  Presentation,
  Sliders,
} from 'lucide-react';
import {
  FeedbackTone,
  FoodProjectPlan,
  LearningStageId,
  Meeting1State,
  Meeting2State,
  Meeting3State,
  Meeting4State,
  Meeting5State,
  MeetingBlueprint,
  StudentProgress,
} from '../types/curriculum';

interface InteractivePanelProps {
  blueprint: MeetingBlueprint;
  activeStage: LearningStageId;
  onChangeStage: (stage: LearningStageId) => void;
  activeHotspotId: string | null;
  onSelectHotspot: (hotspotId: string) => void;
  progress: StudentProgress;
  onAnswerQuestion: (questionId: string, optionId: string, isCorrect: boolean) => void;
  onUpdateReflection: (meetingId: number, text: string) => void;
  m1State: Meeting1State;
  setM1State: React.Dispatch<React.SetStateAction<Meeting1State>>;
  m2State: Meeting2State;
  setM2State: React.Dispatch<React.SetStateAction<Meeting2State>>;
  m3State: Meeting3State;
  setM3State: React.Dispatch<React.SetStateAction<Meeting3State>>;
  m4State: Meeting4State;
  setM4State: React.Dispatch<React.SetStateAction<Meeting4State>>;
  m5State: Meeting5State;
  setM5State: React.Dispatch<React.SetStateAction<Meeting5State>>;
  onUpdateProjectPlan: (patch: Partial<FoodProjectPlan>) => void;
  onUpdatePanelistResponse: (key: string, value: string) => void;
  onMarkSimulationExplored: (meetingId: number) => void;
}

const STAGE_TABS: { id: LearningStageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'apersepsi', label: 'Apersepsi', icon: Compass },
  { id: 'eksplorasi', label: 'Eksplorasi', icon: Layers },
  { id: 'simulasi', label: 'Simulasi 3D', icon: FlaskConical },
  { id: 'refleksi', label: 'Refleksi', icon: FileText },
];

function StatusBanner({
  tone,
  label,
  explanation,
}: {
  tone: FeedbackTone;
  label: string;
  explanation: string;
}) {
  const styles: Record<FeedbackTone, string> = {
    optimal: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    caution: 'bg-amber-50 border-amber-200 text-amber-900',
    critical: 'bg-rose-50 border-rose-200 text-rose-900',
    neutral: 'bg-slate-50 border-slate-200 text-slate-900',
  };

  return (
    <div className={`p-3.5 rounded-lg border text-xs space-y-1.5 ${styles[tone]}`}>
      <div className="flex items-center gap-2 font-display font-semibold">
        {tone === 'optimal' && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
        {(tone === 'caution' || tone === 'critical') && (
          <AlertTriangle className={`w-4 h-4 shrink-0 ${tone === 'critical' ? 'text-rose-700' : 'text-amber-700'}`} />
        )}
        {tone === 'neutral' && <Info className="w-4 h-4 text-slate-600 shrink-0" />}
        <span>{label}</span>
      </div>
      <p className="leading-relaxed opacity-90">{explanation}</p>
    </div>
  );
}

export const InteractivePanel: React.FC<InteractivePanelProps> = ({
  blueprint,
  activeStage,
  onChangeStage,
  activeHotspotId,
  onSelectHotspot,
  progress,
  onAnswerQuestion,
  onUpdateReflection,
  m1State,
  setM1State,
  m2State,
  setM2State,
  m3State,
  setM3State,
  m4State,
  setM4State,
  m5State,
  setM5State,
  onUpdateProjectPlan,
  onUpdatePanelistResponse,
  onMarkSimulationExplored,
}) => {
  const inspectedList = progress.inspectedHotspots[blueprint.id] || [];

  // Adaptive feedback calculations for each simulation
  const getM1Assessment = (): { tone: FeedbackTone; label: string; explanation: string } => {
    const score =
      (m1State.wasteSystem === 'terpilah' ? 1 : 0) +
      (m1State.waterProtection === 'filtrasi_terlindung' ? 1 : 0) +
      (m1State.drainageSanitation === 'pemberantasan_vektor' ? 1 : 0);

    if (score === 3) {
      return {
        tone: 'optimal',
        label: 'Status Lingkungan: Sehat & Terkendali',
        explanation:
          'Pemilahan sampah mencegah air lindi masuk ke sungai, unit filtrasi menjaga mutu air bersih, dan pengendalian genangan memutus perkembangbiakan vektor penyakit berbasis lingkungan.',
      };
    }
    if (score >= 1) {
      const missing: string[] = [];
      if (m1State.wasteSystem === 'terbuka') missing.push('sampah terbuka masih menghasilkan pencemar ke perairan');
      if (m1State.waterProtection === 'tidak_terlindung') missing.push('sumber air belum terlindungi filtrasi');
      if (m1State.drainageSanitation === 'genangan_dibiarkan') missing.push('genangan air masih menjadi habitat vektor');
      return {
        tone: 'caution',
        label: 'Status Lingkungan: Perlu Perbaikan Terpadu',
        explanation: `Perbaikan parsial belum cukup karena ${missing.join('; ')}. Ketiga aspek kesehatan lingkungan saling memengaruhi.`,
      };
    }
    return {
      tone: 'critical',
      label: 'Status Lingkungan: Risiko Kesehatan Tinggi',
      explanation:
        'Penumpukan sampah terbuka, air baku tanpa perlindungan, serta genangan air secara bersamaan meningkatkan pencemaran air dan risiko penularan penyakit berbasis lingkungan.',
    };
  };

  const getM2Assessment = (): {
    tone: FeedbackTone;
    label: string;
    explanation: string;
    warmingIndex: number;
  } => {
    const effEmission =
      m2State.mitigationStrategy === 'efisiensi_dan_reboisasi'
        ? Math.max(10, m2State.emissionLevel - 35)
        : m2State.emissionLevel;
    const effForest =
      m2State.mitigationStrategy === 'efisiensi_dan_reboisasi'
        ? Math.min(100, m2State.forestCover + 25)
        : m2State.forestCover;
    const warmingIndex = Math.max(0, Math.min(100, Math.round(effEmission - effForest * 0.45)));

    if (warmingIndex <= 28) {
      return {
        tone: 'optimal',
        label: 'Keseimbangan Iklim: Terkendali',
        explanation:
          'Konsentrasi gas rumah kaca lebih rendah dan tutupan vegetasi menyerap karbon secara memadai. Sinar inframerah dapat dilepaskan kembali ke angkasa sehingga lapisan es dan garis pesisir relatif stabil.',
        warmingIndex,
      };
    }
    if (warmingIndex <= 58) {
      return {
        tone: 'caution',
        label: 'Keseimbangan Iklim: Tekanan Pemanasan Meningkat',
        explanation:
          'Radiasi panas inframerah mulai lebih banyak terperangkap di atmosfer. Diperlukan penurunan emisi atau penambahan vegetasi agar pencairan es kutub tidak berlanjut.',
        warmingIndex,
      };
    }
    return {
      tone: 'critical',
      label: 'Keseimbangan Iklim: Pemanasan Global Tinggi',
      explanation:
        'Lapisan gas rumah kaca tebal memerangkap energi panas inframerah menuju permukaan Bumi. Pada model 3D terlihat tudung es menyusut signifikan dan air laut menggenangi dataran pesisir.',
        warmingIndex,
    };
  };

  const getM3Assessment = () => {
    const supply = Math.round(
      m3State.fossilShare * 1.0 +
        m3State.solarShare * (m3State.sunPotential / 100) +
        m3State.windShare * (m3State.windPotential / 100) +
        m3State.hydroShare * 0.9
    );
    const totalShare = m3State.fossilShare + m3State.solarShare + m3State.windShare + m3State.hydroShare;
    const renewableRatio = totalShare > 0 ? Math.round(((totalShare - m3State.fossilShare) / totalShare) * 100) : 0;

    let tone: FeedbackTone = 'optimal';
    let label = 'Pasokan Energi: Terpenuhi & Berkelanjutan';
    let explanation =
      'Kebutuhan listrik kawasan (100 unit) tercukupi oleh bauran energi alternatif dengan ketergantungan energi fosil yang rendah.';

    if (supply < 85) {
      tone = 'critical';
      label = 'Pasokan Energi: Defisit Krisis Listrik';
      explanation = `Daya efektif saat ini (${supply} unit) di bawah kebutuhan 100 unit sehingga lampu permukiman 3D meredup. Tingkatkan kontribusi sumber energi yang potensinya mendukung atau kombinasikan dengan mikrohidro.`;
    } else if (m3State.fossilShare > 45) {
      tone = 'caution';
      label = 'Pasokan Energi: Masih Bergantung pada Fosil';
      explanation = `Pasokan listrik mencukupi (${supply} unit), tetapi porsi energi fosil (${m3State.fossilShare}%) tinggi. Di model 3D, tangki cadangan fosil menyusut dan emisi cerobong meningkat.`;
    }

    return { supply, renewableRatio, tone, label, explanation };
  };

  const getM4ProjectFeedback = (): { tone: FeedbackTone; label: string; explanation: string; readinessCount: number } => {
    const p = progress.projectPlan;
    const checks = [
      p.projectTitle.trim().length >= 5,
      p.localCommodity.trim().length >= 3,
      p.problemStatement.trim().length >= 12,
      p.solutionHypothesis.trim().length >= 12,
      p.independentVariable.trim().length >= 4 && p.dependentVariable.trim().length >= 4,
      p.processingSteps.trim().length >= 15,
    ];
    const readinessCount = checks.filter(Boolean).length;

    if (readinessCount === 6) {
      return {
        tone: 'optimal',
        label: 'Rancangan Proyek Lengkap (6/6 Komponen)',
        explanation:
          'Seluruh elemen metode ilmiah telah terisi: komoditas lokal, rumusan masalah, hipotesis solusi pengolahan, variabel bebas & terikat, serta prosedur kerja. Data siap digunakan pada presentasi Pertemuan 5.',
        readinessCount,
      };
    }
    return {
      tone: 'caution',
      label: `Kelengkapan Rancangan: ${readinessCount}/6 Komponen`,
      explanation:
        'Lengkapi seluruh komponen metode ilmiah (terutama variabel bebas/terikat dan langkah pengolahan) agar hipotesis dapat diuji secara terukur sebelum dipresentasikan.',
      readinessCount,
    };
  };

  const renderDiagnosticQuestions = () => (
    <div className="space-y-4 pt-3 border-t border-slate-200">
      <h4 className="font-display font-semibold text-sm text-slate-900">
        Uji Pemahaman Konsep & Umpan Balik Ilmiah
      </h4>
      {blueprint.inquiryQuestions.map((q, qIdx) => {
        const answered = progress.answeredQuestions[q.id];
        const chosenOption = q.options.find((o) => o.id === answered?.optionId);
        return (
          <div key={q.id} className="p-3.5 rounded-lg border border-slate-200 bg-white space-y-2.5">
            <p className="text-xs font-medium text-slate-900 leading-relaxed">
              {qIdx + 1}. {q.prompt}
            </p>
            <div className="space-y-1.5">
              {q.options.map((opt) => {
                const isSelected = answered?.optionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onAnswerQuestion(q.id, opt.id, opt.isCorrect)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border text-xs leading-snug transition-colors cursor-pointer ${
                      isSelected
                        ? opt.isCorrect
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium'
                          : 'bg-amber-50 border-amber-500 text-amber-950 font-medium'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {chosenOption && (
              <StatusBanner
                tone={chosenOption.isCorrect ? 'optimal' : 'caution'}
                label={chosenOption.isCorrect ? 'Analisis Tepat' : 'Perlu Perbaikan Konsep'}
                explanation={chosenOption.scientificFeedback}
              />
            )}
          </div>
        );
      })}
    </div>
  );

  // Slides for Pertemuan 5 Pitch Deck
  const pitchSlides = [
    {
      title: '1. Masalah Pangan Lokal',
      showcase: 'bahan_baku' as const,
      hotspotId: 'p5-raw',
      content:
        progress.projectPlan.problemStatement ||
        'Belum diisi di Pertemuan 4. Silakan lengkapi rumusan masalah ketahanan pangan lokal pada tab Pertemuan 4 atau ringkas di sini.',
      meta: `Komoditas Fokus: ${progress.projectPlan.localCommodity || '[Belum ditentukan]'}`,
    },
    {
      title: '2. Ide Solusi & Hipotesis',
      showcase: 'bahan_baku' as const,
      hotspotId: 'p5-raw',
      content:
        progress.projectPlan.solutionHypothesis ||
        'Jelaskan gagasan solusi pengolahan komoditas pertanian lokal dan dugaan ilmiahnya.',
      meta: `Judul Proyek: ${progress.projectPlan.projectTitle || '[Belum diberi judul]'}`,
    },
    {
      title: '3. Variabel & Metode Pengolahan',
      showcase: 'proses_olah' as const,
      hotspotId: 'p5-process',
      content:
        progress.projectPlan.processingSteps ||
        'Paparkan langkah pengolahan dan perlakuan uji yang dibandingkan.',
      meta: `Variabel Bebas: ${progress.projectPlan.independentVariable || '-'} · Variabel Terikat: ${progress.projectPlan.dependentVariable || '-'}`,
    },
    {
      title: '4. Rencana Pengujian & Hasil',
      showcase: 'produk_jadi' as const,
      hotspotId: 'p5-product',
      content:
        progress.projectPlan.evaluationPlan ||
        'Sajikan parameter yang diamati (misalnya daya simpan, tekstur, atau kelayakan konsumsi) untuk membuktikan efektivitas solusi.',
      meta: 'Parameter pengujian spesifik: [Perlu dilengkapi dari dokumen materi]',
    },
    {
      title: '5. Dampak Keberlanjutan Lokal',
      showcase: 'produk_jadi' as const,
      hotspotId: 'p5-product',
      content:
        'Rangkum kontribusi produk olahan dalam meningkatkan kemandirian pangan lokal sekaligus mengurangi kehilangan pasca-panen dan dampak lingkungan.',
      meta: 'Rubrik penilaian presentasi: [Perlu dilengkapi dari dokumen materi]',
    },
  ];

  const handleSlideChange = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(pitchSlides.length - 1, nextIdx));
    const slide = pitchSlides[clamped];
    setM5State((prev) => ({
      ...prev,
      activeSlideIndex: clamped,
      inspectedShowcase: slide.showcase,
    }));
    onSelectHotspot(slide.hotspotId);
    onMarkSimulationExplored(5);
  };

  return (
    <div className="flex flex-col h-full bg-white border-t lg:border-t-0 lg:border-l border-slate-200">
      {/* Header Context */}
      <div className="px-4 py-3.5 border-b border-slate-200 space-y-1">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span>{blueprint.durationJp}</span>
          <span aria-hidden="true">·</span>
          <span>IPA Kelas 9 SMP</span>
        </div>
        <h2 className="font-display font-semibold text-base text-slate-900 leading-snug">
          {blueprint.fullTitle}
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">{blueprint.objective}</p>
      </div>

      {/* 4-Stage Learning Tabs */}
      <div className="px-3 py-2 border-b border-slate-200 bg-slate-50">
        <div className="grid grid-cols-4 gap-1 p-1 bg-slate-200/70 rounded-lg">
          {STAGE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeStage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeStage(tab.id)}
                className={`min-h-[38px] px-2 py-1.5 rounded-md text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                  active ? 'bg-white text-teal-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Content Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeStage === 'apersepsi' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1.5">
              <p className="font-display font-semibold text-xs text-slate-900">Pemantik Rasa Ingin Tahu</p>
              <p className="text-xs text-slate-700 leading-relaxed">{blueprint.apersepsiPrompt}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-display font-semibold text-slate-900">Daftar Titik Inspeksi 3D</span>
                <span className="font-mono-tabular text-slate-500">
                  {inspectedList.length}/{blueprint.hotspots.length} diperiksa
                </span>
              </div>

              {blueprint.hotspots.map((spot) => {
                const isInspected = inspectedList.includes(spot.id);
                const isActive = activeHotspotId === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => onSelectHotspot(spot.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer space-y-1 ${
                      isActive
                        ? 'border-teal-600 bg-teal-50/70'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-semibold text-xs text-slate-900">{spot.title}</span>
                      <span
                        className={`text-[11px] font-medium shrink-0 ${
                          isInspected ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        {isInspected ? 'Sudah diperiksa' : 'Ketuk untuk sorot'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{spot.inquiryPrompt}</p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onChangeStage('eksplorasi')}
              className="w-full min-h-[42px] px-4 py-2 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
            >
              Lanjut ke Eksplorasi Konsep
            </button>
          </div>
        )}

        {activeStage === 'eksplorasi' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-lg border border-slate-200 bg-white space-y-2">
              <h3 className="font-display font-semibold text-sm text-slate-900">Konsep Utama Pertemuan</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{blueprint.eksplorasiSummary}</p>
              <ul className="space-y-1.5 pt-1">
                {blueprint.coreConcepts.map((c, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="font-mono-tabular text-teal-700 font-semibold">0{idx + 1}.</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-lg border border-amber-200 bg-amber-50/70 space-y-2">
              <h4 className="font-display font-semibold text-xs text-amber-950">
                Penanda Kesesuaian Sumber Tunggal (Dokumen Materi)
              </h4>
              <p className="text-xs text-amber-900 leading-relaxed">
                Sesuai ketentuan referensi, data spesifik berikut menunggu penyelarasan dengan dokumen materi guru:
              </p>
              <ul className="space-y-1.5">
                {blueprint.missingReferenceSlots.map((slot, i) => (
                  <li key={i} className="text-[11px] font-mono-tabular text-amber-900 leading-snug">
                    • {slot}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onChangeStage('simulasi')}
              className="w-full min-h-[42px] px-4 py-2 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
            >
              Buka Aktivitas Interaktif 3D
            </button>
          </div>
        )}

        {activeStage === 'simulasi' && (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed">{blueprint.simulasiInstruction}</p>

            {/* PERTEMUAN 1 SIMULATION */}
            {blueprint.id === 1 && (
              <div className="space-y-3">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-900">
                    1. Sistem Pengelolaan Sampah Kawasan
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setM1State((s) => ({ ...s, wasteSystem: 'terbuka' }));
                        onMarkSimulationExplored(1);
                      }}
                      className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                        m1State.wasteSystem === 'terbuka'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Tumpukan Terbuka
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setM1State((s) => ({ ...s, wasteSystem: 'terpilah' }));
                        onMarkSimulationExplored(1);
                      }}
                      className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                        m1State.wasteSystem === 'terpilah'
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Unit Pemilahan Terpadu
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-900">
                    2. Ketersediaan & Proteksi Air Bersih
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setM1State((s) => ({ ...s, waterProtection: 'tidak_terlindung' }));
                        onMarkSimulationExplored(1);
                      }}
                      className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                        m1State.waterProtection === 'tidak_terlindung'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Tanpa Filtrasi
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setM1State((s) => ({ ...s, waterProtection: 'filtrasi_terlindung' }));
                        onMarkSimulationExplored(1);
                      }}
                      className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                        m1State.waterProtection === 'filtrasi_terlindung'
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Filtrasi Terlindung
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-900">
                    3. Pengendalian Penyakit Berbasis Lingkungan
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setM1State((s) => ({ ...s, drainageSanitation: 'genangan_dibiarkan' }));
                        onMarkSimulationExplored(1);
                      }}
                      className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                        m1State.drainageSanitation === 'genangan_dibiarkan'
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Genangan Terbuka
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setM1State((s) => ({ ...s, drainageSanitation: 'pemberantasan_vektor' }));
                        onMarkSimulationExplored(1);
                      }}
                      className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                        m1State.drainageSanitation === 'pemberantasan_vektor'
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Sanitasi & Bebas Genangan
                    </button>
                  </div>
                </div>

                {(() => {
                  const status = getM1Assessment();
                  return <StatusBanner tone={status.tone} label={status.label} explanation={status.explanation} />;
                })()}
              </div>
            )}

            {/* PERTEMUAN 2 SIMULATION */}
            {blueprint.id === 2 && (
              <div className="space-y-3.5">
                <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-800 mb-1">
                      <span>Intensitas Emisi Gas Rumah Kaca</span>
                      <span className="font-mono-tabular">{m2State.emissionLevel}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={m2State.emissionLevel}
                      onChange={(e) => {
                        setM2State((s) => ({ ...s, emissionLevel: Number(e.target.value) }));
                        onMarkSimulationExplored(2);
                      }}
                      className="w-full accent-teal-700 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium text-slate-800 mb-1">
                      <span>Tutupan Vegetasi / Hutan Penyerap Karbon</span>
                      <span className="font-mono-tabular">{m2State.forestCover}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={m2State.forestCover}
                      onChange={(e) => {
                        setM2State((s) => ({ ...s, forestCover: Number(e.target.value) }));
                        onMarkSimulationExplored(2);
                      }}
                      className="w-full accent-teal-700 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-medium text-slate-800">Upaya Penanggulangan Terpadu</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setM2State((s) => ({ ...s, mitigationStrategy: 'belum_ada' }));
                          onMarkSimulationExplored(2);
                        }}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                          m2State.mitigationStrategy === 'belum_ada'
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Tanpa Mitigasi
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setM2State((s) => ({ ...s, mitigationStrategy: 'efisiensi_dan_reboisasi' }));
                          onMarkSimulationExplored(2);
                        }}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                          m2State.mitigationStrategy === 'efisiensi_dan_reboisasi'
                            ? 'bg-teal-700 text-white border-teal-700'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        Efisiensi & Penghijauan
                      </button>
                    </div>
                  </div>
                </div>

                {(() => {
                  const status = getM2Assessment();
                  return (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                          <span className="text-slate-500 block">Indeks Perangkap Panas</span>
                          <span className="font-mono-tabular font-semibold text-sm text-slate-900">
                            {status.warmingIndex} / 100
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                          <span className="text-slate-500 block">Data Suhu Lampiran</span>
                          <span className="font-mono-tabular text-[11px] text-amber-800">
                            [Perlu dilengkapi dari dokumen]
                          </span>
                        </div>
                      </div>
                      <StatusBanner tone={status.tone} label={status.label} explanation={status.explanation} />
                    </div>
                  );
                })()}
              </div>
            )}

            {/* PERTEMUAN 3 SIMULATION */}
            {blueprint.id === 3 && (
              <div className="space-y-3.5">
                <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-900">
                    <span className="flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-teal-700" />
                      Bauran Kapasitas Pembangkit (Target Kebutuhan: 100 unit)
                    </span>
                  </div>

                  {[
                    { key: 'fossilShare' as const, label: 'Pembangkit Fosil (Tak Terbarukan)', val: m3State.fossilShare },
                    { key: 'solarShare' as const, label: 'Panel Surya', val: m3State.solarShare },
                    { key: 'windShare' as const, label: 'Turbin Angin', val: m3State.windShare },
                    { key: 'hydroShare' as const, label: 'Mikrohidro / Tenaga Air', val: m3State.hydroShare },
                  ].map((item) => (
                    <div key={item.key}>
                      <div className="flex justify-between text-xs text-slate-700 mb-0.5">
                        <span>{item.label}</span>
                        <span className="font-mono-tabular font-medium">{item.val} unit</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={item.val}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setM3State((s) => ({ ...s, [item.key]: v }));
                          onMarkSimulationExplored(3);
                        }}
                        className="w-full accent-teal-700 cursor-pointer"
                      />
                    </div>
                  ))}

                  <div className="pt-2 border-t border-slate-200 grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 mb-0.5">
                        <span>Intensitas Surya</span>
                        <span className="font-mono-tabular">{m3State.sunPotential}%</span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={100}
                        value={m3State.sunPotential}
                        onChange={(e) => {
                          setM3State((s) => ({ ...s, sunPotential: Number(e.target.value) }));
                          onMarkSimulationExplored(3);
                        }}
                        className="w-full accent-amber-600 cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-600 mb-0.5">
                        <span>Kecepatan Angin</span>
                        <span className="font-mono-tabular">{m3State.windPotential}%</span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={100}
                        value={m3State.windPotential}
                        onChange={(e) => {
                          setM3State((s) => ({ ...s, windPotential: Number(e.target.value) }));
                          onMarkSimulationExplored(3);
                        }}
                        className="w-full accent-sky-600 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {(() => {
                  const res = getM3Assessment();
                  return (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                          <span className="text-slate-500 block">Daya Efektif Dihasilkan</span>
                          <span className="font-mono-tabular font-semibold text-sm text-slate-900">
                            {res.supply} / 100 unit
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg border border-slate-200 bg-white">
                          <span className="text-slate-500 block">Porsi Energi Alternatif</span>
                          <span className="font-mono-tabular font-semibold text-sm text-teal-800">
                            {res.renewableRatio}%
                          </span>
                        </div>
                      </div>
                      <StatusBanner tone={res.tone} label={res.label} explanation={res.explanation} />
                    </div>
                  );
                })()}
              </div>
            )}

            {/* PERTEMUAN 4 SIMULATION & PROJECT BUILDER */}
            {blueprint.id === 4 && (
              <div className="space-y-4">
                <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2.5">
                  <p className="text-xs font-semibold text-slate-900">
                    Uji Faktor Ketahanan Pangan di Lahan 3D
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setM4State((s) => ({ ...s, irrigationActive: !s.irrigationActive }));
                        onMarkSimulationExplored(4);
                      }}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                        m4State.irrigationActive
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      Irigasi: {m4State.irrigationActive ? 'Aktif' : 'Nonaktif'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setM4State((s) => ({ ...s, organicCompostActive: !s.organicCompostActive }));
                        onMarkSimulationExplored(4);
                      }}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                        m4State.organicCompostActive
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      Kompos: {m4State.organicCompostActive ? 'Aktif' : 'Nonaktif'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setM4State((s) => ({ ...s, postHarvestStorageActive: !s.postHarvestStorageActive }));
                        onMarkSimulationExplored(4);
                      }}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                        m4State.postHarvestStorageActive
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      Pasca-Panen: {m4State.postHarvestStorageActive ? 'Terjaga' : 'Rentan'}
                    </button>
                  </div>
                </div>

                {/* Structured Project Builder */}
                <div className="p-3.5 rounded-lg border border-slate-200 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display font-semibold text-sm text-slate-900">
                      Perancang Proyek Penelitian Pangan Lokal
                    </h4>
                    <span className="text-[11px] font-mono-tabular text-teal-700">Tersinkron ke P5</span>
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Judul Proyek Penelitian</label>
                      <input
                        type="text"
                        value={progress.projectPlan.projectTitle}
                        onChange={(e) => {
                          onUpdateProjectPlan({ projectTitle: e.target.value });
                          onMarkSimulationExplored(4);
                        }}
                        placeholder="Contoh: Inovasi Pengolahan Komoditas Lokal untuk Ketahanan Pangan"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-teal-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Komoditas Pertanian Lokal Fokus
                      </label>
                      <input
                        type="text"
                        value={progress.projectPlan.localCommodity}
                        onChange={(e) => {
                          onUpdateProjectPlan({ localCommodity: e.target.value });
                          onMarkSimulationExplored(4);
                        }}
                        placeholder="Isi komoditas daerahmu (rujukan: [Perlu dilengkapi dari dokumen])"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-teal-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Rumusan Masalah</label>
                      <textarea
                        rows={2}
                        value={progress.projectPlan.problemStatement}
                        onChange={(e) => {
                          onUpdateProjectPlan({ problemStatement: e.target.value });
                          onMarkSimulationExplored(4);
                        }}
                        placeholder="Tuliskan permasalahan ketersediaan atau susut pasca-panen komoditas tersebut..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-teal-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Hipotesis / Solusi Pengolahan
                      </label>
                      <textarea
                        rows={2}
                        value={progress.projectPlan.solutionHypothesis}
                        onChange={(e) => {
                          onUpdateProjectPlan({ solutionHypothesis: e.target.value });
                          onMarkSimulationExplored(4);
                        }}
                        placeholder="Tuliskan dugaan ilmiah bagaimana pengolahan ini meningkatkan daya guna pangan lokal..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-teal-700"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Variabel Bebas</label>
                        <input
                          type="text"
                          value={progress.projectPlan.independentVariable}
                          onChange={(e) => onUpdateProjectPlan({ independentVariable: e.target.value })}
                          placeholder="Perlakuan yang diubah"
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-teal-700"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Variabel Terikat</label>
                        <input
                          type="text"
                          value={progress.projectPlan.dependentVariable}
                          onChange={(e) => onUpdateProjectPlan({ dependentVariable: e.target.value })}
                          placeholder="Hasil yang diukur"
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-teal-700"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Langkah Kerja Pengolahan & Pengamatan
                      </label>
                      <textarea
                        rows={2}
                        value={progress.projectPlan.processingSteps}
                        onChange={(e) => onUpdateProjectPlan({ processingSteps: e.target.value })}
                        placeholder="Urutkan tahapan percobaan dan cara pencatatan data..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-teal-700"
                      />
                    </div>
                  </div>

                  {(() => {
                    const pf = getM4ProjectFeedback();
                    return <StatusBanner tone={pf.tone} label={pf.label} explanation={pf.explanation} />;
                  })()}
                </div>
              </div>
            )}

            {/* PERTEMUAN 5 STRUCTURED PITCH DECK & PANELIST Q&A */}
            {blueprint.id === 5 && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-900 text-white space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-display font-semibold text-teal-300">
                      <Presentation className="w-4 h-4" />
                      Papan Presentasi Proyek (Slide {m5State.activeSlideIndex + 1}/{pitchSlides.length})
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleSlideChange(m5State.activeSlideIndex - 1)}
                        disabled={m5State.activeSlideIndex === 0}
                        className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded border border-slate-700 bg-slate-800 disabled:opacity-40 cursor-pointer"
                        aria-label="Slide sebelumnya"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSlideChange(m5State.activeSlideIndex + 1)}
                        disabled={m5State.activeSlideIndex === pitchSlides.length - 1}
                        className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded border border-slate-700 bg-slate-800 disabled:opacity-40 cursor-pointer"
                        aria-label="Slide berikutnya"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-800 border border-slate-700 space-y-1.5">
                    <h4 className="font-display font-semibold text-sm text-white">
                      {pitchSlides[m5State.activeSlideIndex].title}
                    </h4>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {pitchSlides[m5State.activeSlideIndex].content}
                    </p>
                    <p className="text-[11px] font-mono-tabular text-teal-300 pt-1">
                      {pitchSlides[m5State.activeSlideIndex].meta}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {pitchSlides.map((sl, i) => (
                      <button
                        key={sl.title}
                        type="button"
                        onClick={() => handleSlideChange(i)}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                          i === m5State.activeSlideIndex
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        Slide {i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Panelist Defense Q&A */}
                <div className="p-3.5 rounded-lg border border-slate-200 bg-white space-y-3">
                  <h4 className="font-display font-semibold text-sm text-slate-900">
                    Simulasi Tanya Jawab Panelis
                  </h4>
                  {[
                    {
                      key: 'q-data',
                      label: '1. Data apa yang membuktikan metode pengolahanmu efektif menjaga mutu komoditas lokal?',
                    },
                    {
                      key: 'q-local',
                      label: '2. Bagaimana solusi ini membantu ketersediaan pangan di lingkungan sekitarmu?',
                    },
                  ].map((item) => {
                    const val = progress.panelistResponses[item.key] || '';
                    const isDetailed = val.trim().length >= 20;
                    return (
                      <div key={item.key} className="space-y-1.5">
                        <label className="block text-xs font-medium text-slate-800">{item.label}</label>
                        <textarea
                          rows={2}
                          value={val}
                          onChange={(e) => {
                            onUpdatePanelistResponse(item.key, e.target.value);
                            onMarkSimulationExplored(5);
                          }}
                          placeholder="Tuliskan poin jawaban presentasimu..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-teal-700"
                        />
                        {val.trim().length > 0 && (
                          <p className={`text-[11px] font-medium ${isDetailed ? 'text-emerald-700' : 'text-amber-700'}`}>
                            {isDetailed
                              ? 'Baik: Argumen sudah memuat penjelasan operasional.'
                              : 'Perlu diperkuat: Sertakan bukti pengamatan atau alasan ilmiah yang lebih spesifik.'}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {renderDiagnosticQuestions()}
          </div>
        )}

        {activeStage === 'refleksi' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1.5">
              <h4 className="font-display font-semibold text-xs text-slate-900">Tugas Refleksi Pertemuan {blueprint.id}</h4>
              <p className="text-xs text-slate-700 leading-relaxed">{blueprint.refleksiTask}</p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-900">Catatan Refleksi Siswa</label>
              <textarea
                rows={5}
                value={progress.reflectionNotes[blueprint.id] || ''}
                onChange={(e) => onUpdateReflection(blueprint.id, e.target.value)}
                placeholder="Tuliskan kesimpulan ilmiah dan rencana aksi nyatamu..."
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-xs leading-relaxed focus:outline-none focus:border-teal-700"
              />
              <p className="text-[11px] text-slate-500">
                Catatan tersimpan otomatis pada browser dan tampil di Ringkasan Kerja Siswa.
              </p>
            </div>

            {/* Meeting Completion Checklist */}
            <div className="p-3.5 rounded-lg border border-slate-200 bg-white space-y-2">
              <h4 className="font-display font-semibold text-xs text-slate-900">Status Ketercapaian Pertemuan</h4>
              <ul className="space-y-1.5 text-xs">
                <li className="flex items-center justify-between">
                  <span className="text-slate-700">Inspeksi Titik 3D</span>
                  <span className="font-mono-tabular font-medium text-slate-900">
                    {inspectedList.length}/{blueprint.hotspots.length}
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-700">Eksplorasi Simulasi 3D</span>
                  <span
                    className={`font-medium ${
                      progress.simulationExplored[blueprint.id] ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {progress.simulationExplored[blueprint.id] ? 'Sudah dilakukan' : 'Belum dijalankan'}
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-700">Pertanyaan Analisis</span>
                  <span className="font-mono-tabular font-medium text-slate-900">
                    {blueprint.inquiryQuestions.filter((q) => progress.answeredQuestions[q.id]).length}/
                    {blueprint.inquiryQuestions.length}
                  </span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-700">Catatan Refleksi</span>
                  <span
                    className={`font-medium ${
                      (progress.reflectionNotes[blueprint.id] || '').trim().length >= 10
                        ? 'text-emerald-700'
                        : 'text-slate-500'
                    }`}
                  >
                    {(progress.reflectionNotes[blueprint.id] || '').trim().length >= 10 ? 'Terisi' : 'Belum lengkap'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
