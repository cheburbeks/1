import { useCallback, useEffect, useState } from 'react';
import { CrocodileStage } from './components/CrocodileStage';
import { QuestFooter } from './components/QuestFooter';
import { QuestHeader } from './components/QuestHeader';
import { StandardStageCard } from './components/StandardStageCard';
import { QUEST_STAGES, WAVES_IMAGE_SRC } from './data/questData';

/**
 * Считывает номер этапа (1..5) из URL-параметра (?step=1..5) или хэша (#step1..#step5).
 * Позволяет открывать нужный этап напрямую при сканировании QR-кода.
 */
function parseStepFromLocation(): number {
  if (typeof window === 'undefined') return 1;

  const params = new URLSearchParams(window.location.search);
  const queryStep = params.get('step');
  if (queryStep) {
    const parsed = Number.parseInt(queryStep, 10);
    if (parsed >= 1 && parsed <= QUEST_STAGES.length) {
      return parsed;
    }
  }

  const hash = window.location.hash.trim().toLowerCase();
  const hashMatch = hash.match(/^#(?:step[-_]?)?([1-5])$/);
  if (hashMatch) {
    return Number.parseInt(hashMatch[1], 10);
  }

  return 1;
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(() => parseStepFromLocation());

  // Синхронизация с кнопками браузера «Назад / Вперёд» и сменой хэша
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

  const handleSelectStep = useCallback((step: number) => {
    if (step < 1 || step > QUEST_STAGES.length) return;
    setCurrentStep(step);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('step', String(step));
      url.hash = '';
      window.history.pushState({ step }, '', url.toString());
    } catch {
      // Fallback на хэш, если History API ограничен окружением
      window.location.hash = `step${step}`;
    }
  }, []);

  const activeStage =
    QUEST_STAGES.find((stage) => stage.step === currentStep) ?? QUEST_STAGES[0];

  return (
    <div className="w-full min-h-[100dvh] bg-black text-white flex justify-center overflow-x-hidden">
      {/* Основной мобильный контейнер по макету (430px, чистый чёрный фон) */}
      <main className="w-full max-w-[430px] min-h-[100dvh] bg-black relative overflow-hidden flex flex-col items-center">
        {/* Фоновые красные волны в нижней части экрана */}
        <img
          src={WAVES_IMAGE_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none select-none absolute bottom-0 left-0 w-full h-auto z-0 block"
        />

        {/* Верхний логотип и индикатор этапов 1–5 */}
        <QuestHeader
          currentStep={currentStep}
          onSelectStep={handleSelectStep}
        />

        {/* Заголовок этапа */}
        <h1 className="relative z-10 mt-[28px] px-4 font-bold text-[36px] leading-[1.15] text-white text-center tracking-[-0.01em] text-balance">
          {activeStage.title}
        </h1>

        {/* Описание правил */}
        <p className="relative z-10 mt-[16px] max-w-[320px] px-[12px] font-normal text-[15.5px] leading-[1.38] text-white text-center">
          Правила: {activeStage.rules}
        </p>

        {/* Условие победы (аккуратно и без лишних рамок) */}
        <p className="relative z-10 mt-[10px] max-w-[320px] px-[12px] font-normal text-[13.5px] leading-[1.35] text-white/75 text-center">
          Условие победы: {activeStage.winCondition}
        </p>

        {/* Интерактивный блок текущего этапа */}
        {activeStage.interactiveType === 'crocodile' ? (
          <CrocodileStage />
        ) : (
          <StandardStageCard stage={activeStage} />
        )}

        {/* Иллюстрация маскота внизу поверх красных волн */}
        <QuestFooter />
      </main>
    </div>
  );
}
