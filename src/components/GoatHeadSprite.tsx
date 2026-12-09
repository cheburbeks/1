import React, { useEffect, useRef, useState } from 'react';
import { GOAT_HEAD_SPRITE_SRC } from '../data/questData';

/**
 * Спрайт animation_c4caf1a5.png имеет размер 5632×704px:
 * ровно 8 квадратных кадров (704×704px каждый) в одну строку.
 * Кадры 0–6 — 7 уникальных выражений лица (кадр 6 — подмигивание как на макете),
 * кадр 7 повторяет кадр 0 для бесшовного цикла.
 */
const TOTAL_SPRITE_FRAMES = 8;
const UNIQUE_EXPRESSIONS = 7;
const INTRO_SEQUENCE = [0, 1, 2, 3, 4, 5, 6];
const INTRO_FRAME_MS = 180;

export const GoatHeadSprite: React.FC = () => {
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [isPopping, setIsPopping] = useState<boolean>(false);
  const introTimerRef = useRef<number | null>(null);
  const popTimerRef = useRef<number | null>(null);

  // Анимация при первой загрузке страницы: пробегаем по выражениям и останавливаемся на подмигивании (кадр 6)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setFrameIndex(6);
      return;
    }

    let stepIdx = 0;
    setFrameIndex(INTRO_SEQUENCE[0]);

    const runNext = () => {
      stepIdx += 1;
      if (stepIdx < INTRO_SEQUENCE.length) {
        setFrameIndex(INTRO_SEQUENCE[stepIdx]);
        introTimerRef.current = window.setTimeout(runNext, INTRO_FRAME_MS);
      } else {
        introTimerRef.current = null;
      }
    };

    introTimerRef.current = window.setTimeout(runNext, 220);

    return () => {
      if (introTimerRef.current !== null) {
        window.clearTimeout(introTimerRef.current);
      }
      if (popTimerRef.current !== null) {
        window.clearTimeout(popTimerRef.current);
      }
    };
  }, []);

  // Смена выражения лица ТОЛЬКО при нажатии на саму голову козла
  const handleHeadClick = () => {
    if (introTimerRef.current !== null) {
      window.clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }

    setFrameIndex((prev) => (prev + 1) % UNIQUE_EXPRESSIONS);

    setIsPopping(true);
    if (popTimerRef.current !== null) {
      window.clearTimeout(popTimerRef.current);
    }
    popTimerRef.current = window.setTimeout(() => {
      setIsPopping(false);
    }, 140);
  };

  const shiftPercent = (frameIndex * 100) / TOTAL_SPRITE_FRAMES;

  return (
    <button
      type="button"
      onClick={handleHeadClick}
      aria-label="Сменить выражение лица маскота"
      className={`relative z-20 mt-[16px] -mb-[10px] w-[120px] h-[120px] overflow-hidden cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E62B39] focus-visible:rounded-xl transition-transform duration-150 ${
        isPopping ? 'scale-105' : 'scale-100'
      }`}
    >
      <img
        src={GOAT_HEAD_SPRITE_SRC}
        alt="Маскот CITY SQUASH"
        referrerPolicy="no-referrer"
        draggable={false}
        className="max-w-none h-full w-[800%] block pointer-events-none select-none"
        style={{
          transform: `translate3d(-${shiftPercent}%, 0, 0)`,
        }}
      />
    </button>
  );
};
