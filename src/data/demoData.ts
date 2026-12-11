import { UserProfile, WorkoutLog } from '../types';
import { todayKey, addDays } from '../lib/dates';

export const DEFAULT_DEMO_USER: UserProfile = {
  name: 'Rita Henriques',
  email: 'rita@exemplo.pt',
  week: 34,
  gestationalDays: 2,
  trimester: 3,
  pregnancyType: 'single',
  fetalPresentation: 'cephalic',
  safetyScreening: 'clear',
  perinealAwareness: 'unknown',
  previousBirths: 0,
  isFirstPregnancy: true,
  previousActivityLevel: 'moderate',
  complaints: [],
  clinicalFlags: [], // Gravidez sem contraindicações
  goals: ['Aliviar dor lombar e rigidez', 'Fortalecer o pavimento pélvico', 'Manter mobilidade para o parto'],
  profileType: 'suave',
  planId: 'demo-t3'
};

// Gera 14 dias de histórico com tendência decrescente de dor
export function generateDemoWorkoutLogs(): Record<string, WorkoutLog> {
  const logs: Record<string, WorkoutLog> = {};
  const today = todayKey();

  // Dados dos últimos 14 dias (mostra dor a descer de 6 para 2-3)
  const pastDaysData = [
    { offset: 13, exId: 'cat-cow', completed: true, pain: 6, diff: 5, symptoms: ['dor lombar', 'tensão'], contr: 'nenhuma' as const, reps: 8, sets: 2 },
    { offset: 12, exId: 'respiracao-diafragmatica-relaxamento-perineal', completed: true, pain: 6, diff: 4, symptoms: ['cansaço'], contr: 'nenhuma' as const, reps: 10, sets: 2 },
    { offset: 11, exId: 'circulos-na-bola', completed: true, pain: 5, diff: 4, symptoms: ['dor lombar'], contr: 'nenhuma' as const, reps: 10, sets: 2 },
    { offset: 10, exId: 'contracoes-pavimento-pelvico-kegel', completed: false, pain: 5, diff: 5, symptoms: ['fadiga'], contr: 'nenhuma' as const, reps: 0, sets: 0 },
    { offset: 9, exId: 'caminhada-ligeira', completed: true, pain: 5, diff: 3, symptoms: ['pernas pesadas'], contr: 'nenhuma' as const, reps: 15, sets: 1 },
    { offset: 8, exId: 'cat-cow', completed: true, pain: 4, diff: 4, symptoms: ['dor lombar ligeira'], contr: 'nenhuma' as const, reps: 8, sets: 2 },
    { offset: 7, exId: 'alongamento-lateral-tronco', completed: true, pain: 4, diff: 4, symptoms: [], contr: 'nenhuma' as const, reps: 8, sets: 2 },
    { offset: 6, exId: 'basculacao-pelvica', completed: true, pain: 4, diff: 3, symptoms: ['rigidez matinal'], contr: 'nenhuma' as const, reps: 10, sets: 2 },
    { offset: 5, exId: 'respiracao-costal-lateral', completed: true, pain: 3, diff: 3, symptoms: [], contr: 'nenhuma' as const, reps: 12, sets: 2 },
    { offset: 4, exId: 'contracoes-pavimento-pelvico-kegel', completed: true, pain: 3, diff: 3, symptoms: [], contr: 'nenhuma' as const, reps: 8, sets: 2 },
    { offset: 3, exId: 'contracoes-isometricas-adutores', completed: true, pain: 3, diff: 4, symptoms: ['fadiga ligeira'], contr: 'nenhuma' as const, reps: 8, sets: 2 },
    { offset: 2, exId: 'cat-cow', completed: true, pain: 2, diff: 3, symptoms: [], contr: 'nenhuma' as const, reps: 10, sets: 2 },
    { offset: 1, exId: 'circulos-na-bola', completed: true, pain: 2, diff: 3, symptoms: [], contr: 'nenhuma' as const, reps: 10, sets: 2 },
    { offset: 0, exId: 'contracoes-pavimento-pelvico-kegel', completed: false, pain: 2, diff: 3, symptoms: [], contr: 'nenhuma' as const, reps: 8, sets: 2 }, // Hoje (pendente)
  ];

  pastDaysData.forEach(item => {
    const dateStr = addDays(today, -item.offset);

    logs[dateStr] = {
      date: dateStr,
      completed: item.completed,
      exerciseId: item.exId,
      symptoms: item.symptoms,
      painLevel: item.pain,
      difficultyLevel: item.diff,
      contractions: item.contr,
      actualReps: item.reps,
      actualSets: item.sets,
      notes: item.completed ? 'Treino realizado conforme recomendação.' : 'Dia de descanso.',
      loggedAt: `${dateStr}T10:00:00Z`
    };
  });

  return logs;
}
