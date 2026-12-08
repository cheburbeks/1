import React from 'react';

interface FlakeConfig {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  opacity: number;
}

/**
 * Детерминированный набор маленьких снежинок, падающих сверху
 * и плавно растворяющихся к отметке 400px.
 */
const SNOWFLAKES: FlakeConfig[] = [
  { id: 1, leftPercent: 4, sizePx: 3, durationSec: 8.5, delaySec: -1.2, driftPx: 14, opacity: 0.55 },
  { id: 2, leftPercent: 9, sizePx: 2, durationSec: 11.2, delaySec: -6.4, driftPx: -10, opacity: 0.45 },
  { id: 3, leftPercent: 14, sizePx: 4, durationSec: 7.8, delaySec: -3.1, driftPx: 18, opacity: 0.7 },
  { id: 4, leftPercent: 19, sizePx: 2.5, durationSec: 10.4, delaySec: -8.0, driftPx: -12, opacity: 0.5 },
  { id: 5, leftPercent: 24, sizePx: 3.5, durationSec: 9.1, delaySec: -2.5, driftPx: 12, opacity: 0.65 },
  { id: 6, leftPercent: 29, sizePx: 2, durationSec: 12.0, delaySec: -5.3, driftPx: -8, opacity: 0.4 },
  { id: 7, leftPercent: 34, sizePx: 4, durationSec: 8.2, delaySec: -0.7, driftPx: 16, opacity: 0.72 },
  { id: 8, leftPercent: 39, sizePx: 2.5, durationSec: 10.8, delaySec: -7.1, driftPx: -14, opacity: 0.5 },
  { id: 9, leftPercent: 44, sizePx: 3, durationSec: 9.6, delaySec: -4.2, driftPx: 10, opacity: 0.6 },
  { id: 10, leftPercent: 49, sizePx: 4.5, durationSec: 7.4, delaySec: -1.9, driftPx: -16, opacity: 0.75 },
  { id: 11, leftPercent: 54, sizePx: 2, durationSec: 11.6, delaySec: -9.0, driftPx: 12, opacity: 0.45 },
  { id: 12, leftPercent: 59, sizePx: 3.5, durationSec: 8.8, delaySec: -3.7, driftPx: -12, opacity: 0.65 },
  { id: 13, leftPercent: 64, sizePx: 2.5, durationSec: 10.2, delaySec: -6.1, driftPx: 14, opacity: 0.5 },
  { id: 14, leftPercent: 69, sizePx: 4, durationSec: 8.0, delaySec: -2.2, driftPx: -18, opacity: 0.7 },
  { id: 15, leftPercent: 74, sizePx: 3, durationSec: 9.4, delaySec: -5.8, driftPx: 10, opacity: 0.6 },
  { id: 16, leftPercent: 79, sizePx: 2, durationSec: 11.8, delaySec: -0.4, driftPx: -10, opacity: 0.42 },
  { id: 17, leftPercent: 84, sizePx: 3.5, durationSec: 8.6, delaySec: -4.6, driftPx: 16, opacity: 0.66 },
  { id: 18, leftPercent: 89, sizePx: 2.5, durationSec: 10.5, delaySec: -7.9, driftPx: -14, opacity: 0.5 },
  { id: 19, leftPercent: 94, sizePx: 4, durationSec: 7.9, delaySec: -2.9, driftPx: -12, opacity: 0.7 },
  { id: 20, leftPercent: 12, sizePx: 3, durationSec: 9.8, delaySec: -4.9, driftPx: 8, opacity: 0.55 },
  { id: 21, leftPercent: 27, sizePx: 3, durationSec: 9.0, delaySec: -6.8, driftPx: -15, opacity: 0.58 },
  { id: 22, leftPercent: 46, sizePx: 2.5, durationSec: 11.0, delaySec: -8.7, driftPx: 11, opacity: 0.48 },
  { id: 23, leftPercent: 66, sizePx: 3, durationSec: 9.3, delaySec: -1.4, driftPx: -11, opacity: 0.6 },
  { id: 24, leftPercent: 82, sizePx: 2.5, durationSec: 10.9, delaySec: -5.1, driftPx: 9, opacity: 0.46 },
];

export const SnowfallOverlay: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="snowfall-mask pointer-events-none absolute top-0 left-0 right-0 h-[400px] overflow-hidden z-[5]"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={
            {
              left: `${flake.leftPercent}%`,
              width: `${flake.sizePx}px`,
              height: `${flake.sizePx}px`,
              animationDuration: `${flake.durationSec}s`,
              animationDelay: `${flake.delaySec}s`,
              '--flake-drift': `${flake.driftPx}px`,
              '--flake-opacity': flake.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
