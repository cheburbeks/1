import React, { useEffect, useRef, useState } from 'react';
import { CROCODILE_ROUND_SECONDS, CROCODILE_WORDS } from '../data/questData';
import { playFinishBeep, unlockAudio } from '../utils/sound';

type GameStatus = 'idle' | 'running' | 'finished';

/**
 * Перемешивание массива алгоритмом Фишера — Йейтса.
 * Гарантирует, что первое слово новой колоды не совпадёт с последним словом предыдущей.
 */
function buildShuffledDeck(words: string[], lastShownWord: string | null): string[] {
  const copy = [...words];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (lastShownWord && copy.length > 1 && copy[0] === lastShownWord) {
    const swapIdx = copy.length - 1;
    [copy[0], copy[swapIdx]] = [copy[swapIdx], copy[0]];
  }
  return copy;
}

export const CrocodileStage: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>('idle');
  const [timeLeft, setTimeLeft] = useState<number>(CROCODILE_ROUND_SECONDS);
  const [currentWord, setCurrentWord] = useState<string | null>(null);

  // Очередь неповторяющихся слов: слова не повторяются,
  // пока не будет показан весь список CROCODILE_WORDS.
  const deckRef = useRef<string[]>(buildShuffledDeck(CROCODILE_WORDS, null));
  const lastWordRef = useRef<string | null>(null);

  // Обратный отсчёт с 60 до 0 секунд
  useEffect(() => {
    if (status !== 'running') return;

    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          setStatus('finished');
          setCurrentWord(null);
          playFinishBeep();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [status]);

  const drawNextWord = (): string => {
    if (deckRef.current.length === 0) {
      deckRef.current = buildShuffledDeck(CROCODILE_WORDS, lastWordRef.current);
    }
    const nextWord = deckRef.current.shift() ?? CROCODILE_WORDS[0];
    lastWordRef.current = nextWord;
    return nextWord;
  };

  const handlePrimaryAction = () => {
    unlockAudio();

    // 1. Первое нажатие («Показать слово»):
    // Показываем случайное слово и СРАЗУ автоматически запускаем таймер 60 -> 0.
    if (status === 'idle') {
      const firstWord = drawNextWord();
      setCurrentWord(firstWord);
      setTimeLeft(CROCODILE_ROUND_SECONDS);
      setStatus('running');
      return;
    }

    // 2. Повторные нажатия («Показать следующее слово»):
    // Мгновенно показываем новое слово. Таймер НЕ сбрасывается и продолжает идти.
    if (status === 'running') {
      const nextWord = drawNextWord();
      setCurrentWord(nextWord);

      // ПОДСКАЗКА ДЛЯ НАСТРОЙКИ:
      // Если вам нужно, чтобы таймер сбрасывался обратно на 60 секунд при каждом новом слове,
      // просто раскомментируйте строку ниже:
      // setTimeLeft(CROCODILE_ROUND_SECONDS);
      return;
    }

    // 3. Завершение времени («Начать заново»):
    // Сбрасываем таймер на 60 и очищаем (скрываем) поле со словом.
    setTimeLeft(CROCODILE_ROUND_SECONDS);
    setCurrentWord(null);
    setStatus('idle');
  };

  const isEnding = status === 'running' && timeLeft <= 10;
  const isFinished = status === 'finished';

  const buttonLabel =
    status === 'idle'
      ? 'Показать слово'
      : status === 'running'
        ? 'Показать следующее слово'
        : 'Начать заново';

  return (
    <div className="relative z-10 w-full flex flex-col items-center">
      {/* Таймер с иконкой секундомера как в макете */}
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
          {/* Верхняя кнопка секундомера */}
          <line
            x1="12.5"
            y1="3.5"
            x2="19.5"
            y2="3.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Основной круг корпуса */}
          <circle
            cx="16"
            cy="18"
            r="10.5"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          {/* Наклонная стрелка внутри */}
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

      {/* Серое прямоугольное поле отображения слова (изначально пустое, как в макете) */}
      <div
        aria-live="polite"
        className="mt-[24px] w-[84%] min-h-[58px] bg-[#767676] rounded-[7px] flex items-center justify-center px-4 py-2 text-center font-bold text-[20px] leading-snug text-white select-none"
      >
        {status === 'running' && currentWord ? currentWord : null}
        {isFinished ? 'Время вышло!' : null}
      </div>

      {/* Красная кнопка действия */}
      <button
        type="button"
        onClick={handlePrimaryAction}
        className={`mt-[18px] w-[84%] h-[58px] bg-[#E62B39] active:scale-[0.97] active:bg-[#CC222F] rounded-[7px] font-bold text-white cursor-pointer flex items-center justify-center px-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap ${
          status === 'running' ? 'text-[17.5px] sm:text-[19px]' : 'text-[21px]'
        }`}
      >
        {buttonLabel}
      </button>
    </div>
  );
};
