import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getModuleById } from '../data/gcpModules';
import { GCP_QUESTIONS } from '../data/gcpQuestions';
import { getUnitById } from '../data/gcpUnits';
import { MascotMood, PracticeFilter, Question, StudyProgress } from '../types/study';
import { fisherYatesShuffle } from '../utils/questionSampling';
import { MascotKiko } from './MascotKiko';

interface PracticeSessionProps {
  filter: PracticeFilter;
  progress: StudyProgress;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

const CELEBRATE_PHRASES = [
  'Precisión quirúrgica. Ese concepto ya es tuyo para el examen.',
  'Respuesta sólida. Mantén ese ritmo de ingeniería cloud.',
  'Correcto. Dominas el criterio arquitectónico detrás de la pregunta.',
  'Excelente lectura del escenario. Continúa sumando racha.',
];

const ENCOURAGE_PHRASES = [
  'Detectar este punto ahora vale oro el día del examen. Revisa el tip clave abajo.',
  'Esta pregunta suele tener trampa sutil. Fija el criterio para no caer después.',
  'Buen intento. Analiza la explicación técnica y sigue avanzando.',
];

export function PracticeSession({
  filter,
  progress,
  onRecordAnswer,
  onToggleBookmark,
  onExit,
}: PracticeSessionProps) {
  const [sessionSeed, setSessionSeed] = useState(0);

  const sessionQuestions = useMemo<Question[]>(() => {
    void sessionSeed;
    let pool: Question[] = [];
    if (filter.mode === 'topic' && filter.topicId) {
      pool = fisherYatesShuffle(GCP_QUESTIONS.filter((q) => q.topicId === filter.topicId));
    } else if (filter.mode === 'unit' && filter.unitId) {
      const unit = getUnitById(filter.unitId);
      pool = fisherYatesShuffle(GCP_QUESTIONS.filter((q) => unit.topicIds.includes(q.topicId)));
    } else if (filter.mode === 'mistakes') {
      const unitTopicIds = filter.unitId ? getUnitById(filter.unitId).topicIds : null;
      pool = fisherYatesShuffle(
        GCP_QUESTIONS.filter((q) => {
          if (unitTopicIds && !unitTopicIds.includes(q.topicId)) return false;
          const entry = progress.answeredHistory[q.id];
          return entry && !entry.lastCorrect;
        })
      );
    } else if (filter.mode === 'bookmarks') {
      pool = GCP_QUESTIONS.filter((q) => progress.bookmarkedIds.includes(q.id));
    } else {
      const prioritized = [...GCP_QUESTIONS].sort((a, b) => {
        const aEntry = progress.answeredHistory[a.id];
        const bEntry = progress.answeredHistory[b.id];
        const aScore = !aEntry ? 0 : !aEntry.lastCorrect ? 1 : 2;
        const bScore = !bEntry ? 0 : !bEntry.lastCorrect ? 1 : 2;
        if (aScore !== bScore) return aScore - bScore;
        return Math.random() - 0.5;
      });
      pool = prioritized.slice(0, 60);
    }
    return pool;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter.mode, filter.topicId, filter.unitId, sessionSeed]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  const currentQuestion = sessionQuestions[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect =
    currentQuestion !== undefined && selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (selectedOption !== null || !currentQuestion) return;
      setSelectedOption(optionIdx);
      const correct = optionIdx === currentQuestion.correctIndex;
      if (correct) {
        setSessionCorrect((prev) => prev + 1);
      }
      onRecordAnswer(currentQuestion.id, correct);
    },
    [selectedOption, currentQuestion, onRecordAnswer]
  );

  const handleNext = useCallback(() => {
    if (!currentQuestion) return;
    if (currentIndex + 1 >= sessionQuestions.length) {
      setSessionCompleted(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  }, [currentIndex, sessionQuestions.length, currentQuestion]);

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setSessionCorrect(0);
    setSessionCompleted(false);
    setSessionSeed((s) => s + 1);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (sessionCompleted || !currentQuestion) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (!isAnswered && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) {
          e.preventDefault();
          handleSelectOption(idx);
        }
      } else if (isAnswered && (e.key === 'Enter' || e.key === 'ArrowRight')) {
        e.preventDefault();
        handleNext();
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        onToggleBookmark(currentQuestion.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sessionCompleted, currentQuestion, isAnswered, handleSelectOption, handleNext, onToggleBookmark]);

  if (sessionQuestions.length === 0) {
    return (
      <div className="bg-[#0F131C] rounded-2xl border border-white/[0.09] p-8 sm:p-12 text-center max-w-xl mx-auto space-y-5">
        <div className="flex justify-center">
          <MascotKiko mood="celebrate" size="lg" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white">
          Sin preguntas pendientes en esta lista
        </h2>
        <p className="text-sm text-slate-400">
          {filter.mode === 'mistakes'
            ? 'Ya corregiste todas las preguntas falladas en esta unidad.'
            : 'Guarda cualquier pregunta durante tu estudio para repasarla después aquí.'}
        </p>
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a la unidad
        </button>
      </div>
    );
  }

  if (sessionCompleted) {
    const scorePercent = Math.round((sessionCorrect / sessionQuestions.length) * 100);
    const passed = scorePercent >= 70;
    return (
      <div className="bg-[#0F131C] rounded-2xl border border-white/[0.09] p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-6 animate-gentle-pop">
        <div className="flex justify-center">
          <MascotKiko mood={passed ? 'celebrate' : 'encourage'} size="xl" />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#F87171]">{filter.title}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {passed ? 'Sesión completada con éxito' : 'Buen entrenamiento, sigamos afinando'}
          </h2>
          <p className="text-base text-slate-300">
            Acertaste{' '}
            <span className="font-bold text-white tabular-nums">
              {sessionCorrect} de {sessionQuestions.length}
            </span>{' '}
            preguntas ({scorePercent}%).
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-2">
          <div className="p-4 rounded-xl bg-[#10B981]/12 border border-[#10B981]/30">
            <p className="text-xs text-[#34D399] font-medium">Aciertos</p>
            <p className="font-display text-2xl font-extrabold text-[#34D399] tabular-nums mt-0.5">
              {sessionCorrect}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#EF4444]/12 border border-[#EF4444]/30">
            <p className="text-xs text-[#FCA5A5] font-medium">Por reforzar</p>
            <p className="font-display text-2xl font-extrabold text-[#FCA5A5] tabular-nums mt-0.5">
              {sessionQuestions.length - sessionCorrect}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F59E0B]/12 border border-[#F59E0B]/30">
            <p className="text-xs text-[#FBBF24] font-medium">Racha</p>
            <p className="font-display text-2xl font-extrabold text-[#FBBF24] tabular-nums mt-0.5">
              {progress.currentStreak}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Practicar de nuevo
          </button>
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-200 bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a la unidad
          </button>
        </div>
      </div>
    );
  }

  const mod = getModuleById(currentQuestion.topicId);
  const isBookmarked = progress.bookmarkedIds.includes(currentQuestion.id);
  const progressPct = Math.round(
    ((currentIndex + (isAnswered ? 1 : 0)) / sessionQuestions.length) * 100
  );

  const kikoMood: MascotMood = !isAnswered
    ? 'study'
    : isCorrect
    ? 'celebrate'
    : 'encourage';

  const kikoReactionText = !isAnswered
    ? `Analiza el enunciado con criterio técnico. Evalúa el rol exacto de ${mod.shortTitle}.`
    : isCorrect
    ? CELEBRATE_PHRASES[currentIndex % CELEBRATE_PHRASES.length]
    : ENCOURAGE_PHRASES[currentIndex % ENCOURAGE_PHRASES.length];

  return (
    <div className="space-y-6">
      {/* Top session control bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Salir
          </button>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <h1 className="font-display text-lg font-bold text-white">{filter.title}</h1>
        </div>

        <div className="flex items-center gap-4 text-sm text-slate-400 tabular-nums">
          <span>
            Pregunta <strong className="text-white">{currentIndex + 1}</strong> de{' '}
            {sessionQuestions.length}
          </span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span>
            Aciertos: <strong className="text-[#34D399]">{sessionCorrect}</strong>
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full bg-white/[0.08] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${mod.barClass}`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Two-zone Obsidian Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden">
          <div className={`h-[3px] w-full ${mod.accentBgClass}`} aria-hidden="true" />
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-400">
                <span className={`font-semibold ${mod.accentTextClass}`}>{mod.title}</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                <span>Nivel {currentQuestion.difficulty}</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                <span>{currentQuestion.serviceRef}</span>
              </p>

              <button
                type="button"
                onClick={() => onToggleBookmark(currentQuestion.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                  isBookmarked
                    ? 'bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]/40'
                    : 'text-slate-300 hover:bg-white/[0.06] border-white/10'
                }`}
                aria-pressed={isBookmarked}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#F59E0B] text-[#F59E0B]' : ''}`} />
                {isBookmarked ? 'Guardada' : 'Guardar'}
              </button>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug whitespace-pre-line">
              {currentQuestion.prompt}
            </h2>

            {currentQuestion.codeSnippet && (
              <pre className="p-4 rounded-xl bg-[#07090E] border border-white/10 text-[#FBBF24] text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
                <code>{currentQuestion.codeSnippet}</code>
              </pre>
            )}

            <div className="space-y-3" role="radiogroup" aria-label="Opciones de respuesta">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentQuestion.correctIndex;

                let stateClasses =
                  'bg-[#141A26] border-white/[0.09] hover:border-white/30 hover:bg-[#1A2233] text-slate-200';
                let letterClasses = 'bg-white/[0.07] text-slate-300';

                if (isAnswered) {
                  if (isRightOption) {
                    stateClasses =
                      'bg-[#10B981]/15 border-[#10B981] text-white font-medium';
                    letterClasses = 'bg-[#10B981] text-[#052E16]';
                  } else if (isSelected && !isRightOption) {
                    stateClasses =
                      'bg-[#EF4444]/15 border-[#EF4444] text-white font-medium';
                    letterClasses = 'bg-[#EF4444] text-white';
                  } else {
                    stateClasses = 'bg-[#0C1018] border-white/[0.05] text-slate-500 opacity-65';
                    letterClasses = 'bg-white/[0.04] text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444] ${stateClasses}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${letterClasses}`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="flex-1 text-sm sm:text-base leading-relaxed">{option}</span>
                    {isAnswered && isRightOption && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D399] shrink-0 mt-1">
                        <CheckCircle2 className="w-4 h-4" />
                        Correcta
                      </span>
                    )}
                    {isAnswered && isSelected && !isRightOption && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FCA5A5] shrink-0 mt-1">
                        <XCircle className="w-4 h-4" />
                        Tu elección
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="pt-4 border-t border-white/[0.08] space-y-4 animate-gentle-pop">
                <div
                  className={`p-4 rounded-xl border ${
                    isCorrect
                      ? 'bg-[#10B981]/12 border-[#10B981]/35'
                      : 'bg-[#EF4444]/12 border-[#EF4444]/35'
                  }`}
                >
                  <div className="flex items-center gap-2 font-display font-bold text-base">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                        <span className="text-[#34D399]">Respuesta correcta</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-[#EF4444]" />
                        <span className="text-[#FCA5A5]">
                          Respuesta incorrecta · Opción correcta:{' '}
                          {OPTION_LETTERS[currentQuestion.correctIndex]}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed mt-2">
                    {currentQuestion.explanation}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[#FBBF24] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#FBBF24]">Clave para el examen</p>
                    <p className="text-sm text-slate-200 mt-0.5 leading-relaxed">
                      {currentQuestion.examTip}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-xs text-slate-400 hidden sm:block">
                    Atajo: presiona{' '}
                    <kbd className="font-mono px-1.5 py-0.5 bg-white/[0.07] border border-white/15 rounded text-slate-200">
                      Enter
                    </kbd>{' '}
                    para continuar
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="ml-auto inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
                  >
                    {currentIndex + 1 >= sessionQuestions.length
                      ? 'Ver resultados'
                      : 'Siguiente pregunta'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Side Black Rooster Companion Panel */}
        <aside className="lg:col-span-4 bg-[#0F131C] rounded-2xl border border-white/[0.09] p-6 space-y-5">
          <div className="flex flex-col items-center text-center gap-4">
            <MascotKiko mood={kikoMood} size="lg" />
            <div className="space-y-1.5">
              <p className="font-display text-base font-bold text-white">
                Black Rooster Mentor
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">{kikoReactionText}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] space-y-2.5 text-xs text-slate-400">
            <div className="flex items-center justify-between">
              <span>Racha activa</span>
              <span className="font-bold text-[#F87171] tabular-nums">
                {progress.currentStreak} aciertos
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Mejor racha</span>
              <span className="font-bold text-[#34D399] tabular-nums">
                {progress.bestStreak} aciertos
              </span>
            </div>
            <div className="pt-2 border-t border-white/[0.06] hidden sm:block">
              <p className="text-slate-500">
                Teclado:{' '}
                <span className="font-mono text-slate-300">1–{currentQuestion.options.length}</span>{' '}
                responder · <span className="font-mono text-slate-300">B</span> guardar ·{' '}
                <span className="font-mono text-slate-300">Enter</span> siguiente
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
