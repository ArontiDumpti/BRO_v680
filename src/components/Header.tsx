import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ActiveView } from '../types/study';
import { ROOSTER_EMBLEM_SRC } from './MascotKiko';

interface HeaderProps {
  activeView: ActiveView;
  onGoHome: () => void;
  onOpenSyllabus: () => void;
  onOpenContact: () => void;
  onOpenExam: () => void;
}

export function Header({
  activeView,
  onGoHome,
  onOpenSyllabus,
  onOpenContact,
  onOpenExam,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: string; label: string; isActive: boolean; onClick: () => void }[] = [
    {
      id: 'syllabus',
      label: 'Temario',
      isActive: activeView === 'syllabus',
      onClick: onOpenSyllabus,
    },
    {
      id: 'contact',
      label: 'Contacto',
      isActive: activeView === 'contact',
      onClick: onOpenContact,
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#080A0F]/92 backdrop-blur-md border-b border-white/[0.08]">
      {/* Signature razor-thin Black Rooster crimson-amber edge */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-[#3B82F6] via-[#EF4444] to-[#F59E0B]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Black Rooster Brand Mark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onGoHome();
          }}
          className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF4444] rounded"
        >
          <img
            src={ROOSTER_EMBLEM_SRC}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-lg object-cover border border-white/15"
          />
          <span>
            Black <span className="text-[#EF4444]">Rooster</span>
          </span>
        </button>

        {/* Zone 2: Clean 2-link navigation (Temario & Contacto) */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium"
          aria-label="Navegación principal"
        >
          {navLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF4444] ${
                item.isActive
                  ? 'text-white border-[#EF4444] font-semibold'
                  : 'text-slate-400 border-transparent hover:text-white hover:border-white/30'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Clear timed random exam CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenExam();
            }}
            title="Examen cronometrado con 60 preguntas aleatorias sorteadas del banco de 200"
            className={`px-4 py-2 text-sm font-semibold text-white rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444] ${
              activeView === 'exam'
                ? 'bg-[#DC2626] ring-2 ring-[#EF4444]/40'
                : 'bg-[#EF4444] hover:bg-[#DC2626]'
            }`}
          >
            Examen 60 / 200
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0B0E16] px-4 py-3 flex flex-col gap-1">
          {navLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                item.onClick();
              }}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.isActive
                  ? 'bg-[#EF4444]/15 text-white font-semibold border border-[#EF4444]/30'
                  : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
