'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './smeg-toaster.module.css';

export type ToasterPhase = 'idle' | 'toasting' | 'popped';

interface SmegToasterProps {
  /** Image shown going INTO the toaster (idle / before toasting) */
  inputImageSrc?: string;
  /** Image shown popping OUT of the toaster after toasting */
  outputImageSrc?: string;
  /** Called whenever the toaster phase changes */
  onPhaseChange?: (phase: ToasterPhase) => void;
}

function getDurationMs(level: number) {
  return Math.round((2.0 + (level - 1) * 0.5) * 1000);
}

export default function SmegToaster({ inputImageSrc, outputImageSrc, onPhaseChange }: SmegToasterProps) {
  const [phase, setPhase] = useState<ToasterPhase>('idle');
  const [justPopped, setJustPopped] = useState(false);
  const [dialLevel, setDialLevel] = useState(2);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recoilTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (recoilTimerRef.current) clearTimeout(recoilTimerRef.current);
    };
  }, []);

  function startToasting() {
    if (phase === 'toasting') return;
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (recoilTimerRef.current) clearTimeout(recoilTimerRef.current);

    setJustPopped(false);
    setPhase('toasting');

    toastTimerRef.current = setTimeout(() => {
      setPhase('popped');
      setJustPopped(true);
      recoilTimerRef.current = setTimeout(() => {
        setJustPopped(false);
      }, 450);
    }, getDurationMs(dialLevel));
  }

  function cancelToasting() {
    if (phase !== 'toasting') return;
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setPhase('idle');
  }

  function resetToaster() {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (recoilTimerRef.current) clearTimeout(recoilTimerRef.current);
    setJustPopped(false);
    setPhase('idle');
  }

  function cycleDial() {
    setDialLevel(prev => (prev >= 6 ? 1 : prev + 1));
  }

  const svgClassName = [
    styles.svg,
    phase === 'toasting' ? styles.isToasting : '',
    phase === 'popped' ? styles.isPopped : '',
    justPopped ? styles.justPopped : '',
  ]
    .filter(Boolean)
    .join(' ');

  const dialOffsetY = -(dialLevel - 1) * 22;
  const showingOutput = phase === 'popped';

  return (
    <div className={styles.stage}>
      <svg
        className={svgClassName}
        viewBox="36 -110 448 510"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive Retro Christmas-Red Toaster"
      >
        <defs>
          <linearGradient id="sage-body-horiz" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#82181d" />
            <stop offset="10%" stopColor="#a92026" />
            <stop offset="28%" stopColor="#cc2b31" />
            <stop offset="55%" stopColor="#b42228" />
            <stop offset="84%" stopColor="#971b21" />
            <stop offset="96%" stopColor="#791419" />
            <stop offset="100%" stopColor="#610f13" />
          </linearGradient>

          <linearGradient id="sage-body-vert" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
            <stop offset="18%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="68%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#33080a" stopOpacity="0.3" />
          </linearGradient>

          <radialGradient id="sage-highlight" cx="26%" cy="22%" r="48%">
            <stop offset="0%" stopColor="#ffd9db" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#f0757a" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#b42228" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="body-red-tint-grad" cx="50%" cy="6%" r="72%">
            <stop offset="0%" stopColor="#ffae34" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#ff6b1a" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#ff4d1a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="chrome-horiz" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6b7275" />
            <stop offset="7%" stopColor="#d6dcde" />
            <stop offset="16%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#a8b1b5" />
            <stop offset="50%" stopColor="#f2f5f6" />
            <stop offset="72%" stopColor="#c3cbce" />
            <stop offset="88%" stopColor="#ffffff" />
            <stop offset="96%" stopColor="#788084" />
            <stop offset="100%" stopColor="#4e5558" />
          </linearGradient>

          <linearGradient id="chrome-vert" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f7f9fa" />
            <stop offset="32%" stopColor="#cfd6d9" />
            <stop offset="58%" stopColor="#8b9498" />
            <stop offset="82%" stopColor="#e4e9eb" />
            <stop offset="100%" stopColor="#6c7478" />
          </linearGradient>

          <linearGradient id="chrome-top-plate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c8488" />
            <stop offset="15%" stopColor="#e5eaec" />
            <stop offset="35%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#cfd6d9" />
            <stop offset="85%" stopColor="#f4f7f8" />
            <stop offset="100%" stopColor="#6c7478" />
          </linearGradient>

          <radialGradient id="chrome-ball-grad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#e2e8ea" />
            <stop offset="58%" stopColor="#8a9398" />
            <stop offset="85%" stopColor="#434a4e" />
            <stop offset="100%" stopColor="#aeb7bb" />
          </radialGradient>

          <linearGradient id="dial-cyl-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6a7276" />
            <stop offset="18%" stopColor="#e8edef" />
            <stop offset="38%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#adb5b9" />
            <stop offset="90%" stopColor="#5e666a" />
            <stop offset="100%" stopColor="#3c4245" />
          </linearGradient>

          <linearGradient id="smeg-silver" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#e3e8ea" />
            <stop offset="52%" stopColor="#b8c2c6" />
            <stop offset="100%" stopColor="#f2f6f7" />
          </linearGradient>

          <radialGradient id="slot-glow-rad" cx="50%" cy="85%" r="60%">
            <stop offset="0%" stopColor="#fff0a6" stopOpacity="1" />
            <stop offset="28%" stopColor="#ff6b1a" stopOpacity="0.92" />
            <stop offset="62%" stopColor="#ff2e17" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ff2e17" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ground-shadow-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1b2423" stopOpacity="0.34" />
            <stop offset="62%" stopColor="#1b2423" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#1b2423" stopOpacity="0" />
          </radialGradient>

          <filter id="logo-bevel" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="1.4" stdDeviation="0.9" floodColor="#4a0c10" floodOpacity="0.52" />
          </filter>

          <filter id="glow-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" />
          </filter>

          <clipPath id="toast-slot-clip">
            <rect x="128" y="-110" width="264" height="276" />
          </clipPath>

          <clipPath id="dial-window-clip">
            <rect x="74" y="256" width="20" height="44" rx="5" />
          </clipPath>
        </defs>

        {/* 1. Ground shadow */}
        <ellipse cx="264" cy="376" rx="196" ry="18" fill="url(#ground-shadow-grad)" />

        {/* Main animated rig */}
        <g className={styles.bodyRig}>
          {/* 2. Chrome top plate & dark interior slots */}
          <g>
            <path
              d="M 122 168 C 134 152, 386 152, 398 168 L 402 176 L 118 176 Z"
              fill="url(#chrome-top-plate)"
              stroke="#8b9498"
              strokeWidth="0.8"
            />
            <rect x="158" y="159" width="204" height="7" rx="3.5" fill="#1e2224" />
            <rect x="148" y="164" width="224" height="9" rx="4" fill="#141718" />
          </g>

          {/* 3. Heating glow & shimmer */}
          <g className={styles.slotGlow}>
            <ellipse cx="260" cy="162" rx="118" ry="26" fill="url(#slot-glow-rad)" filter="url(#glow-blur)" />
            <rect x="154" y="160" width="212" height="10" rx="5" fill="#ff6e24" opacity="0.92" />
            <rect x="166" y="162" width="188" height="5" rx="2.5" fill="#ffe184" opacity="0.85" />
          </g>

          <g className={styles.heatShimmer} stroke="#ff7a3d" strokeWidth="2.2" fill="none" strokeLinecap="round">
            <path
              className={`${styles.shimmerWave} ${styles.shimmerWave1}`}
              d="M 195 148 Q 189 134, 195 120 T 195 92"
            />
            <path
              className={`${styles.shimmerWave} ${styles.shimmerWave2}`}
              d="M 260 144 Q 266 130, 260 116 T 260 86"
            />
            <path
              className={`${styles.shimmerWave} ${styles.shimmerWave3}`}
              d="M 325 148 Q 319 134, 325 120 T 325 92"
            />
          </g>

          {/* 4. Swappable toast slot: input image (goes in) -> output image (pops out) */}
          <g clipPath="url(#toast-slot-clip)">
            <g className={styles.toastMover}>
              {inputImageSrc || outputImageSrc ? (
                <>
                  {inputImageSrc && (
                    <image
                      href={inputImageSrc}
                      x="148"
                      y="-56"
                      width="224"
                      height="268"
                      preserveAspectRatio="xMidYMax meet"
                      opacity={showingOutput ? 0 : 1}
                    />
                  )}
                  {outputImageSrc && (
                    <image
                      href={outputImageSrc}
                      x="148"
                      y="-100"
                      width="224"
                      height="268"
                      preserveAspectRatio="xMidYMax meet"
                      opacity={showingOutput ? 1 : 0}
                    />
                  )}
                </>
              ) : showingOutput ? (
                /* Placeholder 2 — Pop-out image */
                <g>
                  <rect
                    x="174"
                    y="40"
                    width="172"
                    height="136"
                    rx="14"
                    fill="#fff4db"
                    stroke="#d49949"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                  <text
                    x="260"
                    y="98"
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="700"
                    fill="#7c3f11"
                    fontFamily="var(--font-sans), sans-serif"
                  >
                    Placeholder 2
                  </text>
                  <text
                    x="260"
                    y="120"
                    textAnchor="middle"
                    fontSize="11.5"
                    fill="#9e561c"
                    fontFamily="var(--font-sans), sans-serif"
                  >
                    (Pop-out image)
                  </text>
                </g>
              ) : (
                /* Placeholder 1 — Goes into the toaster */
                <g>
                  <rect
                    x="174"
                    y="40"
                    width="172"
                    height="136"
                    rx="14"
                    fill="#f7f4ec"
                    stroke="#8b9498"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                  <text
                    x="260"
                    y="98"
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="700"
                    fill="#2c3e3d"
                    fontFamily="var(--font-sans), sans-serif"
                  >
                    Placeholder 1
                  </text>
                  <text
                    x="260"
                    y="120"
                    textAnchor="middle"
                    fontSize="11.5"
                    fill="#647473"
                    fontFamily="var(--font-sans), sans-serif"
                  >
                    (Goes into toaster)
                  </text>
                </g>
              )}
            </g>
          </g>

          {/* 5. Chrome ball-knob lever (clickable) */}
          {/* biome-ignore lint/a11y/useSemanticElements: SVG interactive control */}
          <g
            className={styles.leverGroup}
            role="button"
            tabIndex={0}
            aria-label="Push toaster lever down"
            onClick={startToasting}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                startToasting();
              }
            }}
          >
            <path
              d="M 74 188 L 116 196 L 115 202 L 73 194 Z"
              fill="url(#chrome-vert)"
              stroke="#5b6367"
              strokeWidth="0.6"
            />
            <circle cx="68" cy="190" r="13.5" fill="url(#chrome-ball-grad)" stroke="#586064" strokeWidth="0.7" />
            <ellipse cx="64" cy="184" rx="4.5" ry="2.8" transform="rotate(-28 64 184)" fill="#ffffff" opacity="0.88" />
          </g>

          {/* 6. Rotary browning dial (clickable) */}
          {/* biome-ignore lint/a11y/useSemanticElements: SVG interactive control */}
          <g
            className={styles.clickable}
            role="button"
            tabIndex={0}
            aria-label={`Browning dial level ${dialLevel}`}
            onClick={cycleDial}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                cycleDial();
              }
            }}
          >
            <path
              d="M 92 250 L 106 248 L 106 308 L 92 306 Z"
              fill="url(#chrome-vert)"
              stroke="#586064"
              strokeWidth="0.7"
            />
            <rect
              x="72"
              y="253"
              width="22"
              height="50"
              rx="6"
              fill="url(#dial-cyl-grad)"
              stroke="#586064"
              strokeWidth="0.8"
            />
            <line x1="76" y1="254" x2="76" y2="302" stroke="#ffffff" strokeWidth="0.8" opacity="0.5" />
            <line x1="90" y1="254" x2="90" y2="302" stroke="#3a4044" strokeWidth="0.8" opacity="0.35" />

            <g clipPath="url(#dial-window-clip)">
              <g
                className={styles.dialStrip}
                style={{ transform: `translateY(${dialOffsetY}px)` }}
                fontFamily="var(--font-sans), sans-serif"
                fontSize="11"
                fontWeight="700"
                fill="#262c2e"
                textAnchor="middle"
              >
                <text x="83" y="282">
                  1
                </text>
                <circle cx="83" cy="292" r="1.2" fill="#4b5357" />
                <text x="83" y="304">
                  2
                </text>
                <circle cx="83" cy="314" r="1.2" fill="#4b5357" />
                <text x="83" y="326">
                  3
                </text>
                <circle cx="83" cy="336" r="1.2" fill="#4b5357" />
                <text x="83" y="348">
                  4
                </text>
                <circle cx="83" cy="358" r="1.2" fill="#4b5357" />
                <text x="83" y="370">
                  5
                </text>
                <circle cx="83" cy="380" r="1.2" fill="#4b5357" />
                <text x="83" y="392">
                  6
                </text>
              </g>
            </g>

            <rect x="72" y="253" width="22" height="12" rx="5" fill="#000000" opacity="0.16" pointerEvents="none" />
            <rect x="72" y="291" width="22" height="12" rx="5" fill="#000000" opacity="0.22" pointerEvents="none" />
          </g>

          {/* 7. Front matte sage-green SMEG body (clickable to toast) */}
          {/* biome-ignore lint/a11y/useSemanticElements: SVG interactive control */}
          <g
            className={phase !== 'toasting' ? styles.clickable : undefined}
            role="button"
            tabIndex={0}
            aria-label={phase === 'popped' ? 'Reset toaster' : 'Click toaster to toast'}
            onClick={() => {
              if (phase === 'popped') {
                resetToaster();
              } else {
                startToasting();
              }
            }}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (phase === 'popped') {
                  resetToaster();
                } else {
                  startToasting();
                }
              }
            }}
          >
            <path
              d="M 118 168 C 165 162, 355 162, 402 168 C 398 173, 122 173, 118 168 Z"
              fill="url(#chrome-horiz)"
              stroke="#6f787c"
              strokeWidth="0.6"
            />
            <path
              d="M 122 168 C 104 172, 95 210, 92 268 L 88 334 C 88 344, 102 350, 126 352 C 200 358, 320 358, 394 352 C 418 350, 432 344, 432 334 L 428 268 C 425 210, 416 172, 398 168 C 340 163, 180 163, 122 168 Z"
              fill="url(#sage-body-horiz)"
            />
            <path
              d="M 122 168 C 104 172, 95 210, 92 268 L 88 334 C 88 344, 102 350, 126 352 C 200 358, 320 358, 394 352 C 418 350, 432 344, 432 334 L 428 268 C 425 210, 416 172, 398 168 C 340 163, 180 163, 122 168 Z"
              fill="url(#sage-body-vert)"
            />
            <path
              d="M 122 168 C 104 172, 95 210, 92 268 L 88 334 C 88 344, 102 350, 126 352 C 200 358, 320 358, 394 352 C 418 350, 432 344, 432 334 L 428 268 C 425 210, 416 172, 398 168 C 340 163, 180 163, 122 168 Z"
              fill="url(#sage-highlight)"
            />
            <path
              className={styles.bodyHeatTint}
              d="M 122 168 C 104 172, 95 210, 92 268 L 88 334 C 88 344, 102 350, 126 352 C 200 358, 320 358, 394 352 C 418 350, 432 344, 432 334 L 428 268 C 425 210, 416 172, 398 168 C 340 163, 180 163, 122 168 Z"
              fill="url(#body-red-tint-grad)"
            />

            {/* Cancel button beside dial */}
            {/* biome-ignore lint/a11y/useSemanticElements: SVG interactive control */}
            <g
              className={styles.clickable}
              role="button"
              tabIndex={0}
              aria-label="Cancel toasting"
              onClick={e => {
                e.stopPropagation();
                cancelToasting();
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  cancelToasting();
                }
              }}
            >
              <ellipse cx="99" cy="282" rx="5.2" ry="8.5" fill="url(#chrome-vert)" stroke="#4c5458" strokeWidth="0.9" />
              <ellipse cx="98.5" cy="282" rx="3.2" ry="5.8" fill="#eef2f3" stroke="#7d868a" strokeWidth="0.5" />
            </g>

            {/* 8. X M A S chrome badge (retro SMEG style) */}
            <g filter="url(#logo-bevel)" fill="url(#smeg-silver)">
              <path d="M 180.5 246 H 185 L 190.5 251.9 L 196 246 H 200.5 L 193 254.1 L 200.5 262.2 H 196 L 190.5 256.3 L 185 262.2 H 180.5 L 188 254.1 Z" />
              <path d="M 229 262.2 V 246 H 233.6 L 239.5 256.2 L 245.4 246 H 250 V 262.2 H 246.2 V 251.4 L 240.8 260.4 H 238.2 L 232.8 251.4 V 262.2 Z" />
              <path
                fillRule="evenodd"
                d="M 278.5 262.2 L 286.3 246 H 290.7 L 298.5 262.2 H 294.3 L 292.6 258.5 H 284.4 L 282.7 262.2 Z M 285.8 255.5 H 291.2 L 288.5 249.8 Z"
              />
              <path d="M 327.5 246 H 341.5 C 344 246, 345 247, 345 249.2 V 250 H 341.3 V 249 H 329.7 V 252.8 H 341.7 C 344.3 252.8, 345.5 254, 345.5 256.5 V 258.5 C 345.5 261, 344.3 262.2, 341.7 262.2 H 328.5 C 326 262.2, 325 261, 325 258.8 V 257.8 H 328.7 V 259 H 341.5 V 255.8 H 329.1 C 326.5 255.8, 325.5 254.6, 325.5 252.2 V 249.4 C 325.5 247.2, 326.5 246, 327.5 246 Z" />
            </g>

            {/* 9. Chrome base trim & feet */}
            <g>
              <path
                d="M 88 334 C 88 344, 102 350, 126 352 C 200 358, 320 358, 394 352 C 418 350, 432 344, 432 334"
                fill="none"
                stroke="#222a2a"
                strokeWidth="1.4"
              />
              <path
                d="M 88 334 C 88 344, 102 350, 126 352 C 200 358, 320 358, 394 352 C 418 350, 432 344, 432 334 L 432 348 C 432 356, 422 361, 412 362 L 406 373 C 404 377, 396 378, 391 376 L 383 365 C 316 370, 204 370, 137 365 L 129 376 C 124 378, 116 377, 114 373 L 108 362 C 98 361, 88 356, 88 348 Z"
                fill="url(#chrome-horiz)"
                stroke="#687074"
                strokeWidth="0.8"
              />
              <path
                d="M 104 352 C 185 360, 335 360, 416 352"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.3"
                opacity="0.72"
              />
            </g>
          </g>
        </g>
      </svg>

      <div className={styles.controls}>
        {phase === 'popped' ? (
          <button type="button" className={styles.actionButton} onClick={resetToaster}>
            Toast Again
          </button>
        ) : (
          <button type="button" className={styles.actionButton} onClick={startToasting} disabled={phase === 'toasting'}>
            {phase === 'toasting' ? 'Toasting...' : 'Push Lever'}
          </button>
        )}
        <span className={styles.hint}>
          {phase === 'idle' && 'Tap the toaster or lever to toast'}
          {phase === 'toasting' && `Toasting at level ${dialLevel}...`}
          {phase === 'popped' && 'Ding! Fresh out of the toaster'}
        </span>
      </div>
    </div>
  );
}
