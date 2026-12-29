import { ArrowRight, Calculator, Cloud, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { getFillInBlanksByUnit } from '../data/gcpCalculations';
import { GCP_QUESTIONS } from '../data/gcpQuestions';
import { GCP_UNITS } from '../data/gcpUnits';
import { StudyProgress, StudyUnit, UnitId } from '../types/study';
import { ROOSTER_UNIT_ART } from './MascotKiko';

interface LandingUnitsProps {
  progress: StudyProgress;
  onSelectUnit: (unitId: UnitId) => void;
}

const UNIT_ICONS: Record<UnitId, typeof ShieldCheck> = {
  'unit-1': ShieldCheck,
  'unit-2': Calculator,
  'unit-3': Cloud,
};

function computeUnitStats(unit: StudyUnit, progress: StudyProgress) {
  const unitQuestions = GCP_QUESTIONS.filter((q) => unit.topicIds.includes(q.topicId));
  const masteredQuestions = unitQuestions.filter(
    (q) => progress.answeredHistory[q.id]?.lastCorrect
  ).length;

  const unitCalcs = getFillInBlanksByUnit(unit.id);
  const solvedCalcs = unitCalcs.filter(
    (c) => progress.calculationHistory[c.id]?.solved
  ).length;

  const totalItems = unitQuestions.length + unitCalcs.length;
  const completedItems = masteredQuestions + solvedCalcs;
  const masteryPct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return {
    questionCount: unitQuestions.length,
    calcCount: unitCalcs.length,
    completedItems,
    totalItems,
    masteryPct,
  };
}

export function LandingUnits({ progress, onSelectUnit }: LandingUnitsProps) {
  const [hoveredUnit, setHoveredUnit] = useState<UnitId | null>(null);

  return (
    <section
      aria-label="Selecciona una unidad de estudio en Black Rooster"
      className="relative w-full bg-[#06080D] overflow-hidden"
    >
      {/* Desktop / Tablet: Full-bleed slanted 3-panel Black Rooster showcase */}
      <div className="hidden md:flex w-[calc(100%+9rem)] -ml-[4.5rem] h-[calc(100vh-66px)] min-h-[620px] max-h-[960px]">
        {GCP_UNITS.map((unit, idx) => {
          const stats = computeUnitStats(unit, progress);
          const isHovered = hoveredUnit === unit.id;
          const isDimmed = hoveredUnit !== null && !isHovered;
          const UnitIcon = UNIT_ICONS[unit.id];
          const art = ROOSTER_UNIT_ART[unit.id];

          const flexClass = isHovered
            ? 'flex-[1.38]'
            : isDimmed
            ? 'flex-[0.86]'
            : 'flex-1';

          const edgePadding =
            idx === 0 ? 'pl-24 pr-10' : idx === 2 ? 'pl-10 pr-24' : 'px-10';

          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => onSelectUnit(unit.id)}
              onMouseEnter={() => setHoveredUnit(unit.id)}
              onMouseLeave={() => setHoveredUnit(null)}
              onFocus={() => setHoveredUnit(unit.id)}
              onBlur={() => setHoveredUnit(null)}
              className={`group relative ${flexClass} -skew-x-[8deg] overflow-hidden text-left bg-[#0B0E16] border-r-[6px] last:border-r-0 border-[#06080D] transition-[flex-grow,filter] duration-300 ease-out focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#EF4444] ${
                isDimmed ? 'brightness-[0.58] saturate-[0.75]' : 'brightness-100 saturate-100'
              }`}
            >
              {/* Full-bleed counter-skewed Black Rooster artwork */}
              <div className="absolute inset-0 skew-x-[8deg] w-[128%] -ml-[14%] h-full overflow-hidden pointer-events-none">
                <img
                  src={art.src}
                  alt={art.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
              </div>

              {/* Subtle colored atmospheric vignette matching the unit's rim light */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30 group-hover:opacity-45 transition-opacity duration-300"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 28%, ${unit.accentHex}55 0%, transparent 62%)`,
                }}
                aria-hidden="true"
              />

              {/* Crisp glowing slash edge along left divider */}
              <div
                className="absolute top-0 bottom-0 left-0 w-[3px] opacity-65 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(180deg, transparent 0%, ${unit.accentHex} 35%, ${unit.secondaryHex} 75%, transparent 100%)`,
                }}
                aria-hidden="true"
              />

              {/* Slanted vertical hero ribbon along the left edge */}
              <div
                className={`absolute top-12 ${
                  idx === 0 ? 'left-20' : 'left-4'
                } z-20 pointer-events-none`}
              >
                <div
                  className="bg-[#080A0F]/92 backdrop-blur-sm border border-white/15 px-3 py-5 shadow-2xl"
                  style={{
                    writingMode: 'vertical-rl',
                    textOrientation: 'mixed',
                    borderTopColor: unit.accentHex,
                    borderTopWidth: '3px',
                  }}
                >
                  <span className="font-display text-xs font-extrabold tracking-[0.24em] text-slate-100 rotate-180 block">
                    {unit.ribbonLabel}
                  </span>
                </div>
              </div>

              {/* Measured bottom contrast scrim for crisp WCAG AA legibility */}
              <div
                className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#06080D] via-[#06080D]/88 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Un-skewed interactive overlay */}
              <div
                className={`relative z-10 h-full w-full skew-x-[8deg] flex flex-col justify-between py-10 ${edgePadding}`}
              >
                {/* Top index */}
                <div className="flex items-center justify-end">
                  <span className="font-mono text-xs font-semibold text-slate-300/90 tracking-widest tabular-nums bg-[#080A0F]/75 border border-white/10 px-2.5 py-1 rounded-md">
                    0{idx + 1} / 03
                  </span>
                </div>

                {/* Bottom Matte Obsidian Command Plate */}
                <div className="bg-[#0B0E16]/92 backdrop-blur-md border border-white/[0.12] group-hover:border-white/25 rounded-2xl p-5 shadow-2xl space-y-3.5 transition-transform duration-300 group-hover:-translate-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0 border border-white/15"
                        style={{ backgroundColor: `${unit.accentHex}26`, color: unit.secondaryHex }}
                      >
                        <UnitIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-2xl font-extrabold text-white leading-tight truncate">
                          {unit.numberLabel}
                        </p>
                        <p className="text-xs font-semibold text-slate-300 truncate mt-0.5">
                          {unit.title}
                        </p>
                      </div>
                    </div>

                    <span
                      className="w-9 h-9 rounded-xl bg-white/[0.08] group-hover:text-white text-slate-200 flex items-center justify-center transition-colors shrink-0"
                      style={isHovered ? { backgroundColor: unit.accentHex } : undefined}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {unit.subtitle}
                  </p>

                  {/* Live mastery progress strip */}
                  <div className="space-y-1.5 pt-2 border-t border-white/[0.08]">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="text-slate-300">
                        {stats.calcCount > 0
                          ? `${stats.totalItems} ejercicios · ${stats.questionCount} test · ${stats.calcCount} completar`
                          : `${stats.questionCount} preguntas de examen`}
                      </span>
                      <span className="font-bold text-white">{stats.masteryPct}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${stats.masteryPct}%`,
                          backgroundColor: unit.accentHex,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile: 3 full-bleed dark obsidian Black Rooster unit cards */}
      <div className="md:hidden px-4 py-6 space-y-5 bg-[#080A0F]">
        {GCP_UNITS.map((unit, idx) => {
          const stats = computeUnitStats(unit, progress);
          const UnitIcon = UNIT_ICONS[unit.id];
          const art = ROOSTER_UNIT_ART[unit.id];

          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => onSelectUnit(unit.id)}
              className="w-full text-left rounded-2xl overflow-hidden border border-white/12 bg-[#0F131C] relative shadow-2xl active:scale-[0.99] transition-transform"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={art.src}
                  alt={art.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F131C] via-[#0F131C]/40 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span
                    className="font-mono text-[11px] font-bold tracking-widest text-white bg-[#080A0F]/85 border border-white/15 px-2.5 py-1 rounded-md"
                    style={{ borderLeftColor: unit.accentHex, borderLeftWidth: '3px' }}
                  >
                    {unit.ribbonLabel}
                  </span>
                  <span className="font-mono text-xs text-slate-300 bg-[#080A0F]/80 px-2 py-1 rounded-md tabular-nums">
                    0{idx + 1}/03
                  </span>
                </div>
              </div>

              <div className="p-5 -mt-8 relative z-10 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${unit.accentHex}26`, color: unit.secondaryHex }}
                    >
                      <UnitIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-display text-2xl font-extrabold text-white leading-tight">
                        {unit.numberLabel}
                      </h2>
                      <p className="text-xs font-semibold text-slate-300 truncate">{unit.title}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 shrink-0" />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/[0.08] tabular-nums">
                  <span>
                    {stats.calcCount > 0
                      ? `${stats.totalItems} ejercicios (${stats.questionCount} test · ${stats.calcCount} completar)`
                      : `${stats.questionCount} preguntas de examen`}
                  </span>
                  <span className="font-bold text-white">{stats.masteryPct}%</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
