import { ArrowLeft, ArrowRight, Calculator, ChevronRight, Shuffle } from 'lucide-react';
import { getFillInBlanksByUnit } from '../data/gcpCalculations';
import { GCP_MODULES } from '../data/gcpModules';
import { GCP_QUESTIONS } from '../data/gcpQuestions';
import { GCP_UNITS } from '../data/gcpUnits';
import { PracticeFilter, StudyProgress, UnitId } from '../types/study';

interface SyllabusViewProps {
  progress: StudyProgress;
  onBackToLanding: () => void;
  onSelectUnit: (unitId: UnitId) => void;
  onStartPractice: (filter: PracticeFilter) => void;
  onStartCalculations: (unitId: UnitId) => void;
  onOpenExam: () => void;
}

export function SyllabusView({
  progress,
  onBackToLanding,
  onSelectUnit,
  onStartPractice,
  onStartCalculations,
  onOpenExam,
}: SyllabusViewProps) {
  return (
    <div className="space-y-8">
      {/* Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Inicio
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Temario GCP
          </h1>
          <p className="text-sm text-slate-400">
            Haz clic en cualquier tema para empezar a practicar al instante.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenExam}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Shuffle className="w-4 h-4" />
          Examen 60 / {GCP_QUESTIONS.length}
        </button>
      </div>

      {/* Ultra-clean 3-Column Scannable Unit Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {GCP_UNITS.map((unit, idx) => {
          const modules = GCP_MODULES.filter((m) => unit.topicIds.includes(m.id));
          const unitQuestions = GCP_QUESTIONS.filter((q) => unit.topicIds.includes(q.topicId));
          const unitBlanks = getFillInBlanksByUnit(unit.id);

          const masteredQs = unitQuestions.filter(
            (q) => progress.answeredHistory[q.id]?.lastCorrect
          ).length;
          const solvedBlanks = unitBlanks.filter(
            (b) => progress.calculationHistory[b.id]?.solved
          ).length;
          const totalItems = unitQuestions.length + unitBlanks.length;
          const pct =
            totalItems > 0 ? Math.round(((masteredQs + solvedBlanks) / totalItems) * 100) : 0;

          return (
            <section
              key={unit.id}
              className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  className="h-[3px] w-full"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${unit.accentHex}, ${unit.secondaryHex})`,
                  }}
                  aria-hidden="true"
                />

                {/* Unit Title & Quick Progress */}
                <div className="p-5 pb-4 space-y-3 border-b border-white/[0.07]">
                  <div className="flex items-center justify-between text-xs tabular-nums">
                    <span className={`font-bold uppercase tracking-wider ${unit.accentTextClass}`}>
                      0{idx + 1} · {unit.numberLabel}
                    </span>
                    <span className="font-semibold text-slate-300">{pct}%</span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-white leading-snug">
                    {unit.title}
                  </h2>

                  <div className="h-1.5 w-full bg-white/[0.08] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: unit.accentHex }}
                    />
                  </div>
                </div>

                {/* Clickable Single-Line Topic List */}
                <div className="p-3 space-y-1">
                  {modules.map((mod) => {
                    const modQs = GCP_QUESTIONS.filter((q) => q.topicId === mod.id);
                    const modDone = modQs.filter(
                      (q) => progress.answeredHistory[q.id]?.lastCorrect
                    ).length;

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() =>
                          onStartPractice({
                            mode: 'topic',
                            topicId: mod.id,
                            title: mod.title,
                          })
                        }
                        className="w-full flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-left hover:bg-[#161D2C] transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-100 group-hover:text-white truncate">
                            {mod.title}
                          </p>
                          <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                            {modDone}/{modQs.length} dominadas
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    );
                  })}

                  {unitBlanks.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onStartCalculations(unit.id)}
                      className="w-full flex items-center justify-between gap-3 px-3 py-3 rounded-xl text-left bg-[#141A26] hover:bg-[#1B2334] border border-white/[0.06] transition-colors group mt-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Calculator className="w-4 h-4 text-[#FBBF24] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">
                            Completar espacios
                          </p>
                          <p className="text-xs text-slate-400 tabular-nums">
                            {solvedBlanks}/{unitBlanks.length} resueltos
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Clean Footer CTA */}
              <div className="p-4 pt-2 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => onSelectUnit(unit.id)}
                  style={{ backgroundColor: unit.accentHex }}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white hover:brightness-110 transition-all inline-flex items-center justify-center gap-2"
                >
                  Abrir {unit.numberLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
