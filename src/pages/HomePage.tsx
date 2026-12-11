import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, BookOpen, MessageCircle, CalendarDays, AlertTriangle } from 'lucide-react';
import { useApp } from '../store/useApp';
import { calculateStats } from '../lib/statsCalculator';
import { addDays, dateValue, formatDate } from '../lib/dates';
import { isAlarm } from '../lib/persistence';
import type { Exercise } from '../types';
import { ExerciseIllustration } from '../components/ui/ExerciseIllustration';
import { DemonstrationModal } from '../components/ui/DemonstrationModal';

interface ActiveGuideState {
  exercise: Exercise;
  conditionalWarnings: string[];
  matchedSymptoms: string[];
}

export function HomePage() {
  const { user, todayDateStr: today, workoutLogs, activePlan, getExerciseForDate, toggleCompleteWorkout, setSelectedDateStr } = useApp();
  const [activeGuide, setActiveGuide] = useState<ActiveGuideState | null>(null);
  const exercise = getExerciseForDate(today);
  const log = workoutLogs[today];
  const stats = calculateStats(workoutLogs, today);
  const recentDays = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const todayRecommendation = exercise
    ? activePlan.recommendedExercises.find(item => item.exercise.id === exercise.id)
    : undefined;

  return (
    <div className="stack">
      <header className="page-heading">
        <p className="eyebrow">{formatDate(today, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1 style={{ marginTop: 10 }}>
          Olá, {user.name.split(' ')[0]} <span className="greeting-heart" aria-hidden="true">♡</span>
        </h1>
        <p className="muted">Um momento para ti, um dia de cada vez.</p>
      </header>

      <section className="card gestation-card" aria-label="Resumo da gravidez fictícia">
        <svg className="journey-botanical" viewBox="0 0 190 210" fill="none" aria-hidden="true">
          <path d="M82 210Q100 110 155 25" stroke="#b85b72" strokeWidth="2" />
          <path d="M111 139Q58 139 53 87Q104 85 111 139ZM131 96Q123 46 169 38Q185 76 131 96ZM97 177Q37 190 25 138Q72 126 97 177Z" fill="#f5a098" />
        </svg>
        <div>
          <p className="eyebrow">A tua jornada</p>
          <h2>{user.trimester}.º trimestre</h2>
          <p className="small">
            Pequenos passos.
            <br />
            Espaço para o teu ritmo.
          </p>
        </div>
        <div className="gestation-ring">
          <strong>{user.week}</strong>
          <span className="small">semanas + {user.gestationalDays ?? 0} dias</span>
        </div>
      </section>

      {activePlan.clinicalSafetyAlert && (
        <div className="callout danger" role="status">
          <strong>Sugestões suspensas</strong>
          <p>{activePlan.clinicalSafetyAlert}</p>
          <Link to="/profile" className="text-button">
            Ver a avaliação <ArrowUpRight size={16} />
          </Link>
        </div>
      )}

      <div className="dashboard">
        <div className="stack">
          {exercise ? (
            <section className="card exercise-card">
              <div className="split">
                <p className="eyebrow">Movimento de hoje</p>
                <span className="pill">{exercise.durationMinutes} min · {exercise.difficultyLevel}</span>
              </div>
              <div className="exercise-art" style={{ marginTop: 18 }}>
                <ExerciseIllustration type={exercise.illustrationKey} />
              </div>
              <h2>{exercise.name}</h2>
              <p className="muted small">{exercise.shortDescription}</p>
              {todayRecommendation && todayRecommendation.conditionalWarnings.length > 0 && (
                <p className="callout neutral small" style={{ marginTop: 12 }}>
                  {todayRecommendation.conditionalWarnings.join(' ')}
                </p>
              )}
              <button
                className="primary full"
                onClick={() =>
                  setActiveGuide({
                    exercise,
                    conditionalWarnings: todayRecommendation?.conditionalWarnings ?? [],
                    matchedSymptoms: todayRecommendation?.matchedSymptoms ?? [],
                  })
                }
              >
                Explorar o guia ilustrado <ArrowUpRight size={18} />
              </button>
              <button
                className="text-button full completion-button"
                aria-pressed={!!log?.completed}
                disabled={!!log && isAlarm(log)}
                onClick={() => toggleCompleteWorkout(today, exercise.id)}
              >
                <Check size={18} />
                {log?.completed ? 'Desmarcar conclusão' : 'Já fiz · marcar como concluído'}
              </button>
              {log && isAlarm(log) && (
                <p className="callout danger">Há um alerta no registo de hoje. A conclusão está suspensa.</p>
              )}
            </section>
          ) : (
            <section className="card stack">
              <h2>Hoje, começa pelo teu registo</h2>
              <p className="muted">Ainda não há sugestões de exercício para esta avaliação. Podes continuar a acompanhar como te sentes.</p>
              <Link to="/calendar" className="primary" onClick={() => setSelectedDateStr(today)}>
                Registar o meu dia <CalendarDays size={18} />
              </Link>
            </section>
          )}

          {!activePlan.clinicalSafetyAlert && activePlan.recommendedExercises.length > 0 && (
            <section className="card stack">
              <div className="split">
                <h2>
                  {user.complaints.length > 0
                    ? 'Exercícios recomendados para os teus sintomas'
                    : 'Exercícios disponíveis no plano'}
                </h2>
                <span className="pill">{activePlan.recommendedExercises.length}</span>
              </div>
              <p className="small muted">{activePlan.summary}</p>
              <div className="stack" style={{ gap: 12 }}>
                {activePlan.recommendedExercises.map(item => (
                  <article
                    key={item.exercise.id}
                    className="card soft stack"
                    style={{ gap: 10, padding: 16 }}
                  >
                    <div className="split">
                      <strong>{item.exercise.name}</strong>
                      <span className="pill">{item.exercise.durationMinutes} min</span>
                    </div>
                    <p className="small muted">{item.exercise.shortDescription}</p>
                    {item.matchedSymptoms.length > 0 && (
                      <div className="cluster">
                        {item.matchedSymptoms.map(symptom => (
                          <span key={symptom} className="pill green">
                            {symptom}
                          </span>
                        ))}
                      </div>
                    )}
                    {item.conditionalWarnings.length > 0 && (
                      <p className="callout danger small">
                        {item.conditionalWarnings.join(' ')}
                      </p>
                    )}
                    <button
                      type="button"
                      className="secondary"
                      onClick={() =>
                        setActiveGuide({
                          exercise: item.exercise,
                          conditionalWarnings: item.conditionalWarnings,
                          matchedSymptoms: item.matchedSymptoms,
                        })
                      }
                    >
                      Ver instruções <ArrowUpRight size={16} />
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}

          {!activePlan.clinicalSafetyAlert &&
            (activePlan.avoidedExercises.length > 0 || activePlan.clinicalJustifications.length > 0) && (
              <section className="card stack">
                <div className="cluster">
                  <AlertTriangle size={20} color="#913b39" />
                  <h2>Exercícios a evitar ou adaptar</h2>
                </div>
                {activePlan.avoidedExercises.length > 0 && (
                  <div className="stack" style={{ gap: 10 }}>
                    {activePlan.avoidedExercises.map(item => (
                      <div key={item.exerciseId ?? item.name} className="callout danger small">
                        <strong>{item.name}</strong>
                        {item.conditions.length > 0 && (
                          <span> · {item.conditions.join('; ')}</span>
                        )}
                        <p className="small" style={{ marginTop: 4 }}>
                          Sintoma(s): {item.symptoms.join(', ')}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                {activePlan.clinicalJustifications.length > 0 && (
                  <details>
                    <summary>Ver justificação clínica</summary>
                    <div className="stack small muted" style={{ gap: 10, marginTop: 8 }}>
                      {activePlan.clinicalJustifications.map(item => (
                        <div key={item.symptom}>
                          <strong>{item.symptom}</strong>
                          <p style={{ marginTop: 4 }}>{item.justification}</p>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </section>
            )}
        </div>

        <div className="stack">
          <section className="card">
            <div className="split section-title">
              <h2>Os últimos 7 dias</h2>
              <Link to="/stats" className="text-button">
                Ver evolução
              </Link>
            </div>
            <div className="week-row">
              {recentDays.map(day => (
                <Link
                  key={day}
                  className="week-day"
                  to="/calendar"
                  onClick={() => setSelectedDateStr(day)}
                  aria-label={formatDate(day) + (workoutLogs[day]?.completed ? ', exercício concluído' : '')}
                >
                  <span>{formatDate(day, { weekday: 'short' }).slice(0, 3)}</span>
                  <span
                    className={
                      'day-dot' +
                      (workoutLogs[day]?.completed ? ' done' : '') +
                      (day === today ? ' today' : '')
                    }
                  >
                    {workoutLogs[day]?.completed ? <Check size={16} /> : dateValue(day).getUTCDate()}
                  </span>
                </Link>
              ))}
            </div>
            <p className="muted small" style={{ marginTop: 20 }}>
              {stats.weeklyCompleted} dias com exercício concluído · {stats.streak} dias de sequência.
            </p>
          </section>

          <section className="card sage stack">
            <div className="split">
              <h2>Como te sentes hoje?</h2>
              <CalendarDays size={22} />
            </div>
            <p>O teu conforto também merece atenção. Guarda sintomas, esforço e uma pequena nota.</p>
            <Link to="/calendar" className="secondary" onClick={() => setSelectedDateStr(today)}>
              Fazer o registo diário
            </Link>
          </section>

          <section className="card stack">
            <span className="icon-well">
              <BookOpen size={24} />
            </span>
            <h2>Conhecer, com calma</h2>
            <p className="muted small">Uma biblioteca em preparação para as tuas perguntas e descobertas.</p>
            <Link to="/articles" className="text-button">
              Explorar a biblioteca <ArrowUpRight size={16} />
            </Link>
          </section>

          <Link to="/community" className="card split">
            <div>
              <h3>Um espaço de partilha</h3>
              <p className="small muted">Histórias e conversas fictícias</p>
            </div>
            <MessageCircle size={24} />
          </Link>
        </div>
      </div>

      <DemonstrationModal
        exercise={activeGuide?.exercise ?? null}
        isOpen={!!activeGuide}
        onClose={() => setActiveGuide(null)}
        conditionalWarnings={activeGuide?.conditionalWarnings}
        matchedSymptoms={activeGuide?.matchedSymptoms}
      />
    </div>
  );
}
