import { useState } from 'react';
import roosterEmblem from '../assets/images/black_rooster_emblem_1798563291421.jpg';
import roosterUnit1 from '../assets/images/black_rooster_unit1_1798563289826.jpg';
import roosterUnit2 from '../assets/images/black_rooster_unit2_1798563288545.jpg';
import roosterUnit3 from '../assets/images/black_rooster_unit3_1798563289529.jpg';
import { MascotMood, UnitId } from '../types/study';

export const ROOSTER_UNIT_ART: Record<UnitId, { src: string; alt: string }> = {
  'unit-1': {
    src: roosterUnit1,
    alt: 'Black Rooster — Emblema de Primera Unidad con iluminación azul cobalto',
  },
  'unit-2': {
    src: roosterUnit2,
    alt: 'Black Rooster — Emblema de Segunda Unidad con iluminación carmesí y ámbar',
  },
  'unit-3': {
    src: roosterUnit3,
    alt: 'Black Rooster — Emblema de Tercera Unidad con iluminación verde esmeralda',
  },
};

export const ROOSTER_EMBLEM_SRC = roosterEmblem;

interface MascotKikoProps {
  mood: MascotMood;
  unitId?: UnitId;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const MOOD_RING: Record<MascotMood, string> = {
  hero: 'border-white/15',
  study: 'border-[#3B82F6]/45',
  celebrate: 'border-[#10B981]/60',
  encourage: 'border-[#F59E0B]/60',
};

const SIZE_CLASSES: Record<NonNullable<MascotKikoProps['size']>, string> = {
  sm: 'w-12 h-12',
  md: 'w-24 h-24',
  lg: 'w-36 h-36',
  xl: 'w-48 h-48 sm:w-56 sm:h-56',
};

export function MascotKiko({ mood, unitId, size = 'md', className = '' }: MascotKikoProps) {
  const [hasError, setHasError] = useState(false);

  const asset = unitId
    ? ROOSTER_UNIT_ART[unitId]
    : mood === 'hero'
    ? ROOSTER_UNIT_ART['unit-1']
    : mood === 'celebrate'
    ? ROOSTER_UNIT_ART['unit-3']
    : {
        src: roosterEmblem,
        alt: 'Black Rooster — Emblema oficial del gallo negro con cresta carmesí',
      };

  if (hasError) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} ${className} rounded-2xl bg-[#0F131C] border border-white/15 flex flex-col items-center justify-center text-center p-3 shrink-0`}
        aria-label={asset.alt}
      >
        <svg viewBox="0 0 64 64" className="w-1/2 h-1/2" fill="none" aria-hidden="true">
          <path
            d="M18 22c2-7 9-11 14-7 4-6 12-5 14 2 4 1 6 6 3 10-4 5-12 6-19 6H20c-3 0-4-5-2-11Z"
            fill="#EF4444"
          />
          <circle cx="33" cy="40" r="14" fill="#151B28" stroke="#F8FAFC" strokeWidth="2.5" />
          <path d="M46 39l9 3-9 4v-7Z" fill="#F59E0B" />
          <circle cx="38" cy="37" r="2.5" fill="#F59E0B" />
        </svg>
        <span className="text-[11px] font-bold text-slate-200 mt-1">Black Rooster</span>
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} ${MOOD_RING[mood]} ${className} relative rounded-2xl bg-[#0B0E16] border-2 overflow-hidden shrink-0 shadow-2xl`}
    >
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-top select-none"
      />
    </div>
  );
}
