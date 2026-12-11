import type {
  AvoidedExerciseItem,
  ClinicalJustificationItem,
  Exercise,
  ExerciseId,
  RecommendedExerciseItem,
  SymptomExerciseRule,
  SymptomSelectionResult,
  Trimester,
} from '../types';
import { EXERCISES } from '../data/exercises';
import { SYMPTOM_EXERCISE_RULES } from '../data/symptomExerciseRules';

export function normalizeSymptomText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function selectExercisesForSymptoms(
  symptoms: string[],
  trimester: Trimester,
  catalog: Exercise[] = EXERCISES,
  rules: SymptomExerciseRule[] = SYMPTOM_EXERCISE_RULES
): SymptomSelectionResult {
  const rulesByKey = new Map(rules.map(rule => [normalizeSymptomText(rule.symptom), rule]));
  const matchedRules: SymptomExerciseRule[] = [];
  const seenRuleKeys = new Set<string>();

  for (const raw of symptoms) {
    const key = normalizeSymptomText(raw);
    if (!key || seenRuleKeys.has(key)) continue;
    const rule = rulesByKey.get(key);
    if (rule) {
      seenRuleKeys.add(key);
      matchedRules.push(rule);
    }
  }

  const catalogById = new Map(catalog.map(exercise => [exercise.id, exercise]));
  const excludedExerciseIds = new Set<ExerciseId>();

  for (const rule of matchedRules) {
    for (const avoided of rule.avoided) {
      if (avoided.severity === 'avoid' && avoided.exerciseId) {
        excludedExerciseIds.add(avoided.exerciseId);
      }
    }
  }

  const recommendedMap = new Map<ExerciseId, RecommendedExerciseItem>();

  if (matchedRules.length > 0) {
    for (const rule of matchedRules) {
      for (const rec of rule.recommended) {
        if (excludedExerciseIds.has(rec.exerciseId)) continue;
        const exercise = catalogById.get(rec.exerciseId);
        if (!exercise || !exercise.suitableTrimesters.includes(trimester)) continue;

        const existing = recommendedMap.get(rec.exerciseId);
        if (!existing) {
          recommendedMap.set(rec.exerciseId, {
            exercise,
            matchedSymptoms: [rule.symptom],
            conditionalWarnings: rec.conditionalNote ? [rec.conditionalNote] : [],
          });
        } else {
          if (!existing.matchedSymptoms.includes(rule.symptom)) {
            existing.matchedSymptoms.push(rule.symptom);
          }
          if (rec.conditionalNote && !existing.conditionalWarnings.includes(rec.conditionalNote)) {
            existing.conditionalWarnings.push(rec.conditionalNote);
          }
        }
      }
    }
  } else {
    for (const exercise of catalog) {
      if (!exercise.suitableTrimesters.includes(trimester) || recommendedMap.has(exercise.id)) continue;
      recommendedMap.set(exercise.id, {
        exercise,
        matchedSymptoms: [],
        conditionalWarnings: [],
      });
    }
  }

  const recommendedExercises = Array.from(recommendedMap.values()).sort((a, b) => {
    const symptomDiff = b.matchedSymptoms.length - a.matchedSymptoms.length;
    if (symptomDiff !== 0) return symptomDiff;
    return a.conditionalWarnings.length - b.conditionalWarnings.length;
  });

  const avoidedMap = new Map<string, AvoidedExerciseItem>();
  for (const rule of matchedRules) {
    for (const avoided of rule.avoided) {
      const key = avoided.exerciseId ?? normalizeSymptomText(avoided.name);
      const existing = avoidedMap.get(key);
      if (!existing) {
        avoidedMap.set(key, {
          exerciseId: avoided.exerciseId,
          name: avoided.name,
          symptoms: [rule.symptom],
          conditions: avoided.condition ? [avoided.condition] : [],
          severity: avoided.severity,
        });
      } else {
        if (!existing.symptoms.includes(rule.symptom)) existing.symptoms.push(rule.symptom);
        if (avoided.condition && !existing.conditions.includes(avoided.condition)) {
          existing.conditions.push(avoided.condition);
        }
        if (avoided.severity === 'avoid') existing.severity = 'avoid';
      }
    }
  }

  const clinicalJustifications: ClinicalJustificationItem[] = matchedRules.map(rule => ({
    symptom: rule.symptom,
    justification: rule.clinicalJustification,
  }));

  return {
    recommendedExercises,
    excludedExerciseIds: Array.from(excludedExerciseIds),
    avoidedExercises: Array.from(avoidedMap.values()),
    clinicalJustifications,
    matchedSymptoms: matchedRules.map(rule => rule.symptom),
  };
}
