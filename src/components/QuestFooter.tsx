import React, { useEffect, useState } from 'react';
import { MASCOT_IMAGE_SRC } from '../data/questData';

interface QuestFooterProps {
  mascotSrc?: string;
}

export const QuestFooter: React.FC<QuestFooterProps> = ({
  mascotSrc = MASCOT_IMAGE_SRC,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [mascotSrc]);

  return (
    <footer className="relative z-10 mt-auto pt-[24px] pb-[24px] w-full flex justify-center select-none">
      {!imgError ? (
        /*
         * ====================================================================
         * МЕСТО ДЛЯ МАСКОТА (КОЗЛИК С РАКЕТКАМИ / МАСКОТ ЭТАПА)
         * Пути настраиваются в src/data/questData.ts (MASCOT_IMAGE_SRC и
         * mascotImageSrc для конкретного этапа).
         * ====================================================================
         */
        <img
          src={mascotSrc}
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
