import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { generatePersonalizedPlan, getExerciseForDay } from '../src/lib/planGenerator.ts';
import { selectExercisesForSymptoms } from '../src/lib/exerciseSelector.ts';
import { calculateStats } from '../src/lib/statsCalculator.ts';
import { EXERCISES } from '../src/data/exercises.ts';
import { CONTRAINDICATIONS, CURRENT_SYMPTOMS } from '../src/data/currentSymptoms.ts';
import { DemonstrationModal } from '../src/components/ui/DemonstrationModal.tsx';

const profile = {
  week: 34,
  isFirstPregnancy: true,
  previousActivityLevel: 'light',
  complaints: [],
  clinicalFlags: [],
  goals: [],
  safetyScreening: 'clear',
};
const log = (date, extra = {}) => ({
  date,
  completed: true,
  exerciseId: 'cat-cow',
  symptoms: [],
  contractions: 'nenhuma',
  actualReps: null,
  actualSets: null,
  painLevel: null,
  difficultyLevel: null,
  loggedAt: '2026-10-08T12:00:00Z',
  ...extra,
});

test('catalog contains exactly 18 real exercises without placeholders and ready for future videos', () => {
  assert.equal(EXERCISES.length, 18);
  assert.equal(new Set(EXERCISES.map(e => e.id)).size, 18);
  for (const exercise of EXERCISES) {
    assert.ok(!/^ex-\d+$/.test(exercise.id), exercise.id);
    assert.equal('videoDemoUrl' in exercise, false, exercise.id);
    assert.equal(exercise.video?.status, 'pending', exercise.id);
    assert.equal(exercise.video?.url, undefined, exercise.id);
    assert.ok(exercise.objective.length > 10, exercise.id);
    assert.ok(exercise.benefits.length >= 2, exercise.id);
    assert.ok(exercise.startingPosition.length > 10, exercise.id);
    assert.ok(exercise.detailedInstructions.length >= 4, exercise.id);
    assert.ok(exercise.breathingFocus.length > 10, exercise.id);
    assert.ok(exercise.commonErrors.length >= 2, exercise.id);
    assert.ok(exercise.executionTips.length >= 1, exercise.id);
    assert.ok(exercise.specificContraindications.length >= 2, exercise.id);
    assert.ok(exercise.adaptations.length >= 2, exercise.id);
    assert.ok(exercise.references.length >= 3, exercise.id);
  }
});

test('each of the first four contraindications suspends all suggestions', () => {
  for (const condition of CONTRAINDICATIONS.slice(0, 4)) {
    const plan = generatePersonalizedPlan({ ...profile, clinicalFlags: [condition] });
    assert.deepEqual(plan.recommendedDailyExercises, [], condition);
    assert.deepEqual(plan.recommendedExercises, [], condition);
    assert.ok(plan.clinicalSafetyAlert, condition);
  }
});

test('the remaining contraindications do not automatically suspend suggestions', () => {
  for (const condition of CONTRAINDICATIONS.slice(4)) {
    assert.equal(
      generatePersonalizedPlan({ ...profile, clinicalFlags: [condition] }).recommendedDailyExercises.length,
      7,
      condition
    );
  }
});

test('each individual symptom selects exact table recommendations and restrictions', () => {
  const expectedBySymptom = [
    {
      symptom: CURRENT_SYMPTOMS[0],
      recommended: [
        'contracoes-isometricas-adutores',
        'ponte-bilateral',
        'cat-cow',
        'basculacao-pelvica',
        'mobilizacao-pelvica-4-apoios',
      ],
      avoidedNames: ['Lunges', 'Agachamento assistido com apoio', 'Ball Wall squat'],
    },
    {
      symptom: CURRENT_SYMPTOMS[1],
      recommended: [
        'cat-cow',
        'basculacao-pelvica',
        'mobilizacao-pelvica-4-apoios',
        'alongamento-piriforme-adaptado',
        'circulos-na-bola',
        'ponte-bilateral',
      ],
      avoidedNames: ['Lunges'],
    },
    {
      symptom: CURRENT_SYMPTOMS[2],
      recommended: [
        'respiracao-costal-lateral',
        'rotacao-toracica-sentada',
        'alongamento-lateral-tronco',
        'ball-shoulder-stretch',
        'cat-cow',
      ],
      avoidedNames: [],
    },
    {
      symptom: CURRENT_SYMPTOMS[3],
      recommended: [
        'flexao-plantar-dorsiflexao-sentada',
        'circulos-tornozelos-sentada',
        'caminhada-ligeira',
        '4-apoios-almofadas-respiracao',
      ],
      avoidedNames: ['Ponte bilateral'],
    },
    {
      symptom: CURRENT_SYMPTOMS[4],
      recommended: [
        'respiracao-diafragmatica-relaxamento-perineal',
        '4-apoios-almofadas-respiracao',
        'contracoes-pavimento-pelvico-kegel',
        'contracoes-rapidas-pavimento-pelvico',
      ],
      avoidedNames: [
        'Contrações do pavimento pélvico (Kegel)',
        'Contrações rápidas do pavimento pélvico',
        'Agachamento assistido com apoio',
        'Ball Wall squat',
      ],
    },
    {
      symptom: CURRENT_SYMPTOMS[5],
      recommended: [
        '4-apoios-almofadas-respiracao',
        'respiracao-diafragmatica-relaxamento-perineal',
        'cat-cow',
        'basculacao-pelvica',
      ],
      avoidedNames: ['Agachamento assistido com apoio', 'Ball Wall squat', 'Lunges', 'Caminhada ligeira'],
    },
  ];

  for (const spec of expectedBySymptom) {
    const result = selectExercisesForSymptoms([spec.symptom], 3);
    assert.deepEqual(
      result.recommendedExercises.map(item => item.exercise.id).sort(),
      spec.recommended.slice().sort(),
      spec.symptom
    );
    assert.deepEqual(
      result.avoidedExercises.map(item => item.name).sort(),
      spec.avoidedNames.slice().sort(),
      spec.symptom
    );
    assert.equal(result.clinicalJustifications.length, 1, spec.symptom);
  }
});

test('multi-symptom selection enforces every exclusion and deduplicates recommendations', () => {
  const backAndHeavyLegs = selectExercisesForSymptoms([CURRENT_SYMPTOMS[1], CURRENT_SYMPTOMS[3]], 3);
  const backAndLegsIds = backAndHeavyLegs.recommendedExercises.map(i => i.exercise.id);
  assert.equal(backAndLegsIds.includes('ponte-bilateral'), false);
  assert.equal(new Set(backAndLegsIds).size, backAndLegsIds.length);
  assert.ok(backAndHeavyLegs.excludedExerciseIds.includes('ponte-bilateral'));

  const pubicAndHeavyLegs = selectExercisesForSymptoms([CURRENT_SYMPTOMS[0], CURRENT_SYMPTOMS[3]], 2);
  assert.equal(pubicAndHeavyLegs.recommendedExercises.some(i => i.exercise.id === 'ponte-bilateral'), false);

  const legsAndHeaviness = selectExercisesForSymptoms([CURRENT_SYMPTOMS[3], CURRENT_SYMPTOMS[5]], 3);
  const legsAndHeavinessIds = legsAndHeaviness.recommendedExercises.map(i => i.exercise.id);
  assert.equal(legsAndHeavinessIds.includes('caminhada-ligeira'), false);
  assert.equal(legsAndHeavinessIds.includes('ponte-bilateral'), false);
  assert.equal(new Set(legsAndHeavinessIds).size, legsAndHeavinessIds.length);

  const overlapping = selectExercisesForSymptoms([CURRENT_SYMPTOMS[0], CURRENT_SYMPTOMS[1], CURRENT_SYMPTOMS[2]], 2);
  const overlappingIds = overlapping.recommendedExercises.map(i => i.exercise.id);
  assert.equal(new Set(overlappingIds).size, overlappingIds.length);
  const catCowItem = overlapping.recommendedExercises.find(i => i.exercise.id === 'cat-cow');
  assert.equal(catCowItem.matchedSymptoms.length, 3);
  assert.equal(overlapping.recommendedExercises[0].exercise.id, 'cat-cow');

  const allSix = selectExercisesForSymptoms(CURRENT_SYMPTOMS, 3);
  const allSixIds = allSix.recommendedExercises.map(i => i.exercise.id);
  assert.equal(allSixIds.includes('ponte-bilateral'), false);
  assert.equal(allSixIds.includes('caminhada-ligeira'), false);
  assert.equal(new Set(allSixIds).size, allSixIds.length);
});

test('urinary incontinence attaches hypertonia conditional warnings to Kegel and quick flicks', () => {
  const result = selectExercisesForSymptoms([CURRENT_SYMPTOMS[4]], 3);
  const kegel = result.recommendedExercises.find(i => i.exercise.id === 'contracoes-pavimento-pelvico-kegel');
  const quick = result.recommendedExercises.find(i => i.exercise.id === 'contracoes-rapidas-pavimento-pelvico');
  const breathing = result.recommendedExercises.find(i => i.exercise.id === 'respiracao-diafragmatica-relaxamento-perineal');
  assert.ok(kegel.conditionalWarnings.some(w => /hipertonia/i.test(w)));
  assert.ok(quick.conditionalWarnings.some(w => /hipertonia/i.test(w)));
  assert.deepEqual(breathing.conditionalWarnings, []);
});

test('unlisted contraindications suspend every exercise recommendation', () => {
  const plan = generatePersonalizedPlan({ ...profile, clinicalFlags: ['sangramento'] });
  assert.equal(plan.recommendedDailyExercises.length, 0);
  assert.ok(plan.clinicalSafetyAlert);
});

test('unknown screening does not authorize a plan', () => {
  assert.equal(generatePersonalizedPlan({ ...profile, safetyScreening: 'unknown' }).recommendedDailyExercises.length, 0);
});

test('third-trimester rotation without symptoms has seven unique eligible IDs', () => {
  const days = generatePersonalizedPlan(profile).recommendedDailyExercises;
  assert.equal(days.length, 7);
  assert.equal(new Set(days.map(d => d.exerciseId)).size, 7);
  assert.ok(days.every(d => EXERCISES.find(e => e.id === d.exerciseId)?.suitableTrimesters.includes(3)));
});

test('weekly totals use seven calendar days, excluding old and future records', () => {
  const dates = ['2026-09-01', '2026-09-20', '2026-10-02', '2026-10-07', '2026-10-09'];
  const stats = calculateStats(Object.fromEntries(dates.map(d => [d, log(d)])), '2026-10-08');
  assert.equal(stats.weeklyCompleted, 2);
});

test('empty history never fabricates averages or category totals', () => {
  const stats = calculateStats({}, '2026-10-08');
  assert.equal(stats.avgPainPast7Days, null);
  assert.equal(stats.totalCompleted, 0);
  assert.ok(stats.categoryDistributionChart.every(c => c.value === 0));
});

test('completion without measurement does not contribute zero pain', () => {
  const stats = calculateStats({ a: log('2026-10-08'), b: log('2026-10-07', { painLevel: 6 }) }, '2026-10-08');
  assert.equal(stats.avgPainPast7Days, 6);
});

test('sparse chart records leave missing calendar days unmeasured', () => {
  const stats = calculateStats(
    { '2026-10-06': log('2026-10-06', { painLevel: 5 }), '2026-10-08': log('2026-10-08', { painLevel: 3 }) },
    '2026-10-08'
  );
  assert.equal(stats.painVsDifficultyChart.length, 14);
  const gap = stats.painVsDifficultyChart.at(-2);
  assert.equal(gap.dor, null);
  assert.equal(gap.dificuldade, null);
});

test('limited and empty catalogues never introduce excluded or invalid IDs', () => {
  const original = EXERCISES.slice();
  try {
    EXERCISES.splice(0, EXERCISES.length, original[0], original[1]);
    const rotation = generatePersonalizedPlan(profile);
    assert.equal(rotation.recommendedDailyExercises.length, 7);
    assert.ok(rotation.recommendedDailyExercises.every(d => [original[0].id, original[1].id].includes(d.exerciseId)));
    assert.match(rotation.weeklyAdvice, /focado|limitado|repetem/);
    EXERCISES.splice(0, EXERCISES.length);
    assert.deepEqual(generatePersonalizedPlan(profile).recommendedDailyExercises, []);
  } finally {
    EXERCISES.splice(0, EXERCISES.length, ...original);
  }
});

test('historical exercise identity is preserved unless excluded by current symptom restrictions', () => {
  const plan = generatePersonalizedPlan(profile);
  assert.equal(getExerciseForDay(plan, '2026-10-02', 3, 'cat-cow').id, 'cat-cow');
  assert.equal(getExerciseForDay(plan, '2026-10-02', 3, 'unknown'), null);

  const restrictedPlan = generatePersonalizedPlan({ ...profile, complaints: [CURRENT_SYMPTOMS[3]] });
  assert.equal(getExerciseForDay(restrictedPlan, '2026-10-02', 3, 'ponte-bilateral'), null);
});

test('daily selection rejects invalid dates and blocked plans even with history', () => {
  assert.equal(getExerciseForDay(generatePersonalizedPlan(profile), '2026-02-30', 3), null);
  assert.equal(getExerciseForDay(generatePersonalizedPlan({ ...profile, safetyScreening: 'unknown' }), '2026-10-08', 3, 'cat-cow'), null);
  assert.equal(getExerciseForDay(generatePersonalizedPlan(profile), '2026-10-08', 3).id, EXERCISES[3].id);
});

test('DemonstrationModal renders safely when exercise video is pending', () => {
  const html = renderToString(
    createElement(DemonstrationModal, {
      exercise: EXERCISES[0],
      isOpen: true,
      onClose: () => {},
      conditionalWarnings: [],
      matchedSymptoms: [CURRENT_SYMPTOMS[0]],
    })
  );
  assert.match(html, /Contração Isométrica Suave dos Adutores/);
  assert.match(html, /vídeo demonstrativo será associado futuramente/);
  assert.equal(/<video/i.test(html), false);
});
