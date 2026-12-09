import { useEffect, useState } from 'react';
import { CrocodileStage } from './components/CrocodileStage';
import { QuestFooter } from './components/QuestFooter';
import { QuestHeader } from './components/QuestHeader';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { MASCOT_IMAGE_SRC, QUEST_STAGES, WAVES_IMAGE_SRC } from './data/questData';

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
  const footerDelayMs = isCrocodile ? 1500 : 1200;

  return (
    <div className="w-full min-h-[100dvh] bg-black text-white flex justify-center overflow-x-hidden">
      {/* Основной мобильный контейнер по макету (430px, чистый чёрный фон) */}
      <main className="w-full max-w-[430px] min-h-[100dvh] bg-black relative overflow-hidden flex flex-col items-center">
        {/* Лёгкий снегопад сверху, плавно исчезающий через 400px */}
        <SnowfallOverlay />

        {/* Фоновые красные волны в нижней части экрана */}
        <img
          src={WAVES_IMAGE_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="reveal-block pointer-events-none select-none absolute bottom-0 left-0 w-full h-auto z-0 block"
          style={{ animationDelay: `${footerDelayMs}ms` }}
        />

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

        {/* 1500ms (или 1200ms на этапах 2–5): Иллюстрация маскота внизу поверх волн */}
        <div
          className="reveal-block relative z-10 mt-auto w-full flex justify-center"
          style={{ animationDelay: `${footerDelayMs}ms` }}
        >
          <QuestFooter mascotSrc={activeStage.mascotImageSrc ?? MASCOT_IMAGE_SRC} />
        </div>
      </main>
    </div>
  );
}
