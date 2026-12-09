import React from 'react';
import { LOGO_IMAGE_SRC, QUEST_STAGES } from '../data/questData';
import { GoatHeadSprite } from './GoatHeadSprite';

interface QuestHeaderProps {
  currentStep: number;
}

export const QuestHeader: React.FC<QuestHeaderProps> = ({ currentStep }) => {
  return (
    <header className="relative z-10 w-full flex flex-col items-center">
      {/* Сначала сразу появляется голова козла с анимацией и логотип */}
      <div className="reveal-block w-full flex flex-col items-center" style={{ animationDelay: '0ms' }}>
        <GoatHeadSprite />

        <img
          src={LOGO_IMAGE_SRC}
          alt="CITY SQUASH КВЕСТ 2027"
          referrerPolicy="no-referrer"
          className="relative z-10 w-[58%] max-w-[240px] h-auto block select-none"
        />
      </div>

      {/* Индикатор этапов квеста (1–5) появляется следующим с задержкой 300мс */}
      <ol
        aria-label="Прогресс этапов квеста"
        className="reveal-block relative mt-[24px] w-[82%] flex items-center justify-between list-none select-none"
        style={{ animationDelay: '300ms' }}
      >
        {/* Пунктирная линия, соединяющая кружки */}
        <li
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-[17px] right-[17px] h-0 border-t border-dotted border-[#555555] -translate-y-1/2 z-0"
        />

        {QUEST_STAGES.map((stage) => {
          const isCompleted = stage.step < currentStep;
          const isActive = stage.step === currentStep;

          return (
            <li
              key={stage.step}
              aria-current={isActive ? 'step' : undefined}
              aria-label={
                isCompleted
                  ? `Этап ${stage.step} пройден`
                  : isActive
                    ? `Текущий этап ${stage.step}`
                    : `Этап ${stage.step}`
              }
              className="relative z-10 flex items-center justify-center"
            >
              <span
                className={`w-[34px] h-[34px] rounded-full flex items-center justify-center text-[17px] font-bold leading-none tabular-nums ${
                  isCompleted
                    ? 'bg-white text-[#E62B39]'
                    : isActive
                      ? 'bg-[#E62B39] text-white'
                      : 'bg-[#767676] text-white'
                }`}
              >
                {isCompleted ? (
                  <svg
                    className="w-[18px] h-[18px] block"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 10.5L8.2 14.2L15.8 6.4"
                      stroke="#E62B39"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  stage.step
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </header>
  );
};
