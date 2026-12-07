export type MeetingId = 1 | 2 | 3 | 4 | 5;

export type LearningStageId = 'apersepsi' | 'eksplorasi' | 'simulasi' | 'refleksi';

export type FeedbackTone = 'optimal' | 'caution' | 'critical' | 'neutral';

export interface CameraPreset {
  id: string;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface Hotspot3D {
  id: string;
  title: string;
  subtitle: string;
  conceptFocus: string;
  inquiryPrompt: string;
  referenceNote: string;
  cameraPresetId: string;
}

export interface InquiryQuestionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  scientificFeedback: string;
}

export interface InquiryQuestion {
  id: string;
  prompt: string;
  options: InquiryQuestionOption[];
}

export interface StoryboardScene {
  sceneNumber: string;
  stage: string;
  visual3D: string;
  cameraAndInteraction: string;
  narrationSummary: string;
  navigationFlow: string;
}

export interface LearningStagePlan {
  stage: LearningStageId;
  title: string;
  durationMinutes: number;
  teacherAndStudentActivity: string;
  interactiveMechanic: string;
}

export interface MeetingBlueprint {
  id: MeetingId;
  shortTitle: string;
  fullTitle: string;
  durationJp: string;
  objective: string;
  coreConcepts: string[];
  missingReferenceSlots: string[];
  apersepsiPrompt: string;
  eksplorasiSummary: string;
  simulasiInstruction: string;
  refleksiTask: string;
  cameraPresets: CameraPreset[];
  hotspots: Hotspot3D[];
  inquiryQuestions: InquiryQuestion[];
  learningFlow: LearningStagePlan[];
  storyboard: StoryboardScene[];
}

// Simulation States per Meeting
export interface Meeting1State {
  wasteSystem: 'terbuka' | 'terpilah';
  waterProtection: 'tidak_terlindung' | 'filtrasi_terlindung';
  drainageSanitation: 'genangan_dibiarkan' | 'pemberantasan_vektor';
}

export interface Meeting2State {
  emissionLevel: number; // 0 to 100
  forestCover: number; // 0 to 100
  mitigationStrategy: 'belum_ada' | 'efisiensi_dan_reboisasi';
}

export interface Meeting3State {
  fossilShare: number; // 0 to 100
  solarShare: number; // 0 to 100
  windShare: number; // 0 to 100
  hydroShare: number; // 0 to 100
  windPotential: number; // 20 to 100
  sunPotential: number; // 20 to 100
}

export interface Meeting4State {
  irrigationActive: boolean;
  organicCompostActive: boolean;
  postHarvestStorageActive: boolean;
  selectedChallengeId: 'air' | 'tanah' | 'distribusi' | 'pascapanen';
}

export interface FoodProjectPlan {
  projectTitle: string;
  localCommodity: string;
  problemStatement: string;
  solutionHypothesis: string;
  independentVariable: string;
  dependentVariable: string;
  processingSteps: string;
  evaluationPlan: string;
}

export interface Meeting5State {
  activeSlideIndex: number; // 0..4
  inspectedShowcase: 'bahan_baku' | 'proses_olah' | 'produk_jadi';
  panelistAnswers: Record<string, string>;
}

export interface StudentProgress {
  inspectedHotspots: Record<number, string[]>;
  answeredQuestions: Record<string, { optionId: string; isCorrect: boolean }>;
  simulationExplored: Record<number, boolean>;
  reflectionNotes: Record<number, string>;
  projectPlan: FoodProjectPlan;
  panelistResponses: Record<string, string>;
}
