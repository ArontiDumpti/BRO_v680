import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Eye,
  Lightbulb,
  ListChecks,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Fragment, useState } from 'react';
import { getFillInBlanksByUnit } from '../data/gcpCalculations';
import { getUnitById } from '../data/gcpUnits';
import {
  CalculationBlank,
  CalculationExercise,
  ExerciseCategory,
  MascotMood,
  StudyProgress,
  UnitId,
} from '../types/study';
import { MascotKiko } from './MascotKiko';

interface CalculationPracticeProps {
  unitId: UnitId;
  progress: StudyProgress;
  onRecordCalculation: (exerciseId: string, isCorrect: boolean) => void;
  onExit: () => void;
}

type CategoryFilter = 'all' | ExerciseCategory;
type ViewMode = 'guided' | 'worksheet';

function normalizeText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^(el|la|los|las|un|una)\s+/i, '');
}

function parseUserNumber(raw: string): number | null {
  const trimmed = raw.trim().replace(/\s+/g, '');
  if (!trimmed) return null;
  const normalized = /^\d{1,3}(,\d{3})+$/.test(trimmed)
    ? trimmed.replace(/,/g, '')
    : trimmed.replace(/,/g, '.');
  const num = Number(normalized);
  return Number.isFinite(num) ? num : null;
}

function matchesSingleBlank(raw: string, blank: CalculationBlank): boolean {
  if (blank.kind === 'number') {
    const parsed = parseUserNumber(raw);
    if (parsed === null || blank.answer === undefined) return false;
    return Math.abs(parsed - blank.answer) <= (blank.tolerance ?? 0.01);
  }
  const normalizedInput = normalizeText(raw);
  if (!normalizedInput) return false;
  const accepted = (blank.acceptedAnswers ?? [blank.displayAnswer]).map(normalizeText);
  return accepted.includes(normalizedInput);
}

function evaluateExercise(
  ex: CalculationExercise,
  exInputs: Record<string, string>
): boolean[] {
  if (!ex.unorderedTextBlanks) {
    return ex.blanks.map((b) => matchesSingleBlank(exInputs[b.id] ?? '', b));
  }

  const usedTargetIdx = new Set<number>();
  return ex.blanks.map((inputBlank) => {
    const raw = exInputs[inputBlank.id] ?? '';
    for (let i = 0; i < ex.blanks.length; i++) {
      if (usedTargetIdx.has(i)) continue;
      if (matchesSingleBlank(raw, ex.blanks[i])) {
        usedTargetIdx.add(i);
        return true;
      }
    }
    return false;
  });
}

export function CalculationPractice({
  unitId,
  progress,
  onRecordCalculation,
  onExit,
}: CalculationPracticeProps) {
  const unit = getUnitById(unitId);
  const allUnitExercises = getFillInBlanksByUnit(unitId);

  const [viewMode, setViewMode] = useState<ViewMode>('guided');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputs, setInputs] = useState<Record<string, Record<string, string>>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [showHintIds, setShowHintIds] = useState<Record<string, boolean>>({});

  const categories = Array.from(new Set(allUnitExercises.map((ex) => ex.category)));

  const exercises =
    categoryFilter === 'all'
      ? allUnitExercises
      : allUnitExercises.filter((ex) => ex.category === categoryFilter);

  const safeIndex = exercises.length > 0 ? Math.min(currentIndex, exercises.length - 1) : 0;
  const activeExercise = exercises[safeIndex];

  const solvedCount = allUnitExercises.filter(
    (ex) => progress.calculationHistory[ex.id]?.solved
  ).length;

  const updateBlankValue = (exerciseId: string, blankId: string, value: string) => {
    setInputs((prev) => ({
      ...prev,
      [exerciseId]: {
        ...(prev[exerciseId] ?? {}),
        [blankId]: value,
      },
    }));
    if (checkedIds[exerciseId]) {
      setCheckedIds((prev) => ({ ...prev, [exerciseId]: false }));
    }
  };

  const checkExercise = (exercise: CalculationExercise) => {
    const exInputs = inputs[exercise.id] ?? {};
    const results = evaluateExercise(exercise, exInputs);
    const allCorrect = results.every(Boolean);
    setCheckedIds((prev) => ({ ...prev, [exercise.id]: true }));
    onRecordCalculation(exercise.id, allCorrect);
  };

  const revealAnswer = (exercise: CalculationExercise) => {
    const filled: Record<string, string> = {};
    for (const b of exercise.blanks) {
      filled[b.id] = b.displayAnswer;
    }
    setInputs((prev) => ({ ...prev, [exercise.id]: filled }));
    setCheckedIds((prev) => ({ ...prev, [exercise.id]: true }));
  };

  const resetExercise = (exerciseId: string) => {
    setInputs((prev) => ({ ...prev, [exerciseId]: {} }));
    setCheckedIds((prev) => ({ ...prev, [exerciseId]: false }));
    setShowHintIds((prev) => ({ ...prev, [exerciseId]: false }));
  };

  const checkAllWorksheet = () => {
    for (const ex of exercises) {
      checkExercise(ex);
    }
  };

  const renderExerciseCard = (ex: CalculationExercise, displayNum: number) => {
    const exInputs = inputs[ex.id] ?? {};
    const isChecked = Boolean(checkedIds[ex.id]);
    const showHint = Boolean(showHintIds[ex.id]);
    const allFilled = ex.blanks.every((b) => (exInputs[b.id] ?? '').trim().length > 0);
    const blankResults = evaluateExercise(ex, exInputs);
    const allCorrect = isChecked && blankResults.every(Boolean);
    const previouslySolved = Boolean(progress.calculationHistory[ex.id]?.solved);

    return (
      <article
        key={ex.id}
        className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden"
      >
        <div
          className="h-[3px] w-full"
          style={{
            backgroundImage: `linear-gradient(90deg, ${unit.accentHex}, ${unit.secondaryHex})`,
          }}
          aria-hidden="true"
        />
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-slate-400">
              <span className={`font-bold ${unit.accentTextClass}`}>Ejercicio {displayNum}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
              <span>{ex.category}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
              <span>Nivel {ex.difficulty}</span>
            </p>
            {previouslySolved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#34D399]">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                Dominado
              </span>
            )}
          </div>

          <div className="text-lg sm:text-xl font-medium text-slate-100 leading-[2.3]">
            {ex.segments.map((segment, segIdx) => {
              const blank = ex.blanks[segIdx];
              const blankOk = blank ? blankResults[segIdx] : false;

              let inputClasses =
                'border-white/20 bg-[#080A0F] text-white placeholder:text-slate-500 focus:border-[#EF4444] focus:bg-[#0C1018]';
              if (isChecked && blank) {
                inputClasses = blankOk
                  ? 'border-[#10B981] bg-[#10B981]/15 text-[#34D399]'
                  : 'border-[#EF4444] bg-[#EF4444]/15 text-[#FCA5A5]';
              }

              return (
                <Fragment key={segIdx}>
                  <span>{segment}</span>
                  {blank && (
                    <span className="inline-flex items-center align-baseline mx-1">
                      <input
                        type="text"
                        inputMode={blank.kind === 'number' ? 'decimal' : 'text'}
                        value={exInputs[blank.id] ?? ''}
                        onChange={(e) => updateBlankValue(ex.id, blank.id, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && allFilled) {
                            e.preventDefault();
                            checkExercise(ex);
                          }
                        }}
                        placeholder={blank.placeholder ?? '______'}
                        aria-label={`Completar espacio ${segIdx + 1} (${blank.unitLabel})`}
                        className={`${
                          blank.widthClass ?? 'w-28 sm:w-32'
                        } px-3 py-1 text-center font-mono text-sm sm:text-base font-bold rounded-lg border-2 transition-colors focus:outline-none tabular-nums ${inputClasses}`}
                      />
                    </span>
                  )}
                </Fragment>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => checkExercise(ex)}
                disabled={!allFilled}
                style={{ backgroundColor: unit.accentHex }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-40 rounded-xl transition-all"
              >
                <Calculator className="w-4 h-4" />
                Comprobar respuesta
              </button>

              <button
                type="button"
                onClick={() =>
                  setShowHintIds((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#FBBF24] bg-[#F59E0B]/12 hover:bg-[#F59E0B]/20 border border-[#F59E0B]/30 rounded-xl transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                {showHint ? 'Ocultar pista' : 'Ver pista'}
              </button>

              {isChecked && !allCorrect && (
                <button
                  type="button"
                  onClick={() => revealAnswer(ex)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold text-slate-200 bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 rounded-xl transition-colors"
                >
                  <Eye className="w-4 h-4" />
                  Rellenar solución
                </button>
              )}
            </div>

            {(isChecked || Object.values(exInputs).some(Boolean)) && (
              <button
                type="button"
                onClick={() => resetExercise(ex.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Limpiar
              </button>
            )}
          </div>

          {showHint && (
            <div className="p-4 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-start gap-3 animate-gentle-pop">
              <Lightbulb className="w-5 h-5 text-[#FBBF24] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-[#FBBF24]">Pista / Fórmula recomendada</p>
                <p className="text-sm text-slate-200 mt-0.5 leading-relaxed">{ex.formulaHint}</p>
              </div>
            </div>
          )}

          {isChecked && (
            <div className="pt-4 border-t border-white/[0.08] space-y-4 animate-gentle-pop">
              <div
                className={`p-4 rounded-xl border ${
                  allCorrect
                    ? 'bg-[#10B981]/12 border-[#10B981]/35'
                    : 'bg-[#EF4444]/12 border-[#EF4444]/35'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 font-display font-bold text-base">
                  {allCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                      <span className="text-[#34D399]">Respuesta exacta</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-[#EF4444]" />
                      <span className="text-[#FCA5A5]">
                        Revisa tu respuesta · Esperado:{' '}
                        <span className="font-mono tabular-nums text-white">
                          {ex.blanks.map((b) => b.displayAnswer).join(' / ')}
                        </span>
                      </span>
                    </>
                  )}
                </div>

                <ol className="mt-3 space-y-1.5 text-sm text-slate-200 list-decimal list-inside leading-relaxed">
                  {ex.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                <strong className="text-slate-200">Tip de examen:</strong> {ex.examTip}
              </p>
            </div>
          )}
        </div>
      </article>
    );
  };

  let guidedMood: MascotMood = 'study';
  let guidedMessage =
    unitId === 'unit-1'
      ? 'Completa los términos clave de Fundamentos Cloud, VPC, Virtualización y comandos Ubuntu IaaS. No importan tildes ni mayúsculas.'
      : 'Completa los espacios (números, conceptos o comandos Linux/GCP) y presiona Comprobar. No importan tildes ni mayúsculas.';

  if (viewMode === 'guided' && activeExercise && checkedIds[activeExercise.id]) {
    const exInputs = inputs[activeExercise.id] ?? {};
    const ok = evaluateExercise(activeExercise, exInputs).every(Boolean);
    guidedMood = ok ? 'celebrate' : 'encourage';
    guidedMessage = ok
      ? `Excelente dominio en ${unit.numberLabel}. Avanza al siguiente ejercicio.`
      : 'Revisa el desarrollo paso a paso para consolidar la fórmula o el comando exacto.';
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a {unit.numberLabel}
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            {unitId === 'unit-1'
              ? 'Completar espacios: Fundamentos, Virtualización y Ubuntu IaaS'
              : 'Completar espacios: Cálculo, GCP y Linux'}
          </h1>
          <p className="text-sm text-slate-400 tabular-nums">
            {allUnitExercises.length} ejercicios tipo examen real · {solvedCount}/
            {allUnitExercises.length} dominados
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#0F131C] border border-white/10 rounded-xl self-start">
          <button
            type="button"
            onClick={() => setViewMode('guided')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'guided'
                ? 'bg-white text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Uno por uno
          </button>
          <button
            type="button"
            onClick={() => setViewMode('worksheet')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'worksheet'
                ? 'bg-white text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            Hoja completa ({exercises.length})
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            setCategoryFilter('all');
            setCurrentIndex(0);
          }}
          style={categoryFilter === 'all' ? { backgroundColor: unit.accentHex } : undefined}
          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            categoryFilter === 'all'
              ? 'text-white'
              : 'bg-[#0F131C] border border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
          }`}
        >
          Todos ({allUnitExercises.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategoryFilter(cat);
              setCurrentIndex(0);
            }}
            style={categoryFilter === cat ? { backgroundColor: unit.accentHex } : undefined}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              categoryFilter === cat
                ? 'text-white'
                : 'bg-[#0F131C] border border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {viewMode === 'guided' && activeExercise && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            {renderExerciseCard(activeExercise, safeIndex + 1)}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-200 bg-[#0F131C] border border-white/10 hover:border-white/25 disabled:opacity-35 rounded-xl transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </button>

              <span className="text-xs font-semibold text-slate-400 tabular-nums">
                {safeIndex + 1} / {exercises.length}
              </span>

              <button
                type="button"
                disabled={safeIndex + 1 >= exercises.length}
                onClick={() => setCurrentIndex((i) => Math.min(exercises.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-35 rounded-xl transition-colors"
              >
                Siguiente ejercicio
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#0F131C] rounded-2xl border border-white/[0.09] p-6 space-y-5">
            <div className="flex flex-col items-center text-center gap-4">
              <MascotKiko mood={guidedMood} size="md" />
              <div className="space-y-1.5">
                <p className="font-display text-base font-bold text-white">
                  Black Rooster · {unit.numberLabel}
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">{guidedMessage}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">Ir al ejercicio</span>
                <span className="text-slate-400 tabular-nums">
                  {exercises.filter((e) => progress.calculationHistory[e.id]?.solved).length}/
                  {exercises.length} listos
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {exercises.map((ex, idx) => {
                  const isCurrent = idx === safeIndex;
                  const solved = Boolean(progress.calculationHistory[ex.id]?.solved);
                  let cls = 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.12] border border-white/[0.06]';
                  if (isCurrent) cls = 'text-white font-bold border border-white/30';
                  else if (solved) cls = 'bg-[#10B981]/15 text-[#34D399] font-semibold border border-[#10B981]/35';

                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      style={isCurrent ? { backgroundColor: unit.accentHex } : undefined}
                      className={`h-9 rounded-lg text-xs tabular-nums transition-colors ${cls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] space-y-2 text-xs text-slate-400">
              <p className="font-bold text-white">Chuleta técnica {unit.numberLabel}</p>
              {unitId === 'unit-1' ? (
                <p className="font-mono text-[11px] bg-[#080A0F] text-[#60A5FA] p-3 rounded-xl border border-white/10 leading-relaxed">
                  CPU KVM: egrep -c &apos;(vmx|svm)&apos; /proc/cpuinfo
                  <br />
                  VMs: virsh list --all · qemu-img create
                  <br />
                  Red/FW: sudo netplan apply · sudo ufw allow 22
                  <br />
                  GCP: Org → Carpeta → Proyecto → Recurso
                </p>
              ) : (
                <p className="font-mono text-[11px] bg-[#080A0F] text-[#FBBF24] p-3 rounded-xl border border-white/10 leading-relaxed">
                  VMs = ⌊(RAM − SO_host) ÷ (App + SO_inv)⌋
                  <br />
                  Cont = ⌊(RAM − SO_host) ÷ App⌋
                  <br />
                  RPS_max = (Inst × Conc) ÷ Latencia
                  <br />
                  Error_global = e₁(1−p) + e₂·p
                  <br />
                  MySQL: 3306 · Logs: Cloud Logging
                </p>
              )}
            </div>
          </aside>
        </div>
      )}

      {viewMode === 'worksheet' && (
        <div className="space-y-5">
          <div className="bg-[#0F131C] rounded-2xl border border-white/[0.09] p-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-300">
              Completa todos los espacios directamente en la hoja y califica cada ejercicio o toda la lista.
            </p>
            <button
              type="button"
              onClick={checkAllWorksheet}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="w-4 h-4" />
              Calificar toda la hoja
            </button>
          </div>

          <div className="space-y-4">
            {exercises.map((ex, idx) => renderExerciseCard(ex, idx + 1))}
          </div>
        </div>
      )}
    </div>
  );
}
