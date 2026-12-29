import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { GCP_FLASHCARDS } from '../data/gcpFlashcards';
import { GCP_DECISION_MATRIX, GCP_MODULES, getModuleById } from '../data/gcpModules';
import { StudyProgress, TopicId } from '../types/study';
import { MascotKiko } from './MascotKiko';

interface FlashcardsAndGuideProps {
  progress: StudyProgress;
  initialTopicId?: TopicId | 'all';
  onToggleKnownFlashcard: (cardId: string, known: boolean) => void;
}

export function FlashcardsAndGuide({
  progress,
  initialTopicId = 'all',
  onToggleKnownFlashcard,
}: FlashcardsAndGuideProps) {
  const [selectedTopic, setSelectedTopic] = useState<TopicId | 'all'>(initialTopicId);
  const [onlyPending, setOnlyPending] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffleOrder, setShuffleOrder] = useState<string[] | null>(null);
  const [guideCategory, setGuideCategory] = useState<'Cómputo' | 'Bases de datos' | 'Mensajería'>(
    'Cómputo'
  );

  const deck = useMemo(() => {
    let cards = GCP_FLASHCARDS.filter((c) => {
      if (selectedTopic !== 'all' && c.topicId !== selectedTopic) return false;
      if (onlyPending && progress.knownFlashcards.includes(c.id)) return false;
      return true;
    });

    if (shuffleOrder) {
      const orderMap = new Map(shuffleOrder.map((id, idx) => [id, idx]));
      cards = [...cards].sort(
        (a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999)
      );
    }
    return cards;
  }, [selectedTopic, onlyPending, progress.knownFlashcards, shuffleOrder]);

  const safeIndex = deck.length > 0 ? Math.min(cardIndex, deck.length - 1) : 0;
  const activeCard = deck[safeIndex];
  const activeModule = activeCard ? getModuleById(activeCard.topicId) : GCP_MODULES[0];
  const isKnown = activeCard ? progress.knownFlashcards.includes(activeCard.id) : false;

  const handleTopicChange = (topic: TopicId | 'all') => {
    setSelectedTopic(topic);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handlePrev = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleNext = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % deck.length);
  };

  const handleShuffle = () => {
    const ids = [...GCP_FLASHCARDS].map((c) => c.id).sort(() => Math.random() - 0.5);
    setShuffleOrder(ids);
    setCardIndex(0);
    setIsFlipped(false);
  };

  const handleMarkKnown = (known: boolean) => {
    if (!activeCard) return;
    onToggleKnownFlashcard(activeCard.id, known);
    setIsFlipped(false);
    if (deck.length > 1) {
      setCardIndex((prev) => (prev + 1) % deck.length);
    }
  };

  const decisionRows = GCP_DECISION_MATRIX.filter((r) => r.category === guideCategory);

  return (
    <div className="space-y-12">
      {/* Flashcards Section */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B] tabular-nums">
              Memoria activa · {progress.knownFlashcards.length} de {GCP_FLASHCARDS.length} tarjetas memorizadas
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5 tracking-tight">
              Tarjetas de repaso rápido
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Haz clic en la tarjeta para girar y verificar la respuesta clave del examen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOnlyPending((p) => !p);
                setCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                onlyPending
                  ? 'bg-[#F59E0B]/15 border-[#F59E0B]/50 text-[#FCD34D]'
                  : 'bg-[#0F131C] border-white/[0.1] text-slate-300 hover:bg-[#151B28] hover:text-white'
              }`}
            >
              {onlyPending ? 'Mostrando solo pendientes' : 'Ocultar ya memorizadas'}
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#0F131C] border border-white/[0.1] text-slate-300 hover:bg-[#151B28] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Mezclar mazo
            </button>
          </div>
        </div>

        {/* Topic Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleTopicChange('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              selectedTopic === 'all'
                ? 'bg-[#EF4444] border-[#EF4444] text-white'
                : 'bg-[#0F131C] border-white/[0.09] text-slate-300 hover:bg-[#151B28] hover:text-white'
            }`}
          >
            Todos los temas
          </button>
          {GCP_MODULES.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => handleTopicChange(mod.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                selectedTopic === mod.id
                  ? `${mod.accentBgClass} border-transparent text-white`
                  : 'bg-[#0F131C] border-white/[0.09] text-slate-300 hover:bg-[#151B28] hover:text-white'
              }`}
            >
              {mod.shortTitle}
            </button>
          ))}
        </div>

        {/* Interactive Flashcard Stage */}
        {!activeCard ? (
          <div className="bg-[#0F131C] rounded-2xl border border-white/[0.09] p-10 text-center space-y-4">
            <div className="flex justify-center">
              <MascotKiko mood="celebrate" size="lg" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              ¡Ya memorizaste todas las tarjetas de este filtro!
            </h2>
            <p className="text-sm text-slate-400">
              Desactiva "Ocultar ya memorizadas" si quieres darles otra vuelta rápida.
            </p>
            <button
              type="button"
              onClick={() => setOnlyPending(false)}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl transition-colors"
            >
              Ver todas las tarjetas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 space-y-4">
              {/* 3D Flip Card */}
              <div className="perspective-1200">
                <button
                  type="button"
                  onClick={() => setIsFlipped((f) => !f)}
                  aria-label={
                    isFlipped
                      ? 'Mostrar pregunta de la tarjeta'
                      : 'Voltear tarjeta para ver respuesta'
                  }
                  className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF4444] rounded-2xl block"
                >
                  <div
                    className={`relative w-full min-h-[320px] sm:min-h-[340px] transition-transform duration-500 transform-style-3d ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Front Face */}
                    <div className="absolute inset-0 backface-hidden bg-[#0F131C] rounded-2xl border border-white/[0.1] overflow-hidden flex flex-col justify-between shadow-xl shadow-black/30">
                      <div
                        className={`h-1.5 w-full ${activeModule.accentBgClass}`}
                        aria-hidden="true"
                      />
                      <div className="p-6 sm:p-10 flex-1 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className={`font-semibold ${activeModule.accentTextClass}`}>
                            {activeModule.title}
                          </span>
                          <span className="tabular-nums">
                            Tarjeta {safeIndex + 1} de {deck.length}
                            {isKnown ? ' · Memorizada' : ''}
                          </span>
                        </div>

                        <div className="my-auto py-6 text-center">
                          <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                            {activeCard.front}
                          </p>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#F87171]">
                          <RotateCw className="w-4 h-4" />
                          Haz clic para voltear y ver la respuesta
                        </div>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#141A26] text-white rounded-2xl border border-white/[0.14] overflow-hidden flex flex-col justify-between shadow-xl shadow-black/40">
                      <div
                        className={`h-1.5 w-full ${activeModule.accentBgClass}`}
                        aria-hidden="true"
                      />
                      <div className="p-6 sm:p-10 flex-1 flex flex-col justify-between gap-4">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="font-semibold uppercase tracking-wider text-[#F59E0B]">
                            Respuesta clave
                          </span>
                          <span className="tabular-nums">
                            Tarjeta {safeIndex + 1} de {deck.length}
                          </span>
                        </div>

                        <div className="my-auto space-y-4">
                          <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                            {activeCard.back}
                          </p>
                          {activeCard.keyCommand && (
                            <pre className="p-3.5 rounded-xl bg-[#080A0F] border border-white/[0.08] text-[#FBBF24] text-xs font-mono overflow-x-auto">
                              <code>{activeCard.keyCommand}</code>
                            </pre>
                          )}
                        </div>

                        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                          <RotateCw className="w-3.5 h-3.5" />
                          Clic para volver a la pregunta
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </div>

              {/* Card Action Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold text-slate-200 bg-[#0F131C] border border-white/[0.1] hover:bg-[#151B28] hover:text-white rounded-xl transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Anterior
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold text-slate-200 bg-[#0F131C] border border-white/[0.1] hover:bg-[#151B28] hover:text-white rounded-xl transition-colors"
                  >
                    Siguiente
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleMarkKnown(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#FCA5A5] bg-[#EF4444]/15 border border-[#EF4444]/35 hover:bg-[#EF4444]/25 rounded-xl transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    Repasar después
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMarkKnown(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-slate-950 bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Ya la sé
                  </button>
                </div>
              </div>
            </div>

            {/* Side Black Rooster Tip Box */}
            <aside className="lg:col-span-4 bg-[#0F131C] rounded-2xl border border-white/[0.09] p-6 flex flex-col items-center justify-center text-center gap-4">
              <MascotKiko mood={isFlipped ? 'celebrate' : 'study'} size="lg" />
              <div className="space-y-1.5">
                <p className="font-display text-base font-bold text-white">
                  Táctica Black Rooster
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isFlipped
                    ? 'Si pudiste explicarlo con tus propias palabras antes de girar la tarjeta, márcala como "Ya la sé".'
                    : 'Formula en voz alta el servicio o comando exacto de GCP antes de voltear la tarjeta.'}
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>

      {/* Interactive GCP Decision Cheat Sheet */}
      <section className="space-y-5 pt-8 border-t border-white/[0.08]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Guía de decisión rápida para el examen
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Identifica en segundos qué servicio de Google Cloud elegir según las palabras clave del enunciado.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#0F131C] border border-white/[0.08] rounded-xl self-start sm:self-auto">
            {(['Cómputo', 'Bases de datos', 'Mensajería'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGuideCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  guideCategory === cat
                    ? 'bg-[#EF4444] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#0F131C] rounded-2xl border border-white/[0.09] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#121723] text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-5">Servicio GCP</th>
                <th className="py-3.5 px-5">Ideal para</th>
                <th className="py-3.5 px-5">Escalado y operación</th>
                <th className="py-3.5 px-5">Señal típica en el examen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {decisionRows.map((row) => (
                <tr key={row.service} className="hover:bg-[#151B28]/70 transition-colors">
                  <td className="py-4 px-5 font-display font-bold text-white whitespace-nowrap">
                    {row.service}
                  </td>
                  <td className="py-4 px-5 text-slate-300 leading-relaxed">{row.bestFor}</td>
                  <td className="py-4 px-5 text-slate-400 leading-relaxed">{row.scaling}</td>
                  <td className="py-4 px-5 text-[#60A5FA] font-medium leading-relaxed">
                    {row.examSignal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
