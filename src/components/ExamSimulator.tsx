import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GCP_MODULES, getModuleById } from '../data/gcpModules';
import { GCP_QUESTIONS } from '../data/gcpQuestions';
import { GCP_UNITS, getUnitById } from '../data/gcpUnits';
import { ExamAttempt, Question, StudyProgress, TopicId } from '../types/study';
import { ExamScope, sampleExamQuestions } from '../utils/questionSampling';
import { MascotKiko } from './MascotKiko';

interface ExamSimulatorProps {
  progress: StudyProgress;
  onRecordExamAttempt: (attempt: ExamAttempt) => void;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
}

type ExamPreset = {
  id: string;
  label: string;
  questions: number;
  minutes: number;
  description: string;
  featured?: boolean;
};

const EXAM_PRESETS: ExamPreset[] = [
  {
    id: 'quick',
    label: 'Simulacro Exprés',
    questions: 20,
    minutes: 20,
    description: 'Muestra aleatoria rápida de 20 preguntas para calentar antes de estudiar.',
  },
  {
    id: 'official-60',
    label: 'Test Oficial · 60 Aleatorias',
    questions: 60,
    minutes: 60,
    description:
      'Extrae 60 preguntas al azar priorizando las que no salieron en tu intento anterior (20 por unidad en Banco Completo).',
    featured: true,
  },
  {
    id: 'medium',
    label: 'Simulacro Intermedio',
    questions: 40,
    minutes: 40,
    description: 'Evaluación intermedia de 40 preguntas con reloj regresivo y reporte por módulo.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getScopeLabel(scope: ExamScope): string {
  if (scope === 'all') return `Banco Completo (${GCP_QUESTIONS.length})`;
  const unit = getUnitById(scope);
  return unit.numberLabel;
}

function getScopePoolSize(scope: ExamScope): number {
  if (scope === 'all') return GCP_QUESTIONS.length;
  const unit = getUnitById(scope);
  return GCP_QUESTIONS.filter((q) => unit.topicIds.includes(q.topicId)).length;
}

export function ExamSimulator({
  progress,
  onRecordExamAttempt,
  onRecordAnswer,
}: ExamSimulatorProps) {
  const [phase, setPhase] = useState<'setup' | 'running' | 'results'>('setup');
  const [selectedScope, setSelectedScope] = useState<ExamScope>('all');
  const [selectedPreset, setSelectedPreset] = useState<ExamPreset>(EXAM_PRESETS[1]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [sampleMeta, setSampleMeta] = useState<{ poolSize: number; freshCount: number }>({
    poolSize: GCP_QUESTIONS.length,
    freshCount: 0,
  });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAtMs, setStartedAtMs] = useState(0);
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  const finishExam = useCallback(() => {
    if (questions.length === 0) return;

    let correctCount = 0;
    const topicBreakdown: Partial<Record<TopicId, { correct: number; total: number }>> = {};

    for (const q of questions) {
      const chosen = answers[q.id];
      const isRight = chosen === q.correctIndex;
      if (isRight) correctCount += 1;

      const currentTopic = topicBreakdown[q.topicId] ?? { correct: 0, total: 0 };
      topicBreakdown[q.topicId] = {
        correct: currentTopic.correct + (isRight ? 1 : 0),
        total: currentTopic.total + 1,
      };

      if (chosen !== undefined) {
        onRecordAnswer(q.id, isRight);
      }
    }

    const percentage = Math.round((correctCount / questions.length) * 100);
    const durationSeconds = Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));

    const attempt: ExamAttempt = {
      id: `exam-${Date.now()}`,
      dateIso: new Date().toISOString(),
      unitLabel: getScopeLabel(selectedScope),
      totalQuestions: questions.length,
      correctCount,
      percentage,
      durationSeconds,
      passed: percentage >= 70,
      topicBreakdown,
    };

    setLastAttempt(attempt);
    onRecordExamAttempt(attempt);
    setPhase('results');
  }, [questions, answers, startedAtMs, selectedScope, onRecordAnswer, onRecordExamAttempt]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, secondsLeft, finishExam]);

  const startExam = (preset: ExamPreset, scope: ExamScope = selectedScope) => {
    const sampled = sampleExamQuestions(GCP_QUESTIONS, preset.questions, scope);
    setSelectedPreset(preset);
    setSelectedScope(scope);
    setQuestions(sampled.questions);
    setSampleMeta({ poolSize: sampled.poolSize, freshCount: sampled.freshCount });
    setAnswers({});
    setFlaggedIds([]);
    setCurrentIndex(0);
    setSecondsLeft(preset.minutes * 60);
    setStartedAtMs(Date.now());
    setLastAttempt(null);
    setReviewFilter('all');
    setPhase('running');
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const activePoolSize = getScopePoolSize(selectedScope);

  // ======================== SETUP PHASE ========================
  if (phase === 'setup') {
    return (
      <div className="space-y-8">
        <section className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden shadow-2xl shadow-black/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-8 p-6 sm:p-10 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#EF4444] tabular-nums">
                Banco maestro de {GCP_QUESTIONS.length} preguntas · Selección aleatoria sin repetición inmediata
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Simulacro de Examen GCP
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Cada vez que inicias o repites un test, Black Rooster sortea un bloque nuevo de hasta{' '}
                <strong className="text-white">60 preguntas de nuestro banco de {GCP_QUESTIONS.length}</strong>, priorizando preguntas que no salieron en tu intento anterior.
              </p>

              {/* Scope Selector: Full 200 Bank or Specific Unit (64-68 Qs each) */}
              <div className="pt-1 space-y-2">
                <p className="text-xs font-semibold text-slate-400">
                  Elige el origen del banco para sortear las preguntas:
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedScope('all')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      selectedScope === 'all'
                        ? 'bg-[#EF4444] border-[#EF4444] text-white'
                        : 'bg-[#141A26] border-white/[0.1] text-slate-300 hover:bg-[#1B2334] hover:text-white'
                    }`}
                  >
                    Banco Completo ({GCP_QUESTIONS.length})
                  </button>
                  {GCP_UNITS.map((u) => {
                    const count = getScopePoolSize(u.id);
                    const active = selectedScope === u.id;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setSelectedScope(u.id)}
                        style={active ? { backgroundColor: u.accentHex, borderColor: u.accentHex } : undefined}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                          active
                            ? 'text-white'
                            : 'bg-[#141A26] border-white/[0.1] text-slate-300 hover:bg-[#1B2334] hover:text-white'
                        }`}
                      >
                        {u.numberLabel} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-gradient-to-br from-[#141A26] via-[#0B0E16] to-[#1A0D12] border-t lg:border-t-0 lg:border-l border-white/[0.08] p-6 flex flex-col items-center justify-center gap-3">
              <MascotKiko
                mood="hero"
                unitId={selectedScope === 'all' ? 'unit-2' : selectedScope}
                size="lg"
              />
              <p className="text-xs font-semibold text-slate-300 text-center tabular-nums">
                Sorteo activo: {getScopeLabel(selectedScope)} · {activePoolSize} disponibles
              </p>
            </div>
          </div>
        </section>

        {/* Preset Selection Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EXAM_PRESETS.map((preset, index) => {
            const topColors = ['bg-[#3B82F6]', 'bg-[#EF4444]', 'bg-[#F59E0B]'];
            const isFeatured = Boolean(preset.featured);
            const actualCount = Math.min(preset.questions, activePoolSize);

            return (
              <div
                key={preset.id}
                className={`bg-[#0F131C] rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors ${
                  isFeatured
                    ? 'border-[#EF4444]/45 shadow-lg shadow-[#EF4444]/10'
                    : 'border-white/[0.09] hover:border-white/20'
                }`}
              >
                <div className={`h-1.5 w-full ${topColors[index]}`} aria-hidden="true" />
                <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-400 tabular-nums">
                      {actualCount} aleatorias de {activePoolSize} · {preset.minutes} min
                    </p>
                    <h2 className="font-display text-xl font-bold text-white">
                      {preset.label}
                    </h2>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {preset.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => startExam(preset, selectedScope)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                      isFeatured
                        ? 'text-white bg-[#EF4444] hover:bg-[#DC2626]'
                        : 'text-white bg-[#171E2E] border border-white/[0.1] hover:bg-[#EF4444] hover:border-[#EF4444]'
                    }`}
                  >
                    {isFeatured ? <Shuffle className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isFeatured ? `Sortear ${actualCount} de ${activePoolSize}` : 'Comenzar simulacro'}
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* Exam Attempt History */}
        {progress.examHistory.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">
              Historial de simulacros
            </h2>
            <div className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-[#121723] text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="py-3.5 px-5">Fecha</th>
                    <th className="py-3.5 px-5">Banco</th>
                    <th className="py-3.5 px-5">Resultado</th>
                    <th className="py-3.5 px-5">Aciertos</th>
                    <th className="py-3.5 px-5">Duración</th>
                    <th className="py-3.5 px-5">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm tabular-nums">
                  {progress.examHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-[#151B28]/60 transition-colors">
                      <td className="py-3.5 px-5 text-slate-400">
                        {new Date(item.dateIso).toLocaleDateString('es-MX', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="py-3.5 px-5 text-slate-300 font-medium">
                        {item.unitLabel ?? 'Banco Completo'}
                      </td>
                      <td className="py-3.5 px-5 font-display font-bold text-white">
                        {item.percentage}%
                      </td>
                      <td className="py-3.5 px-5 text-slate-300">
                        {item.correctCount} / {item.totalQuestions}
                      </td>
                      <td className="py-3.5 px-5 text-slate-400">
                        {formatClock(item.durationSeconds)}
                      </td>
                      <td className="py-3.5 px-5">
                        {item.passed ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#34D399]">
                            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                            Aprobado
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F87171]">
                            <XCircle className="w-4 h-4 text-[#EF4444]" />
                            Por reforzar
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  // ======================== RUNNING PHASE ========================
  if (phase === 'running') {
    const currentQ = questions[currentIndex];
    const mod = getModuleById(currentQ.topicId);
    const isFlagged = flaggedIds.includes(currentQ.id);
    const isLowTime = secondsLeft <= 120;

    return (
      <div className="space-y-6">
        {/* Top Exam Status Bar */}
        <div className="bg-[#0F131C] rounded-2xl border border-white/[0.09] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 tabular-nums">
              {selectedPreset.label} · {getScopeLabel(selectedScope)} · Sorteo aleatorio de {sampleMeta.poolSize} ({sampleMeta.freshCount} nuevas)
            </p>
            <p className="font-display text-lg font-bold text-white tabular-nums mt-0.5">
              Pregunta {currentIndex + 1} de {questions.length} · {answeredCount} respondidas
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-base font-bold tabular-nums border ${
                isLowTime
                  ? 'bg-[#EF4444]/15 border-[#EF4444] text-[#FCA5A5]'
                  : 'bg-[#151B28] border-white/[0.1] text-white'
              }`}
              aria-live="polite"
            >
              <Clock className="w-4 h-4" />
              {formatClock(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={finishExam}
              className="px-4 py-2 text-sm font-bold text-slate-950 bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Finalizar y calificar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Stage */}
          <div className="lg:col-span-8 bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden">
            <div className={`h-1.5 w-full ${mod.accentBgClass}`} aria-hidden="true" />
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-slate-400">
                  <span className={`font-semibold ${mod.accentTextClass}`}>{mod.title}</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>Nivel {currentQ.difficulty}</span>
                </p>

                <button
                  type="button"
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                    isFlagged
                      ? 'bg-[#F59E0B]/15 text-[#FCD34D] border-[#F59E0B]/50'
                      : 'text-slate-300 bg-[#151B28] hover:bg-[#1D2433] border-white/[0.09]'
                  }`}
                >
                  <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-[#F59E0B]' : ''}`} />
                  {isFlagged ? 'Marcada para revisar' : 'Marcar para revisar'}
                </button>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug whitespace-pre-line">
                {currentQ.prompt}
              </h2>

              {currentQ.codeSnippet && (
                <pre className="p-4 rounded-xl bg-[#080A0F] border border-white/[0.08] text-[#93C5FD] text-xs sm:text-sm font-mono overflow-x-auto">
                  <code>{currentQ.codeSnippet}</code>
                </pre>
              )}

              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const selected = answers[currentQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQ.id]: idx,
                        }))
                      }
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 ${
                        selected
                          ? 'bg-[#EF4444]/15 border-[#EF4444] text-white font-medium'
                          : 'bg-[#121723] border-white/[0.08] hover:border-white/25 hover:bg-[#161D2C] text-slate-200'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                          selected
                            ? 'bg-[#EF4444] text-white'
                            : 'bg-[#1B2233] text-slate-300'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="flex-1 text-sm sm:text-base leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-200 bg-[#151B28] border border-white/[0.08] hover:bg-[#1D2433] disabled:opacity-40 rounded-xl transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Anterior
                </button>

                {currentIndex + 1 < questions.length ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex((i) => i + 1)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
                  >
                    Siguiente
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishExam}
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-bold text-slate-950 bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors"
                  >
                    Entregar examen
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Navigator Grid */}
          <aside className="lg:col-span-4 bg-[#0F131C] rounded-2xl border border-white/[0.09] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-white">
                Mapa de preguntas
              </h3>
              <span className="text-xs text-slate-400 tabular-nums">
                {answeredCount}/{questions.length}
              </span>
            </div>

            <div className="grid grid-cols-6 gap-1.5 max-h-[380px] overflow-y-auto pr-1">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[q.id] !== undefined;
                const flagged = flaggedIds.includes(q.id);

                let btnClass =
                  'bg-[#151B28] text-slate-400 hover:bg-[#1D2433] hover:text-white border-white/[0.07]';
                if (isCurrent) {
                  btnClass = 'bg-[#EF4444] text-white border-[#EF4444] font-bold';
                } else if (flagged) {
                  btnClass = 'bg-[#F59E0B]/20 text-[#FCD34D] border-[#F59E0B]/60 font-semibold';
                } else if (isAnswered) {
                  btnClass = 'bg-[#10B981]/20 text-[#34D399] border-[#10B981]/45 font-semibold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-lg border text-xs tabular-nums transition-colors ${btnClass}`}
                    aria-label={`Ir a pregunta ${idx + 1}${flagged ? ' (marcada)' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/[0.08] text-xs text-slate-400 space-y-1">
              <p>Carmesí: actual · Verde: respondida · Ámbar: marcada</p>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ======================== RESULTS PHASE ========================
  const attempt = lastAttempt!;
  const reviewQuestions =
    reviewFilter === 'wrong'
      ? questions.filter((q) => answers[q.id] !== q.correctIndex)
      : questions;

  return (
    <div className="space-y-8 animate-gentle-pop">
      {/* Results Banner */}
      <section className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden shadow-2xl shadow-black/30">
        <div
          className={`h-1.5 w-full ${attempt.passed ? 'bg-[#10B981]' : 'bg-[#EF4444]'}`}
          aria-hidden="true"
        />
        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex justify-center">
            <MascotKiko mood={attempt.passed ? 'celebrate' : 'encourage'} size="xl" />
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="space-y-2">
              <p
                className={`text-xs font-bold uppercase tracking-wider ${
                  attempt.passed ? 'text-[#34D399]' : 'text-[#F87171]'
                }`}
              >
                {attempt.passed
                  ? 'Simulacro aprobado · Listo para el examen real'
                  : 'Por debajo del 70% · Refuerza los dominios señalados'}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tabular-nums tracking-tight">
                {attempt.percentage}% de calificación
              </h1>
              <p className="text-base text-slate-300 tabular-nums">
                Respondiste correctamente <strong className="text-white">{attempt.correctCount}</strong> de{' '}
                <strong className="text-white">{attempt.totalQuestions}</strong> preguntas ({attempt.unitLabel}) en{' '}
                <strong className="text-white">{formatClock(attempt.durationSeconds)}</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => startExam(selectedPreset, selectedScope)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
              >
                <Shuffle className="w-4 h-4" />
                Sortear otro test nuevo ({Math.min(selectedPreset.questions, activePoolSize)} de {activePoolSize})
              </button>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-200 bg-[#151B28] border border-white/[0.1] hover:bg-[#1D2433] rounded-xl transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Cambiar modalidad
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Domain Breakdown */}
      <section className="bg-[#0F131C] rounded-2xl border border-white/[0.09] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-2xl font-bold text-white">
          Desempeño por módulo de GCP
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GCP_MODULES.map((mod) => {
            const stat = attempt.topicBreakdown[mod.id];
            if (!stat) return null;
            const pct = Math.round((stat.correct / stat.total) * 100);
            return (
              <div
                key={mod.id}
                className="p-4 rounded-xl bg-[#121723] border border-white/[0.08] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-sm text-white">
                    {mod.shortTitle}
                  </span>
                  <span className="text-sm font-bold text-slate-200 tabular-nums">
                    {stat.correct}/{stat.total} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-white/[0.08] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${mod.barClass}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Answer Review */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Revisión de respuestas
          </h2>
          <div className="flex items-center gap-1 p-1 bg-[#0F131C] border border-white/[0.08] rounded-xl">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                reviewFilter === 'all'
                  ? 'bg-[#EF4444] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Todas ({questions.length})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('wrong')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                reviewFilter === 'wrong'
                  ? 'bg-[#EF4444] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Solo falladas ({questions.length - attempt.correctCount})
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {reviewQuestions.map((q, idx) => {
            const chosen = answers[q.id];
            const isRight = chosen === q.correctIndex;
            const mod = getModuleById(q.topicId);

            return (
              <article
                key={q.id}
                className="bg-[#0F131C] rounded-2xl border border-white/[0.09] p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className={`font-semibold ${mod.accentTextClass}`}>
                    {mod.title} · {q.serviceRef}
                  </span>
                  {isRight ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[#34D399]">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                      Correcta
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-[#F87171]">
                      <XCircle className="w-4 h-4 text-[#EF4444]" />
                      {chosen === undefined ? 'Sin responder' : 'Incorrecta'}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-white whitespace-pre-line">
                  {idx + 1}. {q.prompt}
                </h3>

                <div className="text-sm space-y-1.5">
                  {chosen !== undefined && !isRight && (
                    <p className="text-[#FCA5A5]">
                      <strong>Tu respuesta:</strong> {OPTION_LETTERS[chosen]}. {q.options[chosen]}
                    </p>
                  )}
                  <p className="text-[#34D399]">
                    <strong>Respuesta correcta:</strong> {OPTION_LETTERS[q.correctIndex]}.{' '}
                    {q.options[q.correctIndex]}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed pt-2.5 border-t border-white/[0.07]">
                  {q.explanation}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
