import { useEffect, useState } from 'react';
import { AmbientGlowBackground } from './components/AmbientGlowBackground';
import { CrocodileStage } from './components/CrocodileStage';
import { QuestHeader } from './components/QuestHeader';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { QUEST_STAGES } from './data/questData';

/**
 * Определяет активный этап квеста по секретному трёхзначному коду
 * из URL-параметра (?step=XXX) или хэша (#XXX / #stepXXX).
 * Простые номера 1..5 НЕ открывают следующие раунды — только секретные коды.
 */
function parseStepFromLocation(): number {
  if (typeof window === 'undefined') return 1;

  const params = new URLSearchParams(window.location.search);
  const queryCode = params.get('step')?.trim();
  if (queryCode) {
    const matched = QUEST_STAGES.find((stage) => stage.routeCode === queryCode);
    if (matched) return matched.step;
  }

  const hash = window.location.hash.trim().toLowerCase();
  const hashMatch = hash.match(/^#(?:step[-_]?)?(\d{3})$/);
  if (hashMatch) {
    const matched = QUEST_STAGES.find((stage) => stage.routeCode === hashMatch[1]);
    if (matched) return matched.step;
  }

  return 1;
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(() => parseStepFromLocation());

  // Синхронизация при переходе по QR-ссылке, смене хэша или кнопках браузера
  useEffect(() => {
    const syncFromUrl = () => {
      setCurrentStep(parseStepFromLocation());
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // Обновляем заголовок вкладки под активный этап
  useEffect(() => {
    const stage = QUEST_STAGES.find((item) => item.step === currentStep);
    if (stage) {
      document.title = `CITY SQUASH КВЕСТ 2027 — ${stage.title}`;
    }
  }, [currentStep]);

  const activeStage =
    QUEST_STAGES.find((stage) => stage.step === currentStep) ?? QUEST_STAGES[0];
  const isCrocodile = activeStage.interactiveType === 'crocodile';

  return (
    <div className="relative w-full min-h-[100dvh] bg-[#050505] text-white flex justify-center overflow-x-hidden">
      {/* Фиксированный анимированный фон на весь экран (z-0, поверх #050505) */}
      <AmbientGlowBackground />

      {/* Основной мобильный контейнер поверх атмосферного фона */}
      <main className="relative z-10 w-full max-w-[430px] min-h-[100dvh] bg-transparent overflow-hidden flex flex-col items-center pb-12">
        {/* Лёгкий снегопад сверху, плавно исчезающий через 400px */}
        <SnowfallOverlay />

        {/* 0ms: Анимированная голова козла и логотип; 300ms: Шкала этапов 1–5 */}
        <QuestHeader currentStep={currentStep} />

        {/* 600ms: Заголовок этапа */}
        <h1
          className="reveal-block relative z-10 mt-[28px] px-4 font-bold text-[36px] leading-[1.15] text-white text-center tracking-[-0.01em] text-balance"
          style={{ animationDelay: '600ms' }}
        >
          {activeStage.title}
        </h1>

        {/* 900ms: Правила и условие победы */}
        <div
          className="reveal-block relative z-10 flex flex-col items-center"
          style={{ animationDelay: '900ms' }}
        >
          <p className="mt-[16px] max-w-[320px] px-[12px] font-normal text-[15.5px] leading-[1.38] text-white text-center">
            Правила: {activeStage.rules}
          </p>

          <p className="mt-[10px] max-w-[320px] px-[12px] font-normal text-[13.5px] leading-[1.35] text-white/75 text-center">
            Условие победы: {activeStage.winCondition}
          </p>
        </div>

        {/* 1200ms: Механика «Крокодила» с таймером и словом (только в 1-м раунде) */}
        {isCrocodile && (
          <div
            className="reveal-block relative z-10 w-full flex flex-col items-center"
            style={{ animationDelay: '1200ms' }}
          >
            <CrocodileStage />
          </div>
        )}
      </main>
    </div>
  );
}
