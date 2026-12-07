import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ClipboardCheck } from 'lucide-react';
import { MEETING_BLUEPRINTS } from './data/curriculumBlueprint';
import {
  FoodProjectPlan,
  LearningStageId,
  Meeting1State,
  Meeting2State,
  Meeting3State,
  Meeting4State,
  Meeting5State,
  MeetingId,
  StudentProgress,
} from './types/curriculum';
import { SceneViewport3D } from './components/SceneViewport3D';
import { InteractivePanel } from './components/InteractivePanel';
import { PlanningBlueprintModal } from './components/PlanningBlueprintModal';
import { PortfolioSummaryModal } from './components/PortfolioSummaryModal';

const STORAGE_KEY = 'mpi-3d-menyelamatkan-masa-depan-v1';

const INITIAL_PROGRESS: StudentProgress = {
  inspectedHotspots: {},
  answeredQuestions: {},
  simulationExplored: {},
  reflectionNotes: {},
  projectPlan: {
    projectTitle: '',
    localCommodity: '',
    problemStatement: '',
    solutionHypothesis: '',
    independentVariable: '',
    dependentVariable: '',
    processingSteps: '',
    evaluationPlan: '',
  },
  panelistResponses: {},
};

export default function App() {
  const [activeMeetingId, setActiveMeetingId] = useState<MeetingId>(1);
  const [activeStage, setActiveStage] = useState<LearningStageId>('apersepsi');
  const [activePresetId, setActivePresetId] = useState<string>('overview');
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'split' | '3d' | 'panel'>('split');

  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Independent 3D simulation states per meeting
  const [m1State, setM1State] = useState<Meeting1State>({
    wasteSystem: 'terbuka',
    waterProtection: 'tidak_terlindung',
    drainageSanitation: 'genangan_dibiarkan',
  });

  const [m2State, setM2State] = useState<Meeting2State>({
    emissionLevel: 70,
    forestCover: 35,
    mitigationStrategy: 'belum_ada',
  });

  const [m3State, setM3State] = useState<Meeting3State>({
    fossilShare: 65,
    solarShare: 15,
    windShare: 10,
    hydroShare: 10,
    windPotential: 70,
    sunPotential: 75,
  });

  const [m4State, setM4State] = useState<Meeting4State>({
    irrigationActive: true,
    organicCompostActive: false,
    postHarvestStorageActive: false,
    selectedChallengeId: 'pascapanen',
  });

  const [m5State, setM5State] = useState<Meeting5State>({
    activeSlideIndex: 0,
    inspectedShowcase: 'bahan_baku',
    panelistAnswers: {},
  });

  const activeBlueprint = useMemo(
    () => MEETING_BLUEPRINTS.find((m) => m.id === activeMeetingId) || MEETING_BLUEPRINTS[0],
    [activeMeetingId]
  );

  const handleSelectMeeting = (id: MeetingId) => {
    setActiveMeetingId(id);
    setActiveStage('apersepsi');
    setActivePresetId('overview');
    setActiveHotspotId(null);
  };

  const handleSelectHotspot = (hotspotId: string) => {
    setActiveHotspotId(hotspotId);
    const spot = activeBlueprint.hotspots.find((h) => h.id === hotspotId);
    if (spot) {
      setActivePresetId(spot.cameraPresetId);
    }
    setProgress((prev) => {
      const existing = prev.inspectedHotspots[activeMeetingId] || [];
      if (existing.includes(hotspotId)) return prev;
      return {
        ...prev,
        inspectedHotspots: {
          ...prev.inspectedHotspots,
          [activeMeetingId]: [...existing, hotspotId],
        },
      };
    });
  };

  const handleAnswerQuestion = (questionId: string, optionId: string, isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      answeredQuestions: {
        ...prev.answeredQuestions,
        [questionId]: { optionId, isCorrect },
      },
    }));
  };

  const handleUpdateReflection = (meetingId: number, text: string) => {
    setProgress((prev) => ({
      ...prev,
      reflectionNotes: {
        ...prev.reflectionNotes,
        [meetingId]: text,
      },
    }));
  };

  const handleUpdateProjectPlan = (patch: Partial<FoodProjectPlan>) => {
    setProgress((prev) => ({
      ...prev,
      projectPlan: {
        ...prev.projectPlan,
        ...patch,
      },
    }));
  };

  const handleUpdatePanelistResponse = (key: string, value: string) => {
    setProgress((prev) => ({
      ...prev,
      panelistResponses: {
        ...prev.panelistResponses,
        [key]: value,
      },
    }));
  };

  const handleMarkSimulationExplored = (meetingId: number) => {
    setProgress((prev) => {
      if (prev.simulationExplored[meetingId]) return prev;
      return {
        ...prev,
        simulationExplored: {
          ...prev.simulationExplored,
          [meetingId]: true,
        },
      };
    });
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#F4F7F6] text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="shrink-0 bg-white border-b border-slate-200 px-4 lg:px-6 h-14 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 whitespace-nowrap shrink-0">
          Menyelamatkan Masa Depan
        </span>

        {/* Zone 2: 5 Concise Meeting Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 overflow-x-auto">
          {MEETING_BLUEPRINTS.map((m) => {
            const isActive = m.id === activeMeetingId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMeeting(m.id)}
                className={`py-1 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-teal-700 text-teal-800 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.shortTitle}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setBlueprintOpen(true)}
            className="py-1 text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Perancangan</span>
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPortfolioOpen(true)}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Ringkasan Kerja</span>
          </button>
        </div>
      </header>

      {/* Mobile / Tablet Meeting Switcher + View Mode Bar */}
      <div className="lg:hidden shrink-0 bg-white border-b border-slate-200 px-3 py-2 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {MEETING_BLUEPRINTS.map((m) => {
            const isActive = m.id === activeMeetingId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMeeting(m.id)}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {m.shortTitle}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setBlueprintOpen(true)}
            className="min-h-[36px] px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Perancangan
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
          {[
            { id: 'split' as const, label: 'Bagi Layar' },
            { id: '3d' as const, label: 'Fokus 3D' },
            { id: 'panel' as const, label: 'Fokus Materi' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setMobileView(mode.id)}
              className={`min-h-[34px] rounded-md text-xs font-medium cursor-pointer ${
                mobileView === mode.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Zone Interactive Sandbox Workspace */}
      <main className="flex-1 min-h-0 flex flex-col lg:flex-row">
        {/* Left / Top Zone: 3D Interactive Stage */}
        <section
          className={`relative min-h-0 ${
            mobileView === 'panel'
              ? 'hidden lg:block lg:w-[60%] xl:w-[63%] lg:h-full'
              : mobileView === '3d'
              ? 'flex-1 lg:w-[60%] xl:w-[63%] lg:h-full'
              : 'h-[44%] lg:h-full lg:w-[60%] xl:w-[63%]'
          }`}
        >
          <SceneViewport3D
            meetingId={activeMeetingId}
            cameraPresets={activeBlueprint.cameraPresets}
            activePresetId={activePresetId}
            onSelectPreset={setActivePresetId}
            hotspots={activeBlueprint.hotspots}
            activeHotspotId={activeHotspotId}
            onSelectHotspot={handleSelectHotspot}
            m1State={m1State}
            m2State={m2State}
            m3State={m3State}
            m4State={m4State}
            m5State={m5State}
            inspectedHotspots={progress.inspectedHotspots[activeMeetingId] || []}
          />
        </section>

        {/* Right / Bottom Zone: Inquiry, Simulation Controls & Adaptive Feedback */}
        <section
          className={`min-h-0 ${
            mobileView === '3d'
              ? 'hidden lg:block lg:w-[40%] xl:w-[37%] lg:h-full'
              : 'flex-1 lg:h-full lg:w-[40%] xl:w-[37%]'
          }`}
        >
          <InteractivePanel
            blueprint={activeBlueprint}
            activeStage={activeStage}
            onChangeStage={setActiveStage}
            activeHotspotId={activeHotspotId}
            onSelectHotspot={handleSelectHotspot}
            progress={progress}
            onAnswerQuestion={handleAnswerQuestion}
            onUpdateReflection={handleUpdateReflection}
            m1State={m1State}
            setM1State={setM1State}
            m2State={m2State}
            setM2State={setM2State}
            m3State={m3State}
            setM3State={setM3State}
            m4State={m4State}
            setM4State={setM4State}
            m5State={m5State}
            setM5State={setM5State}
            onUpdateProjectPlan={handleUpdateProjectPlan}
            onUpdatePanelistResponse={handleUpdatePanelistResponse}
            onMarkSimulationExplored={handleMarkSimulationExplored}
          />
        </section>
      </main>

      <PlanningBlueprintModal open={blueprintOpen} onClose={() => setBlueprintOpen(false)} />
      <PortfolioSummaryModal
        open={portfolioOpen}
        onClose={() => setPortfolioOpen(false)}
        progress={progress}
        onResetProgress={() => setProgress(INITIAL_PROGRESS)}
      />
    </div>
  );
}
