import type {
  ActivityLevel,
  AvoidedExerciseItem,
  ClinicalJustificationItem,
  ProfileType,
  RecommendedExerciseItem,
  Trimester,
  UserProfile,
} from '../types';
import { EXERCISES } from '../data/exercises';
import { hasSuspendingContraindication } from '../data/currentSymptoms';
import { selectExercisesForSymptoms } from './exerciseSelector';
import { trimesterFor, validDate, dateValue } from './dates';

export interface PlanGenerationInput {
  week: number;
  isFirstPregnancy: boolean;
  previousActivityLevel: ActivityLevel;
  complaints: string[];
  clinicalFlags: string[];
  goals: string[];
  safetyScreening?: UserProfile['safetyScreening'];
}

export interface GeneratedPlanResult {
  profileType: ProfileType;
  title: string;
  summary: string;
  clinicalSafetyAlert: string | null;
  recommendedDailyExercises: {
    dayOfWeek: number;
    dayName: string;
    exerciseId: string;
    focus: string;
    recommendedDuration: number;
  }[];
  recommendedExercises: RecommendedExerciseItem[];
  excludedExerciseIds: string[];
  avoidedExercises: AvoidedExerciseItem[];
  clinicalJustifications: ClinicalJustificationItem[];
  weeklyAdvice: string;
}

export function generatePersonalizedPlan(input: PlanGenerationInput): GeneratedPlanResult {
  const blocked =
    hasSuspendingContraindication(input.clinicalFlags) ||
    input.safetyScreening !== 'clear' ||
    !Number.isInteger(input.week) ||
    input.week < 1 ||
    input.week > 42;

  if (blocked) {
    return {
      profileType: 'conservador',
      title: 'Sugestões suspensas',
      summary: 'A avaliação precisa de acompanhamento antes de apresentar sugestões.',
      clinicalSafetyAlert:
        'Não inicies exercícios com base nesta aplicação. Contacta a tua equipa de saúde para esclarecer a avaliação.',
      recommendedDailyExercises: [],
      recommendedExercises: [],
      excludedExerciseIds: [],
      avoidedExercises: [],
      clinicalJustifications: [],
      weeklyAdvice:
        'O catálogo de sugestões está suspenso até validação clínica. Podes continuar a registar os teus sintomas no calendário.',
    };
  }

  const trimester = trimesterFor(input.week);
  const selection = selectExercisesForSymptoms(input.complaints, trimester);
  const candidates = selection.recommendedExercises.map(item => item.exercise);

  const dayNames = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado',
  ];

  const recommendedDailyExercises = candidates.length
    ? Array.from({ length: 7 }, (_, i) => {
        const exercise = candidates[i % candidates.length];
        const dayOfWeek = (i + 1) % 7;
        return {
          dayOfWeek,
          dayName: dayNames[dayOfWeek],
          exerciseId: exercise.id,
          focus: exercise.category,
          recommendedDuration: exercise.durationMinutes,
        };
      })
    : [];

  const hasMatchedSymptoms = selection.matchedSymptoms.length > 0;
  const hasConditional = selection.recommendedExercises.some(
    item => item.conditionalWarnings.length > 0
  );

  return {
    profileType: 'suave',
    title: candidates.length
      ? hasMatchedSymptoms
        ? 'Plano adaptado aos teus sintomas'
        : 'Uma semana de movimento, ao teu ritmo'
      : 'Sem exercício disponível',
    summary: hasMatchedSymptoms
      ? `Selecionámos ${candidates.length} exercício(s) indicado(s) para os sintomas reportados, respeitando todas as restrições aplicáveis.`
      : 'Rotação ilustrativa baseada no trimestre e nas respostas da avaliação. Não é uma prescrição clínica.',
    clinicalSafetyAlert: null,
    recommendedDailyExercises,
    recommendedExercises: selection.recommendedExercises,
    excludedExerciseIds: selection.excludedExerciseIds,
    avoidedExercises: selection.avoidedExercises,
    clinicalJustifications: selection.clinicalJustifications,
    weeklyAdvice: hasConditional
      ? 'Alguns exercícios dependem de confirmar ausência de hipertonia do pavimento pélvico com a fisioterapeuta. Os parâmetros são referência geral a validar clinicamente.'
      : candidates.length < 7
        ? 'O conjunto elegível para os teus critérios é focado; alguns movimentos repetem-se na semana sem incluir exercícios a evitar.'
        : 'As sugestões e os tempos são referência geral de fisioterapia obstétrica, a validar pela equipa clínica.',
  };
}

export function getExerciseForDay(
  plan: GeneratedPlanResult,
  date: string,
  trimester: Trimester,
  loggedExerciseId?: string
) {
  if (!validDate(date) || plan.clinicalSafetyAlert || !plan.recommendedDailyExercises.length) {
    return null;
  }
  const id =
    loggedExerciseId ||
    plan.recommendedDailyExercises.find(d => d.dayOfWeek === dateValue(date).getUTCDay())
      ?.exerciseId;
  if (!id || plan.excludedExerciseIds.includes(id)) return null;
  const exercise = EXERCISES.find(e => e.id === id);
  return exercise?.suitableTrimesters.includes(trimester) ? exercise : null;
}
