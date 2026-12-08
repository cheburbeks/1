import React, { useEffect, useState } from 'react';
import { QuestStage } from '../data/questData';
import { playFinishBeep, unlockAudio } from '../utils/sound';

interface StandardStageCardProps {
  stage: QuestStage;
}

export const StandardStageCard: React.FC<StandardStageCardProps> = ({ stage }) => {
  const initialSeconds = stage.defaultTimerSeconds ?? 60;
  const [timeLeft, setTimeLeft] = useState<number>(initialSeconds);
  const [status, setStatus] = useState<'idle' | 'running' | 'finished'>('idle');

  // Сброс таймера при переключении на другой этап
  useEffect(() => {
    setTimeLeft(initialSeconds);
    setStatus('idle');
  }, [stage.step, initialSeconds]);

  useEffect(() => {
    if (status !== 'running') return;

    const timerId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          setStatus('finished');
          playFinishBeep();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [status]);

  const handleAction = () => {
    unlockAudio();

    if (status === 'idle') {
      setTimeLeft(initialSeconds);
      setStatus('running');
      return;
    }

    // При нажатии во время работы или после завершения — сброс на исходное время
    setTimeLeft(initialSeconds);
    setStatus('idle');
  };

  const isEnding = status === 'running' && timeLeft <= 10;
  const isFinished = status === 'finished';

  const buttonLabel =
    status === 'idle'
      ? 'Запустить таймер'
      : status === 'running'
        ? 'Сбросить таймер'
        : 'Начать заново';

  return (
    <div className="relative z-10 w-full flex flex-col items-center">
      {/* Таймер с иконкой секундомера в едином стиле с Этапом 1 */}
      <div
        role="timer"
        aria-live="polite"
        aria-atomic="true"
        className={`mt-[22px] flex items-center justify-center gap-[10px] transition-colors duration-200 ${
          isFinished ? 'text-[#E62B39] animate-timer-flash' : 'text-white'
        }`}
      >
        <svg
          className="w-[30px] h-[30px] shrink-0 block"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <line
            x1="12.5"
            y1="3.5"
            x2="19.5"
            y2="3.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle
            cx="16"
            cy="18"
            r="10.5"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <line
            x1="16"
            y1="18"
            x2="20.2"
            y2="13.8"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <span
          className={`font-bold text-[34px] leading-none tabular-nums min-w-[44px] text-left transition-colors duration-200 ${
            isEnding || isFinished ? 'text-[#E62B39]' : 'text-white'
          }`}
        >
          {timeLeft}
        </span>
      </div>

      {/* Серое поле-заглушка для задания этапа */}
      <div className="mt-[24px] w-[84%] min-h-[58px] bg-[#767676] rounded-[7px] flex items-center justify-center px-4 py-2.5 text-center font-bold text-[17px] leading-snug text-white select-none">
        {isFinished
          ? 'Время вышло!'
          : stage.taskBoxPlaceholder ?? `Задание этапа ${stage.step}`}
      </div>

      {/* Красная кнопка действия */}
      <button
        type="button"
        onClick={handleAction}
        className="mt-[18px] w-[84%] h-[58px] bg-[#E62B39] active:scale-[0.97] active:bg-[#CC222F] rounded-[7px] font-bold text-[20px] text-white cursor-pointer flex items-center justify-center px-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
      >
        {buttonLabel}
      </button>
    </div>
  );
};
