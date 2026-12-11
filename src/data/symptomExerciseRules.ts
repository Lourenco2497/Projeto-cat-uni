import type { SymptomExerciseRule } from '../types';
import { CURRENT_SYMPTOMS } from './currentSymptoms';

const [
  SYMPTOM_PUBIC_PAIN,
  SYMPTOM_LOW_BACK_SCIATICA,
  SYMPTOM_THORACIC_COSTAL,
  SYMPTOM_HEAVY_LEGS_DIZZINESS,
  SYMPTOM_URINARY_INCONTINENCE,
  SYMPTOM_VAGINAL_HEAVINESS_PERINEAL,
] = CURRENT_SYMPTOMS;

/**
 * Matriz clínica derivada da tabela "Guia Clínico de Exercícios por Sintoma".
 * Centraliza todas as associações de indicação, exclusão e justificação clínica.
 */
export const SYMPTOM_EXERCISE_RULES: SymptomExerciseRule[] = [
  {
    symptom: SYMPTOM_PUBIC_PAIN,
    recommended: [
      { exerciseId: 'contracoes-isometricas-adutores' },
      { exerciseId: 'ponte-bilateral' },
      { exerciseId: 'cat-cow' },
      { exerciseId: 'basculacao-pelvica' },
      { exerciseId: 'mobilizacao-pelvica-4-apoios' },
    ],
    avoided: [
      { name: 'Lunges', severity: 'avoid' },
      { name: 'Agachamento assistido com apoio', severity: 'avoid' },
      { name: 'Ball Wall squat', severity: 'avoid' },
    ],
    clinicalJustification:
      'A instabilidade e o cisalhamento na sínfise púbica agravam-se com cargas assimétricas (como os lunges). A contração isométrica dos adutores e a ponte bilateral promovem estabilidade simétrica.',
  },
  {
    symptom: SYMPTOM_LOW_BACK_SCIATICA,
    recommended: [
      { exerciseId: 'cat-cow' },
      { exerciseId: 'basculacao-pelvica' },
      { exerciseId: 'mobilizacao-pelvica-4-apoios' },
      { exerciseId: 'alongamento-piriforme-adaptado' },
      { exerciseId: 'circulos-na-bola' },
      { exerciseId: 'ponte-bilateral' },
    ],
    avoided: [
      { name: 'Lunges', condition: 'Se provocarem torção pélvica ou dor irradiada', severity: 'avoid' },
    ],
    clinicalJustification:
      'A mobilidade pélvica suave e o trabalho em 4 apoios descarregam o peso do útero sobre a coluna lombar; o alongamento do piriforme reduz a tensão sobre o trajeto do nervo ciático.',
  },
  {
    symptom: SYMPTOM_THORACIC_COSTAL,
    recommended: [
      { exerciseId: 'respiracao-costal-lateral' },
      { exerciseId: 'rotacao-toracica-sentada' },
      { exerciseId: 'alongamento-lateral-tronco' },
      { exerciseId: 'ball-shoulder-stretch' },
      { exerciseId: 'cat-cow' },
    ],
    avoided: [],
    clinicalJustification:
      'O crescimento uterino eleva o diafragma e comprime as costelas inferiores. A mobilidade torácica e a expansão costal restauram o espaço respiratório e aliviam a rigidez dorsal.',
  },
  {
    symptom: SYMPTOM_HEAVY_LEGS_DIZZINESS,
    recommended: [
      { exerciseId: 'flexao-plantar-dorsiflexao-sentada' },
      { exerciseId: 'circulos-tornozelos-sentada' },
      { exerciseId: 'caminhada-ligeira' },
      { exerciseId: '4-apoios-almofadas-respiracao' },
    ],
    avoided: [
      { exerciseId: 'ponte-bilateral', name: 'Ponte bilateral', severity: 'avoid' },
    ],
    clinicalJustification:
      'Deitar de barriga para cima pode comprimir a veia cava inferior, causando hipotensão supina (tonturas e náuseas) e dificultando o retorno venoso. A bomba muscular da barriga da perna (tornozelos e caminhada) ativa a circulação.',
  },
  {
    symptom: SYMPTOM_URINARY_INCONTINENCE,
    recommended: [
      { exerciseId: 'respiracao-diafragmatica-relaxamento-perineal' },
      { exerciseId: '4-apoios-almofadas-respiracao' },
      {
        exerciseId: 'contracoes-pavimento-pelvico-kegel',
        conditionalNote: 'Apenas se não houver hipertonia isolada do pavimento pélvico — confirmar com fisioterapeuta pélvica.',
      },
      {
        exerciseId: 'contracoes-rapidas-pavimento-pelvico',
        conditionalNote: 'Indicadas para incontinência de esforço sem hipertonia — confirmar com fisioterapeuta pélvica.',
      },
    ],
    avoided: [
      {
        exerciseId: 'contracoes-pavimento-pelvico-kegel',
        name: 'Contrações do pavimento pélvico (Kegel)',
        condition: 'Se houver hipertonia do pavimento pélvico',
        severity: 'conditional_caution',
      },
      {
        exerciseId: 'contracoes-rapidas-pavimento-pelvico',
        name: 'Contrações rápidas do pavimento pélvico',
        condition: 'Se houver hipertonia do pavimento pélvico',
        severity: 'conditional_caution',
      },
      { name: 'Agachamento assistido com apoio', condition: 'Se não houver controlo perineal', severity: 'avoid' },
      { name: 'Ball Wall squat', condition: 'Se não houver controlo perineal', severity: 'avoid' },
    ],
    clinicalJustification:
      'Na hipertonia, o pavimento pélvico está excessivamente tenso e precisa primeiro de relaxamento e descida diafragmática antes de qualquer treino de força ou contração rápida.',
  },
  {
    symptom: SYMPTOM_VAGINAL_HEAVINESS_PERINEAL,
    recommended: [
      { exerciseId: '4-apoios-almofadas-respiracao' },
      { exerciseId: 'respiracao-diafragmatica-relaxamento-perineal' },
      { exerciseId: 'cat-cow' },
      { exerciseId: 'basculacao-pelvica' },
    ],
    avoided: [
      { name: 'Agachamento assistido com apoio', severity: 'avoid' },
      { name: 'Ball Wall squat', severity: 'avoid' },
      { name: 'Lunges', severity: 'avoid' },
      {
        exerciseId: 'caminhada-ligeira',
        name: 'Caminhada ligeira',
        condition: 'Se agravar a sensação de peso vaginal/perineal',
        severity: 'avoid',
      },
    ],
    clinicalJustification:
      'Posições verticais e de flexão profunda aumentam a ação da gravidade e a pressão sobre o pavimento pélvico. Posições invertidas ou em 4 apoios retiram a carga gravítica da região perineal.',
  },
];
