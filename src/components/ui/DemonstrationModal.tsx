import { useState } from 'react';
import type { Exercise } from '../../types';
import { ExerciseIllustration } from './ExerciseIllustration';
import { Dialog } from './Dialog';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';

interface DemonstrationModalProps {
  exercise: Exercise | null;
  isOpen: boolean;
  onClose: () => void;
  conditionalWarnings?: string[];
  matchedSymptoms?: string[];
}

export function DemonstrationModal({
  exercise,
  isOpen,
  onClose,
  conditionalWarnings = [],
  matchedSymptoms = [],
}: DemonstrationModalProps) {
  return isOpen && exercise ? (
    <IllustratedGuide
      key={exercise.id}
      exercise={exercise}
      onClose={onClose}
      conditionalWarnings={conditionalWarnings}
      matchedSymptoms={matchedSymptoms}
    />
  ) : null;
}

function IllustratedGuide({
  exercise,
  onClose,
  conditionalWarnings,
  matchedSymptoms,
}: {
  exercise: Exercise;
  onClose: () => void;
  conditionalWarnings: string[];
  matchedSymptoms: string[];
}) {
  const [step, setStep] = useState(0);
  const instructions = exercise.detailedInstructions;
  const hasReadyVideo = exercise.video?.status === 'ready' && Boolean(exercise.video.url);

  return (
    <Dialog title={exercise.name} onClose={onClose}>
      <div className="stack">
        <div className="cluster">
          <span className="pill">{exercise.category}</span>
          <span className="pill">{exercise.difficultyLevel}</span>
          {matchedSymptoms.map(symptom => (
            <span key={symptom} className="pill green">
              {symptom}
            </span>
          ))}
        </div>

        <div className="exercise-art">
          <ExerciseIllustration type={exercise.illustrationKey} />
        </div>

        {hasReadyVideo ? (
          <a
            href={exercise.video?.url}
            target="_blank"
            rel="noreferrer"
            className="secondary"
          >
            Abrir vídeo demonstrativo <ExternalLink size={16} />
          </a>
        ) : (
          <p className="small muted">
            Guia ilustrado · o vídeo demonstrativo será associado futuramente.
          </p>
        )}

        {conditionalWarnings.length > 0 && (
          <div className="callout danger" role="status">
            <strong>Atenção clínica condicional</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              {conditionalWarnings.map(warning => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        <dl className="grid-2 small">
          <div>
            <dt>Duração de referência</dt>
            <dd>{exercise.durationMinutes} min</dd>
          </div>
          <div>
            <dt>Séries</dt>
            <dd>{exercise.suggestedSets}</dd>
          </div>
          <div>
            <dt>Repetições</dt>
            <dd>{exercise.suggestedReps}</dd>
          </div>
          <div>
            <dt>Intensidade</dt>
            <dd>{exercise.difficultyLevel}</dd>
          </div>
        </dl>

        <section className="stack" style={{ gap: 8 }}>
          <h3>Objetivo e benefícios</h3>
          <p className="small muted">{exercise.objective}</p>
          <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>
            {exercise.benefits.map(benefit => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </section>

        <section className="stack" style={{ gap: 6 }}>
          <h3>Estruturas envolvidas</h3>
          <p className="small muted">{exercise.targetAreas.join(' · ')}</p>
        </section>

        <section className="stack" style={{ gap: 6 }}>
          <h3>Posição inicial</h3>
          <p className="small muted">{exercise.startingPosition}</p>
        </section>

        <div className="card soft" aria-live="polite">
          <p className="eyebrow">
            Passo {step + 1} de {instructions.length}
          </p>
          <p style={{ marginTop: 12 }}>{instructions[step]}</p>
        </div>

        <div className="split">
          <button
            type="button"
            className="secondary"
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
          >
            <ArrowLeft size={18} /> Anterior
          </button>
          <button
            type="button"
            className="secondary"
            disabled={step === instructions.length - 1}
            onClick={() => setStep(step + 1)}
          >
            Seguinte <ArrowRight size={18} />
          </button>
        </div>

        <details>
          <summary>Ver todos os passos numerados</summary>
          <ol className="small muted" style={{ margin: '8px 0 0', paddingLeft: 20 }}>
            {instructions.map((instruction, index) => (
              <li key={index} style={{ marginBottom: 6 }}>
                {instruction}
              </li>
            ))}
          </ol>
        </details>

        <div>
          <h3>Respiração recomendada</h3>
          <p className="muted small" style={{ marginTop: 8 }}>
            {exercise.breathingFocus}
          </p>
        </div>

        <p className="callout danger">{exercise.safetyCaution}</p>

        {exercise.specificContraindications.length > 0 && (
          <div className="callout neutral">
            <strong>Quando evitar ou interromper</strong>
            <ul className="small" style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              {exercise.specificContraindications.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {exercise.clinicalUncertaintyNote && (
          <p className="callout neutral small">
            <strong>Nota clínica:</strong> {exercise.clinicalUncertaintyNote}
          </p>
        )}

        <details>
          <summary>Recomendações, erros a evitar e adaptações</summary>
          <div className="stack small muted" style={{ gap: 12, marginTop: 8 }}>
            <div>
              <strong>Recomendações de execução</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                {exercise.executionTips.map(tip => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>Erros comuns a evitar</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                {exercise.commonErrors.map(err => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            </div>
            <div>
              <strong>Adaptações e alternativas</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                {exercise.adaptations.map(adaptation => (
                  <li key={adaptation}>{adaptation}</li>
                ))}
              </ul>
            </div>
          </div>
        </details>

        {exercise.references.length > 0 && (
          <details>
            <summary>Fontes clínicas de referência</summary>
            <ul className="small muted" style={{ margin: '8px 0 0', paddingLeft: 18 }}>
              {exercise.references.map(ref => (
                <li key={ref.url} style={{ marginBottom: 4 }}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: 'underline' }}
                  >
                    {ref.source}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        )}

        <p className="small muted">
          Os parâmetros apresentados são referências gerais para acompanhar os futuros vídeos e devem ser ajustados pela tua fisioterapeuta.
        </p>

        <button type="button" className="primary full" onClick={onClose}>
          Fechar o guia
        </button>
      </div>
    </Dialog>
  );
}
