import React from 'react';
import { LOGO_IMAGE_SRC, QUEST_STAGES } from '../data/questData';

interface QuestHeaderProps {
  currentStep: number;
}

export const QuestHeader: React.FC<QuestHeaderProps> = ({ currentStep }) => {
  return (
    <header className="relative z-10 w-full flex flex-col items-center">
      {/* Верхний логотип CITY SQUASH КВЕСТ 2027 */}
      <img
        src={LOGO_IMAGE_SRC}
        alt="CITY SQUASH КВЕСТ 2027"
        referrerPolicy="no-referrer"
        className="mt-[44px] w-[58%] max-w-[240px] h-auto block select-none"
      />

      {/* Индикатор этапов квеста (1–5) — только отображение прогресса, без клика */}
      <ol
        aria-label="Прогресс этапов квеста"
        className="relative mt-[28px] w-[82%] flex items-center justify-between list-none select-none"
      >
        {/* Пунктирная линия, соединяющая кружки */}
        <li
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-[17px] right-[17px] h-0 border-t border-dotted border-[#555555] -translate-y-1/2 z-0"
        />

        {QUEST_STAGES.map((stage) => {
          const isActive = stage.step === currentStep;

          return (
            <li
              key={stage.step}
              aria-current={isActive ? 'step' : undefined}
              className="relative z-10 flex items-center justify-center"
            >
              <span
                className={`w-[34px] h-[34px] rounded-full flex items-center justify-center text-[17px] font-bold leading-none tabular-nums text-white ${
                  isActive ? 'bg-[#E62B39]' : 'bg-[#767676]'
                }`}
              >
                {stage.step}
              </span>
            </li>
          );
        })}
      </ol>
    </header>
  );
};
