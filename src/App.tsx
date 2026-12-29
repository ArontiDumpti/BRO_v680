import { useState } from 'react';
import { CalculationPractice } from './components/CalculationPractice';
import { ExamSimulator } from './components/ExamSimulator';
import { FlashcardsAndGuide } from './components/FlashcardsAndGuide';
import { Header } from './components/Header';
import { LandingUnits } from './components/LandingUnits';
import { PracticeSession } from './components/PracticeSession';
import { UnitWorkspace } from './components/UnitWorkspace';
import { getUnitById } from './data/gcpUnits';
import { useStudyProgress } from './hooks/useStudyProgress';
import { ActiveView, PracticeFilter, TopicId, UnitId } from './types/study';

export default function App() {
  const {
    progress,
    recordAnswer,
    recordCalculation,
    toggleBookmark,
    toggleKnownFlashcard,
    recordExamAttempt,
    resetProgress,
  } = useStudyProgress();

  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedUnitId, setSelectedUnitId] = useState<UnitId>('unit-1');
  const [flashcardTopic, setFlashcardTopic] = useState<TopicId | 'all'>('all');
  const [practiceFilter, setPracticeFilter] = useState<PracticeFilter>({
    mode: 'unit',
    unitId: 'unit-1',
    title: '1ra Unidad · Fundamentos, IAM y Redes',
  });
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleGoHome = () => {
    setActiveView('home');
    scrollTop();
  };

  const handleSelectUnit = (unitId: UnitId) => {
    setSelectedUnitId(unitId);
    setActiveView('unit');
    scrollTop();
  };

  const handleStartPractice = (filter: PracticeFilter) => {
    setPracticeFilter(filter);
    setActiveView('practice');
    scrollTop();
  };

  const handleStartCalculations = (unitId: UnitId) => {
    setSelectedUnitId(unitId);
    setActiveView('calculations');
    scrollTop();
  };

  const handleOpenFlashcards = (unitId?: UnitId) => {
    if (unitId) {
      const unit = getUnitById(unitId);
      setFlashcardTopic(unit.topicIds[0] ?? 'all');
    } else {
      setFlashcardTopic('all');
    }
    setActiveView('flashcards');
    scrollTop();
  };

  const handleOpenExam = () => {
    setActiveView('exam');
    scrollTop();
  };

  const isLanding = activeView === 'home';

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isLanding ? 'bg-[#080A0F] text-white' : 'bg-obsidian-grid text-slate-100'
      }`}
    >
      <Header
        activeView={activeView}
        selectedUnitId={selectedUnitId}
        onGoHome={handleGoHome}
        onSelectUnit={handleSelectUnit}
        onOpenFlashcards={() => handleOpenFlashcards()}
        onOpenExam={handleOpenExam}
      />

      {isLanding ? (
        <main className="flex-1 w-full">
          <LandingUnits progress={progress} onSelectUnit={handleSelectUnit} />
        </main>
      ) : (
        <>
          <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
            {activeView === 'unit' && (
              <UnitWorkspace
                unitId={selectedUnitId}
                progress={progress}
                onBackToLanding={handleGoHome}
                onStartPractice={handleStartPractice}
                onStartCalculations={handleStartCalculations}
                onOpenFlashcards={handleOpenFlashcards}
                onOpenExam={handleOpenExam}
                onRequestReset={() => setConfirmResetOpen(true)}
              />
            )}

            {activeView === 'calculations' && (
              <CalculationPractice
                key={selectedUnitId}
                unitId={selectedUnitId}
                progress={progress}
                onRecordCalculation={recordCalculation}
                onExit={() => handleSelectUnit(selectedUnitId)}
              />
            )}

            {activeView === 'practice' && (
              <PracticeSession
                filter={practiceFilter}
                progress={progress}
                onRecordAnswer={recordAnswer}
                onToggleBookmark={toggleBookmark}
                onExit={() => handleSelectUnit(selectedUnitId)}
              />
            )}

            {activeView === 'flashcards' && (
              <FlashcardsAndGuide
                key={flashcardTopic}
                progress={progress}
                initialTopicId={flashcardTopic}
                onToggleKnownFlashcard={toggleKnownFlashcard}
              />
            )}

            {activeView === 'exam' && (
              <ExamSimulator
                progress={progress}
                onRecordExamAttempt={recordExamAttempt}
                onRecordAnswer={recordAnswer}
              />
            )}
          </main>

          <footer className="border-t border-white/[0.08] bg-[#0B0E16] mt-14">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
              <p className="font-display font-bold tracking-tight">
                <span className="text-white">Black </span>
                <span className="text-[#EF4444]">Rooster</span>
                <span className="font-sans font-normal text-slate-400 ml-2">
                  · Repaso de Aplicaciones en la Nube de Google Cloud Platform
                </span>
              </p>
              <p className="text-slate-500">
                100% cliente estático listo para Vercel · Progreso guardado localmente
              </p>
            </div>
          </footer>
        </>
      )}

      {/* In-app Reset Progress Confirmation Dialog */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="bg-[#0F131C] rounded-2xl border border-white/[0.14] max-w-md w-full p-6 space-y-4 animate-gentle-pop text-slate-100 shadow-2xl shadow-black/60">
            <h2 id="reset-dialog-title" className="font-display text-xl font-bold text-white">
              ¿Reiniciar todo tu progreso?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Se borrarán tus aciertos, ejercicios de cálculo resueltos, racha actual, tarjetas memorizadas e historial de simulacros en este navegador.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-slate-200 bg-[#182030] border border-white/[0.08] hover:bg-[#222C40] rounded-xl transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmResetOpen(false);
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
              >
                Sí, reiniciar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
