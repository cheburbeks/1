import React, { useEffect, useRef, useState } from 'react';
import { GOAT_HEAD_SPRITE_SRC } from '../data/questData';

/**
 * Спрайт Gemini_Generated_Image_wxaotgwxaotgwxao_6f32db5f.png:
 * размер 5632×704px — ровно 10 кадров (563.2×704px каждый, соотношение 4:5).
 * Кадры:
 * 0 — жуёт (щека)
 * 1 — жуёт (сжатые губы)
 * 2 — маленький пузырь
 * 3 — средний пузырь
 * 4 — большой пузырь
 * 5 — пузырь лопнул (брызги)
 * 6 — удивление после хлопка
 * 7 — спокойное жевание / ухмылка
 * 8 — подмигивание
 * 9 — довольная улыбка при жевании
 */
const TOTAL_SPRITE_FRAMES = 10;

interface TimelineStep {
  frame: number;
  durationMs: number;
}

/**
 * Полный зацикленный сценарий:
 * 5000 мс жевания -> ~2.1 сек надувания пузыря, хлопка, удивления и подмигивания ->
 * 5000 мс статичной паузы (козёл не двигается и смотрит прямо на нас).
 */
const ANIMATION_TIMELINE: TimelineStep[] = [
  // Пауза с непрерывным жеванием (ровно 5000 мс)
  { frame: 0, durationMs: 300 },
  { frame: 1, durationMs: 280 },
  { frame: 7, durationMs: 320 },
  { frame: 1, durationMs: 280 },
  { frame: 0, durationMs: 300 },
  { frame: 1, durationMs: 280 },
  { frame: 9, durationMs: 340 },
  { frame: 1, durationMs: 280 },
  { frame: 0, durationMs: 300 },
  { frame: 1, durationMs: 280 },
  { frame: 7, durationMs: 320 },
  { frame: 1, durationMs: 280 },
  { frame: 0, durationMs: 300 },
  { frame: 1, durationMs: 280 },
  { frame: 7, durationMs: 300 },
  { frame: 1, durationMs: 280 },
  { frame: 0, durationMs: 280 },
  // Фаза пузыря и хлопка (2100 мс) — индекс начала: 17
  { frame: 2, durationMs: 240 },
  { frame: 3, durationMs: 280 },
  { frame: 4, durationMs: 440 },
  { frame: 5, durationMs: 260 },
  { frame: 6, durationMs: 520 },
  { frame: 8, durationMs: 360 },
  // Статичная пауза 5 секунд: анимация замирает, козёл смотрит прямо на нас
  { frame: 7, durationMs: 5000 },
];

const BUBBLE_START_INDEX = 17;
const BUBBLE_END_INDEX = 22;

export const GoatHeadSprite: React.FC = () => {
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const stepRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setFrameIndex(0);
      return;
    }

    const scheduleStep = (index: number) => {
      const step = ANIMATION_TIMELINE[index];
      stepRef.current = index;
      setFrameIndex(step.frame);

      timerRef.current = window.setTimeout(() => {
        const nextIndex = (index + 1) % ANIMATION_TIMELINE.length;
        scheduleStep(nextIndex);
      }, step.durationMs);
    };

    scheduleStep(0);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  // При клике по голове во время жевания или статичной паузы можно сразу надуть пузырь
  const handleHeadClick = () => {
    if (
      stepRef.current >= BUBBLE_START_INDEX &&
      stepRef.current <= BUBBLE_END_INDEX
    ) {
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const runFrom = (index: number) => {
      const step = ANIMATION_TIMELINE[index];
      stepRef.current = index;
      setFrameIndex(step.frame);

      timerRef.current = window.setTimeout(() => {
        const nextIndex = (index + 1) % ANIMATION_TIMELINE.length;
        runFrom(nextIndex);
      }, step.durationMs);
    };

    runFrom(BUBBLE_START_INDEX);
  };

  const shiftPercent = (frameIndex * 100) / TOTAL_SPRITE_FRAMES;

  return (
    <button
      type="button"
      onClick={handleHeadClick}
      aria-label="Анимация маскота CITY SQUASH"
      className="relative z-20 mt-[8px] -mb-[16px] w-[116px] h-[145px] overflow-hidden cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E62B39] focus-visible:rounded-xl"
    >
      <img
        src={GOAT_HEAD_SPRITE_SRC}
        alt="Маскот CITY SQUASH жуёт жвачку и надувает пузырь"
        referrerPolicy="no-referrer"
        draggable={false}
        className="max-w-none h-full w-[1000%] block pointer-events-none select-none"
        style={{
          transform: `translate3d(-${shiftPercent}%, 0, 0)`,
        }}
      />
    </button>
  );
};
