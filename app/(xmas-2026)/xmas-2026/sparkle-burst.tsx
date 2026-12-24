'use client';

import type { CSSProperties } from 'react';
import styles from './sparkle-burst.module.css';

type SparkleShape = 'star4' | 'star8' | 'dot';

interface BurstSparkle {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  shape: SparkleShape;
  delayMs: number;
  durationMs: number;
  driftX: number;
  driftY: number;
  rotateDeg: number;
}

interface TwinkleSparkle {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  shape: SparkleShape;
  delayMs: number;
  durationMs: number;
}

const BURST_SPARKLES: BurstSparkle[] = [
  // Upper area around greeting & top
  { id: 'b1', x: 10, y: 9, size: 22, color: '#f4c44e', shape: 'star4', delayMs: 40, durationMs: 1200, driftX: -10, driftY: -26, rotateDeg: 45 },
  { id: 'b2', x: 26, y: 6, size: 14, color: '#ffdf7a', shape: 'star8', delayMs: 140, durationMs: 1100, driftX: -6, driftY: -22, rotateDeg: -35 },
  { id: 'b3', x: 52, y: 5, size: 20, color: '#e89b3c', shape: 'star4', delayMs: 90, durationMs: 1300, driftX: 4, driftY: -28, rotateDeg: 60 },
  { id: 'b4', x: 76, y: 8, size: 24, color: '#f4c44e', shape: 'star4', delayMs: 20, durationMs: 1250, driftX: 12, driftY: -24, rotateDeg: -50 },
  { id: 'b5', x: 91, y: 12, size: 15, color: '#d9534f', shape: 'star8', delayMs: 190, durationMs: 1150, driftX: 10, driftY: -20, rotateDeg: 40 },
  { id: 'b6', x: 18, y: 18, size: 10, color: '#ffffff', shape: 'dot', delayMs: 110, durationMs: 950, driftX: -8, driftY: -18, rotateDeg: 0 },
  { id: 'b7', x: 84, y: 19, size: 18, color: '#ffdf7a', shape: 'star4', delayMs: 260, durationMs: 1300, driftX: 8, driftY: -24, rotateDeg: 30 },

  // Upper-mid around the popped iPad
  { id: 'b8', x: 7, y: 28, size: 26, color: '#f4c44e', shape: 'star4', delayMs: 0, durationMs: 1350, driftX: -14, driftY: -30, rotateDeg: -40 },
  { id: 'b9', x: 22, y: 26, size: 16, color: '#7fa6a3', shape: 'star8', delayMs: 70, durationMs: 1150, driftX: -10, driftY: -26, rotateDeg: 55 },
  { id: 'b10', x: 36, y: 23, size: 20, color: '#ffdf7a', shape: 'star4', delayMs: 160, durationMs: 1200, driftX: -6, driftY: -32, rotateDeg: -30 },
  { id: 'b11', x: 65, y: 24, size: 22, color: '#e89b3c', shape: 'star4', delayMs: 50, durationMs: 1280, driftX: 8, driftY: -30, rotateDeg: 45 },
  { id: 'b12', x: 79, y: 29, size: 13, color: '#d9534f', shape: 'dot', delayMs: 130, durationMs: 1000, driftX: 12, driftY: -22, rotateDeg: 0 },
  { id: 'b13', x: 93, y: 31, size: 25, color: '#f4c44e', shape: 'star4', delayMs: 30, durationMs: 1320, driftX: 14, driftY: -28, rotateDeg: -55 },

  // Center burst right around the toaster slot & iPad edges
  { id: 'b14', x: 13, y: 40, size: 20, color: '#ffdf7a', shape: 'star8', delayMs: 80, durationMs: 1220, driftX: -16, driftY: -28, rotateDeg: 50 },
  { id: 'b15', x: 28, y: 37, size: 28, color: '#f4c44e', shape: 'star4', delayMs: 0, durationMs: 1400, driftX: -12, driftY: -34, rotateDeg: -45 },
  { id: 'b16', x: 48, y: 32, size: 18, color: '#ffffff', shape: 'star4', delayMs: 210, durationMs: 1100, driftX: 0, driftY: -30, rotateDeg: 35 },
  { id: 'b17', x: 72, y: 38, size: 28, color: '#f4c44e', shape: 'star4', delayMs: 15, durationMs: 1400, driftX: 14, driftY: -34, rotateDeg: 50 },
  { id: 'b18', x: 87, y: 43, size: 18, color: '#7fa6a3', shape: 'star8', delayMs: 120, durationMs: 1180, driftX: 14, driftY: -24, rotateDeg: -40 },
  { id: 'b19', x: 6, y: 52, size: 16, color: '#e89b3c', shape: 'star4', delayMs: 240, durationMs: 1250, driftX: -12, driftY: -20, rotateDeg: 35 },
  { id: 'b20', x: 94, y: 54, size: 22, color: '#ffdf7a', shape: 'star4', delayMs: 180, durationMs: 1300, driftX: 12, driftY: -22, rotateDeg: -35 },

  // Lower-mid around toaster body
  { id: 'b21', x: 16, y: 63, size: 24, color: '#f4c44e', shape: 'star4', delayMs: 100, durationMs: 1260, driftX: -12, driftY: -26, rotateDeg: -50 },
  { id: 'b22', x: 31, y: 58, size: 11, color: '#d9534f', shape: 'dot', delayMs: 280, durationMs: 1050, driftX: -8, driftY: -20, rotateDeg: 0 },
  { id: 'b23', x: 69, y: 59, size: 15, color: '#ffdf7a', shape: 'star8', delayMs: 220, durationMs: 1150, driftX: 10, driftY: -22, rotateDeg: 40 },
  { id: 'b24', x: 85, y: 66, size: 24, color: '#e89b3c', shape: 'star4', delayMs: 60, durationMs: 1300, driftX: 12, driftY: -24, rotateDeg: 45 },

  // Bottom area across the page
  { id: 'b25', x: 9, y: 77, size: 20, color: '#ffdf7a', shape: 'star4', delayMs: 310, durationMs: 1250, driftX: -8, driftY: -22, rotateDeg: 30 },
  { id: 'b26', x: 25, y: 84, size: 16, color: '#7fa6a3', shape: 'star8', delayMs: 380, durationMs: 1200, driftX: -6, driftY: -24, rotateDeg: -45 },
  { id: 'b27', x: 44, y: 88, size: 22, color: '#f4c44e', shape: 'star4', delayMs: 340, durationMs: 1320, driftX: 2, driftY: -26, rotateDeg: 55 },
  { id: 'b28', x: 64, y: 85, size: 12, color: '#d9534f', shape: 'dot', delayMs: 420, durationMs: 1050, driftX: 6, driftY: -18, rotateDeg: 0 },
  { id: 'b29', x: 80, y: 79, size: 22, color: '#f4c44e', shape: 'star4', delayMs: 290, durationMs: 1280, driftX: 8, driftY: -24, rotateDeg: -35 },
  { id: 'b30', x: 92, y: 87, size: 18, color: '#e89b3c', shape: 'star4', delayMs: 460, durationMs: 1200, driftX: 10, driftY: -20, rotateDeg: 40 },
];

const TWINKLE_SPARKLES: TwinkleSparkle[] = [
  { id: 't1', x: 14, y: 14, size: 15, color: '#f4c44e', shape: 'star4', delayMs: 400, durationMs: 2100 },
  { id: 't2', x: 86, y: 15, size: 14, color: '#ffdf7a', shape: 'star4', delayMs: 750, durationMs: 2400 },
  { id: 't3', x: 11, y: 34, size: 18, color: '#e89b3c', shape: 'star4', delayMs: 550, durationMs: 1900 },
  { id: 't4', x: 25, y: 29, size: 12, color: '#ffffff', shape: 'star8', delayMs: 900, durationMs: 2200 },
  { id: 't5', x: 75, y: 28, size: 16, color: '#f4c44e', shape: 'star4', delayMs: 650, durationMs: 2000 },
  { id: 't6', x: 89, y: 37, size: 15, color: '#ffdf7a', shape: 'star4', delayMs: 1050, durationMs: 2300 },
  { id: 't7', x: 18, y: 49, size: 13, color: '#7fa6a3', shape: 'star8', delayMs: 800, durationMs: 2500 },
  { id: 't8', x: 82, y: 50, size: 17, color: '#f4c44e', shape: 'star4', delayMs: 500, durationMs: 2150 },
  { id: 't9', x: 9, y: 69, size: 14, color: '#e89b3c', shape: 'star4', delayMs: 1150, durationMs: 2350 },
  { id: 't10', x: 90, y: 71, size: 14, color: '#ffdf7a', shape: 'star4', delayMs: 700, durationMs: 2050 },
  { id: 't11', x: 21, y: 86, size: 13, color: '#f4c44e', shape: 'star4', delayMs: 950, durationMs: 2250 },
  { id: 't12', x: 77, y: 88, size: 15, color: '#e89b3c', shape: 'star4', delayMs: 600, durationMs: 2450 },
];

function SparkleGlyph({ shape, color }: { shape: SparkleShape; color: string }) {
  if (shape === 'dot') {
    return (
      <svg viewBox="0 0 24 24" className={styles.glyph} aria-hidden="true">
        <circle cx="12" cy="12" r="6.5" fill={color} />
      </svg>
    );
  }

  if (shape === 'star8') {
    return (
      <svg viewBox="0 0 24 24" className={styles.glyph} aria-hidden="true">
        <path
          d="M12 0 L13.8 8.8 L20.5 3.5 L15.2 10.2 L24 12 L15.2 13.8 L20.5 20.5 L13.8 15.2 L12 24 L10.2 15.2 L3.5 20.5 L8.8 13.8 L0 12 L8.8 10.2 L3.5 3.5 L10.2 8.8 Z"
          fill={color}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={styles.glyph} aria-hidden="true">
      <path
        d="M12 0 C13.2 8.4 15.6 10.8 24 12 C15.6 13.2 13.2 15.6 12 24 C10.8 15.6 8.4 13.2 0 12 C8.4 10.8 10.8 8.4 12 0 Z"
        fill={color}
      />
    </svg>
  );
}

interface SparkleBurstProps {
  active: boolean;
  burstKey: number;
}

export default function SparkleBurst({ active, burstKey }: SparkleBurstProps) {
  if (!active) return null;

  return (
    <div key={burstKey} className={styles.overlay} aria-hidden="true">
      {BURST_SPARKLES.map(s => (
        <span
          key={s.id}
          className={styles.burstItem}
          style={
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              '--delay': `${s.delayMs}ms`,
              '--duration': `${s.durationMs}ms`,
              '--dx': `${s.driftX}px`,
              '--dy': `${s.driftY}px`,
              '--rot': `${s.rotateDeg}deg`,
            } as CSSProperties
          }
        >
          <SparkleGlyph shape={s.shape} color={s.color} />
        </span>
      ))}

      {TWINKLE_SPARKLES.map(s => (
        <span
          key={s.id}
          className={styles.twinkleItem}
          style={
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              '--delay': `${s.delayMs}ms`,
              '--duration': `${s.durationMs}ms`,
            } as CSSProperties
          }
        >
          <SparkleGlyph shape={s.shape} color={s.color} />
        </span>
      ))}
    </div>
  );
}
