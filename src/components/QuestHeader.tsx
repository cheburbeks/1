import React from 'react';
import { LOGO_IMAGE_SRC, QUEST_STAGES } from '../data/questData';

interface QuestHeaderProps {
  currentStep: number;
  onSelectStep: (step: number) => void;
}

export const QuestHeader: React.FC<QuestHeaderProps> = ({
  currentStep,
  onSelectStep,
}) => {
  return (
    <header className="relative z-10 w-full flex flex-col items-center">
      {/* Верхний логотип CITY SQUASH КВЕСТ 2027 */}
      <img
        src={LOGO_IMAGE_SRC}
        alt="CITY SQUASH КВЕСТ 2027"
        referrerPolicy="no-referrer"
        className="mt-[44px] w-[58%] max-w-[240px] h-auto block select-none"
      />

      {/* Индикатор этапов квеста (1–5) с пунктирной линией */}
      <nav
        aria-label="Этапы квеста"
        className="relative mt-[28px] w-[82%] flex items-center justify-between"
      >
        {/* Пунктирная линия, соединяющая кружки */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-[17px] right-[17px] h-0 border-t border-dotted border-[#555555] -translate-y-1/2 z-0"
        />

        {QUEST_STAGES.map((stage) => {
          const isActive = stage.step === currentStep;

          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => onSelectStep(stage.step)}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`Этап ${stage.step}: ${stage.title}`}
              className="relative z-10 -m-[5px] p-[5px] flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E62B39]"
            >
              <span
                className={`w-[34px] h-[34px] rounded-full flex items-center justify-center text-[17px] font-bold leading-none tabular-nums text-white transition-all duration-150 active:scale-92 ${
                  isActive ? 'bg-[#E62B39]' : 'bg-[#767676]'
                }`}
              >
                {stage.step}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
