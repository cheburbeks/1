import React, { useState } from 'react';
import { MASCOT_IMAGE_SRC } from '../data/questData';

export const QuestFooter: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <footer className="relative z-10 mt-auto pt-[24px] pb-[24px] w-full flex justify-center select-none">
      {!imgError ? (
        /*
         * ====================================================================
         * МЕСТО ДЛЯ МАСКОТА (КОЗЛИК С РАКЕТКАМИ)
         * Путь настраивается в константе MASCOT_IMAGE_SRC (src/data/questData.ts)
         * или прямо в атрибуте src этого тега <img>.
         * ====================================================================
         */
        <img
          src={MASCOT_IMAGE_SRC}
          alt="City Squash Mascot"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-[76%] max-w-[310px] h-auto block select-none"
        />
      ) : (
        <div className="w-[76%] max-w-[310px] py-10 rounded-[7px] bg-black/70 border border-[#E62B39]/40 flex items-center justify-center text-sm font-bold text-white/70">
          CITY SQUASH
        </div>
      )}
    </footer>
  );
};
