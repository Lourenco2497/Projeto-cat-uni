// Tipos de dados centrais da aplicação Apoio à Gravidez

export type Trimester = 1 | 2 | 3;

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'high';

export type ProfileType = 'suave' | 'moderado' | 'conservador';

export interface UserProfile {
  name: string;
  email: string;
  week: number; // Semanas de gestação (ex: 24)
  gestationalDays?: number;
  pregnancyType?: 'single' | 'twins' | 'unknown';
  fetalPresentation?: 'cephalic' | 'breech' | 'transverse' | 'unknown';
  safetyScreening?: 'clear' | 'flagged' | 'unknown';
  perinealAwareness?: 'yes' | 'no' | 'unknown';
  previousBirths?: number;
  currentPregnancyNotes?: string;
  previousPregnancyNotes?: string;
  physiotherapyAssessment?: { mode: 'in-person' | 'teams'; date: string; time: string };
  trimester: Trimester;
  isFirstPregnancy: boolean;
  previousActivityLevel: ActivityLevel;
  complaints: string[]; // Sintomatologia atual
  clinicalFlags: string[]; // Fatores de risco / contraindicações
  goals: string[]; // Objetivos principais
  profileType: ProfileType;
  planId: string;
}

export type ExerciseId =
  | 'contracoes-isometricas-adutores'
  | 'ponte-bilateral'
  | 'cat-cow'
  | 'basculacao-pelvica'
  | 'mobilizacao-pelvica-4-apoios'
  | 'alongamento-piriforme-adaptado'
  | 'circulos-na-bola'
  | 'respiracao-costal-lateral'
  | 'rotacao-toracica-sentada'
  | 'alongamento-lateral-tronco'
  | 'ball-shoulder-stretch'
  | '4-apoios-almofadas-respiracao'
  | 'flexao-plantar-dorsiflexao-sentada'
  | 'circulos-tornozelos-sentada'
  | 'caminhada-ligeira'
  | 'respiracao-diafragmatica-relaxamento-perineal'
  | 'contracoes-pavimento-pelvico-kegel'
  | 'contracoes-rapidas-pavimento-pelvico';

export interface ExerciseVideoMetadata {
  url?: string;
  videoId?: string;
  provider?: 'youtube' | 'vimeo' | 'cloudflare' | 'custom';
  thumbnailUrl?: string;
  durationSeconds?: number;
  status: 'pending' | 'ready';
}

export interface ExerciseReference {
  source: string;
  url: string;
}

export interface Exercise {
  id: ExerciseId;
  name: string;
  tableName: string;
  category: 'Pavimento Pélvico' | 'Mobilidade' | 'Força Suave' | 'Respiração' | 'Postura';
  durationMinutes: number;
  suggestedReps: string;
  suggestedSets: string;
  difficultyLevel: 'Muito Suave' | 'Suave' | 'Moderado';
  suitableTrimesters: Trimester[];
  objective: string;
  benefits: string[];
  targetAreas: string[];
  startingPosition: string;
  shortDescription: string;
  detailedInstructions: string[];
  breathingFocus: string;
  commonErrors: string[];
  executionTips: string[];
  safetyCaution: string;
  specificContraindications: string[];
  clinicalUncertaintyNote?: string;
  adaptations: string[];
  illustrationKey: 'breathing' | 'pelvic_floor' | 'pilates_ball' | 'cat_camel' | 'glute_bridge' | 'supported_squat' | 'walking' | 'chest_stretch';
  video?: ExerciseVideoMetadata;
  references: ExerciseReference[];
}

export interface RecommendedExerciseRule {
  exerciseId: ExerciseId;
  conditionalNote?: string;
}

export interface AvoidedExerciseRule {
  exerciseId?: ExerciseId;
  name: string;
  condition?: string;
  severity: 'avoid' | 'conditional_caution';
}

export interface SymptomExerciseRule {
  symptom: string;
  recommended: RecommendedExerciseRule[];
  avoided: AvoidedExerciseRule[];
  clinicalJustification: string;
}

export interface RecommendedExerciseItem {
  exercise: Exercise;
  matchedSymptoms: string[];
  conditionalWarnings: string[];
}

export interface AvoidedExerciseItem {
  exerciseId?: ExerciseId;
  name: string;
  symptoms: string[];
  conditions: string[];
  severity: 'avoid' | 'conditional_caution';
}

export interface ClinicalJustificationItem {
  symptom: string;
  justification: string;
}

export interface SymptomSelectionResult {
  recommendedExercises: RecommendedExerciseItem[];
  excludedExerciseIds: ExerciseId[];
  avoidedExercises: AvoidedExerciseItem[];
  clinicalJustifications: ClinicalJustificationItem[];
  matchedSymptoms: string[];
}

export interface WorkoutLog {
  date: string; // Formato YYYY-MM-DD
  completed: boolean;
  exerciseId: string;
  symptoms: string[];
  painLevel: number | null; // null = não registado
  difficultyLevel: number | null;
  contractions: 'nenhuma' | 'ocasionais' | 'regulares';
  actualReps: number | null;
  actualSets: number | null;
  notes?: string;
  loggedAt: string;
}

export interface Article {
  id: string;
  title: string;
  category: 'Exercício' | 'Pavimento pélvico' | 'Trimestres' | 'Saúde mental' | 'Alívio da dor';
  readTimeMinutes: number;
  source: string;
  date: string;
  summary: string;
  objective: string;
  methods: string;
  conclusion: string;
  practicalTips: string[];
  imageUrl: string;
  citationUrl?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  week: number;
  location: string;
  title: string;
  excerpt: string;
  fullStory: string;
  likesCount: number;
  theme: string;
  avatarSeed: string;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderName: string;
  senderWeek: number;
  avatarSeed: string;
  text: string;
  timestamp: string;
  isCurrentUser: boolean;
}

export interface ChatRoom {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  tag: string;
}
