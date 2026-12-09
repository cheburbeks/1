import React from 'react';

/**
 * Фоновый атмосферный слой с 4 компактными, разнесёнными по экрану
 * световыми пятнами в цветах #F67403, #F61703 и #B30069 на базе #050505.
 * Внутренняя сцена ограничена мобильной шириной (480px), чтобы на смартфонах
 * и в десктопном предпросмотре переливы проходили ровно за мобильным контентом.
 */
export const AmbientGlowBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050505] select-none"
    >
      <div className="relative w-full max-w-[480px] h-full mx-auto">
        {/* Пятно 1: Тёплый оранжевый (#F67403) — дрейфует от левого края к правому */}
        <div className="ambient-blob ambient-blob-1" />

        {/* Пятно 2: Глубокий пурпурно-малиновый (#B30069) — уходит справа в нижнюю часть */}
        <div className="ambient-blob ambient-blob-2" />

        {/* Пятно 3: Яркий красный (#F61703) — поднимается снизу к левому центру */}
        <div className="ambient-blob ambient-blob-3" />

        {/* Пятно 4: Вторичный малиновый акцент (#B30069) для мягкой глубины */}
        <div className="ambient-blob ambient-blob-4" />
      </div>

      {/* Верхнее затемнение, чтобы шапка с головой козла и логотипом оставалась на чистом тёмном фоне */}
      <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-[#050505] via-[#050505]/70 to-transparent" />
    </div>
  );
};
