import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  RotateCcw,
  Target,
} from 'lucide-react';
import { getFillInBlanksByUnit } from '../data/gcpCalculations';
import { GCP_FLASHCARDS } from '../data/gcpFlashcards';
import { GCP_MODULES } from '../data/gcpModules';
import { GCP_QUESTIONS } from '../data/gcpQuestions';
import { getUnitById } from '../data/gcpUnits';
import { PracticeFilter, StudyProgress, UnitId } from '../types/study';
import { ROOSTER_UNIT_ART } from './MascotKiko';

interface UnitWorkspaceProps {
  unitId: UnitId;
  progress: StudyProgress;
  onBackToLanding: () => void;
  onStartPractice: (filter: PracticeFilter) => void;
  onStartCalculations: (unitId: UnitId) => void;
  onOpenFlashcards: (unitId: UnitId) => void;
  onOpenExam: () => void;
  onRequestReset: () => void;
}

export function UnitWorkspace({
  unitId,
  progress,
  onBackToLanding,
  onStartPractice,
  onStartCalculations,
  onOpenFlashcards,
  onOpenExam,
  onRequestReset,
}: UnitWorkspaceProps) {
  const unit = getUnitById(unitId);
  const unitModules = GCP_MODULES.filter((m) => unit.topicIds.includes(m.id));
  const unitQuestions = GCP_QUESTIONS.filter((q) => unit.topicIds.includes(q.topicId));
  const unitFlashcards = GCP_FLASHCARDS.filter((f) => unit.topicIds.includes(f.topicId));
  const unitFillBlanks = getFillInBlanksByUnit(unitId);
  const unitArt = ROOSTER_UNIT_ART[unitId];

  const masteredQuestions = unitQuestions.filter(
    (q) => progress.answeredHistory[q.id]?.lastCorrect
  ).length;
  const mistakeQuestions = unitQuestions.filter((q) => {
    const entry = progress.answeredHistory[q.id];
    return entry && !entry.lastCorrect;
  }).length;
  const knownCards = unitFlashcards.filter((f) =>
    progress.knownFlashcards.includes(f.id)
  ).length;

  const solvedCalcs = unitFillBlanks.filter(
    (c) => progress.calculationHistory[c.id]?.solved
  ).length;
  const totalCalcs = unitFillBlanks.length;

  const totalItems = unitQuestions.length + totalCalcs;
  const completedItems = masteredQuestions + solvedCalcs;
  const masteryPct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToLanding}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a las 3 unidades
        </button>

        <span className="text-xs font-medium text-slate-400 tabular-nums">
          {totalItems} ejercicios totales · Avance de {unit.numberLabel}:{' '}
          <strong className="text-white">{masteryPct}%</strong>
        </span>
      </div>

      {/* Hero Split Command Panel */}
      <section className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden">
        <div
          className="h-[3px] w-full"
          style={{
            backgroundImage: `linear-gradient(90deg, ${unit.accentHex}, ${unit.secondaryHex})`,
          }}
          aria-hidden="true"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <p className={`text-xs font-bold tracking-wide ${unit.accentTextClass}`}>
                {unit.numberLabel} · Black Rooster GCP · {totalItems} ejercicios
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {unit.title}
              </h1>
              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                {unit.description}
              </p>
            </div>

            <div className="space-y-5">
              {/* Progress bar */}
              <div className="space-y-1.5 max-w-md">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span className="text-slate-400">Dominio global de la unidad</span>
                  <span className="font-semibold text-white">
                    {completedItems} / {totalItems} ({masteryPct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-white/[0.08] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${masteryPct}%`, backgroundColor: unit.accentHex }}
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3">
                {totalCalcs > 0 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onStartCalculations(unit.id)}
                      style={{ backgroundColor: unit.accentHex }}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 rounded-xl transition-all whitespace-nowrap shrink-0"
                    >
                      <Calculator className="w-4 h-4" />
                      Completar espacios ({totalCalcs})
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onStartPractice({
                          mode: 'unit',
                          unitId: unit.id,
                          title: `${unit.numberLabel} · Opción múltiple`,
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#171E2E] hover:bg-[#1F293D] border border-white/15 rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      Opción múltiple ({unitQuestions.length})
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onStartPractice({
                        mode: 'unit',
                        unitId: unit.id,
                        title: `${unit.numberLabel} · ${unit.title}`,
                      })
                    }
                    style={{ backgroundColor: unit.accentHex }}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 rounded-xl transition-all whitespace-nowrap shrink-0"
                  >
                    Practicar {unit.numberLabel} ({unitQuestions.length} preguntas)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                {unitFlashcards.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onOpenFlashcards(unit.id)}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-200 bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-4 h-4" />
                    Tarjetas ({knownCards}/{unitFlashcards.length})
                  </button>
                )}

                {mistakeQuestions > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      onStartPractice({
                        mode: 'mistakes',
                        unitId: unit.id,
                        title: `${unit.numberLabel} · Repaso de fallos`,
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#FCA5A5] bg-[#EF4444]/15 hover:bg-[#EF4444]/25 border border-[#EF4444]/35 rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <Target className="w-4 h-4" />
                    Reforzar fallos ({mistakeQuestions})
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right full-bleed Black Rooster portrait */}
          <div className="lg:col-span-4 relative min-h-[260px] lg:min-h-0 border-t lg:border-t-0 lg:border-l border-white/[0.08] overflow-hidden bg-[#080A0F]">
            <img
              src={unitArt.src}
              alt={unitArt.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-transparent to-transparent" />
            <div className="absolute bottom-4 inset-x-4 text-xs text-slate-200 bg-[#080A0F]/85 backdrop-blur-sm border border-white/10 rounded-xl px-3.5 py-2.5">
              <span className="font-semibold text-white">Racha actual:</span>{' '}
              <span className="font-mono font-bold text-[#F59E0B] tabular-nums">
                {progress.currentStreak}
              </span>{' '}
              <span className="text-slate-500 mx-1">·</span>
              <span className="font-semibold text-white">Mejor:</span>{' '}
              <span className="font-mono font-bold text-[#10B981] tabular-nums">
                {progress.bestStreak}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Fill-in-the-Blank Spotlight Card */}
      {totalCalcs > 0 && (
        <section className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden">
          <div
            className="h-[2px] w-full"
            style={{
              backgroundImage: `linear-gradient(90deg, ${unit.accentHex}, ${unit.secondaryHex})`,
            }}
            aria-hidden="true"
          />
          <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className={`text-xs font-bold tabular-nums ${unit.accentTextClass}`}>
                Ejercicios tipo examen real · {solvedCalcs} de {totalCalcs} resueltos
              </p>
              <h2 className="font-display text-2xl font-bold text-white">
                Taller de Completar Espacios ({totalCalcs} ejercicios prácticos)
              </h2>
              {unitId === 'unit-1' ? (
                <>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Entrena las preguntas de completación real de Primera Unidad: Autoescalado, VPC Network Peering, Hipervisor, IaaS, regiones/zonas, proyectos y comandos Linux Ubuntu para crear una IaaS (KVM, apt, virsh, systemctl, qemu-img, ufw, lsblk y netplan).
                  </p>
                  <p className="text-xs font-semibold text-slate-400">
                    Fundamentos Cloud y GCP · Virtualización y VPC · Comandos Linux Ubuntu IaaS
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Entrena los cálculos de densidad RAM VM/contenedor, capacidad Cloud Run y traffic splitting junto a las preguntas de completación real de examen (estrategias 6R, capas App Engine, atomicidad Bigtable, Docker Daemon, Kubernetes Service/kube-scheduler y Linux).
                  </p>
                  <p className="text-xs font-semibold text-slate-400">
                    Cálculo VM, Cloud Run y Traffic · Arquitectura GCP y Migración · Docker, Kubernetes y Linux
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onStartCalculations(unit.id)}
                style={{ backgroundColor: unit.accentHex }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 rounded-xl transition-all whitespace-nowrap"
              >
                <Calculator className="w-4 h-4" />
                Abrir los {totalCalcs} ejercicios
              </button>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                  style={{ width: `${Math.round((solvedCalcs / totalCalcs) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Unit Sub-Modules Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Bloques temáticos de {unit.numberLabel} ({unitQuestions.length} preguntas de opción múltiple)
          </h2>
          <button
            type="button"
            onClick={onOpenExam}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F87171] hover:text-white transition-colors"
          >
            <ClipboardCheck className="w-4 h-4" />
            Simulacro 60 aleatorias (de {GCP_QUESTIONS.length})
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {unitModules.map((mod) => {
            const modQuestions = GCP_QUESTIONS.filter((q) => q.topicId === mod.id);
            const modMastered = modQuestions.filter(
              (q) => progress.answeredHistory[q.id]?.lastCorrect
            ).length;
            const modPct = Math.round((modMastered / modQuestions.length) * 100);

            return (
              <article
                key={mod.id}
                className="bg-[#0F131C] rounded-2xl border border-white/[0.08] hover:border-white/20 transition-colors overflow-hidden flex flex-col justify-between"
              >
                <div className={`h-[3px] w-full ${mod.accentBgClass}`} aria-hidden="true" />
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs font-semibold text-slate-400 tabular-nums">
                      Bloque {mod.order} · {modQuestions.length} preguntas
                    </p>
                    <h3 className="font-display text-xl font-bold text-white mt-1.5">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">{mod.summary}</p>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs text-slate-500">{mod.services.join(' · ')}</p>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs tabular-nums">
                        <span className="text-slate-400 font-medium">Dominio</span>
                        <span className="font-bold text-slate-200">
                          {modMastered}/{modQuestions.length} ({modPct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-white/[0.08] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${mod.barClass}`}
                          style={{ width: `${modPct}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onStartPractice({
                          mode: 'topic',
                          topicId: mod.id,
                          title: `${mod.order}. ${mod.title}`,
                        })
                      }
                      className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 border ${mod.accentSoftClass} ${mod.accentTextClass} ${mod.accentBorderClass} hover:brightness-125`}
                    >
                      Practicar bloque
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quiet local progress reset footer */}
      <section className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
        <p>Progreso guardado automáticamente en tu navegador · Listo para Vercel.</p>
        <button
          type="button"
          onClick={onRequestReset}
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#F87171] font-medium transition-colors self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reiniciar progreso
        </button>
      </section>
    </div>
  );
}
