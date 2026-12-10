export const CONTRAINDICATIONS = [
  'Rotura prematura de membranas',
  'Placenta prévia após 28 semanas',
  'Pré-eclâmpsia/hipertensão gestacional grave',
  'Colo do útero curto',
  'Sangramento vaginal inexplicado',
  'Anemia sintomática',
  'Arritmias maternas',
  'Obesidade ou baixo peso sem acompanhamento',
  'Restrição crescimento intra-uterino',
];

export const RELATIVE_CONTRAINDICATIONS = CONTRAINDICATIONS.slice(4);

export function hasSuspendingContraindication(flags: string[]): boolean {
  return flags.some(item => !RELATIVE_CONTRAINDICATIONS.includes(item));
}

export const CURRENT_SYMPTOMS = [
  'Dor na sínfise púbica ou zona pélvica',
  'Dor na lombar ou dor ciática',
  'Dor torácica ou restrição costal',
  'Pernas pesadas e inchadas, formigueiro, tonturas e/ou náuseas ao deitar',
  'Incontinência urinária',
  'Sensação de peso vaginal e/ou dor perineal',
];
