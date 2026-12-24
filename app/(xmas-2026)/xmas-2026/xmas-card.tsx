'use client';

import { useCallback, useState } from 'react';
import SmegToaster, { type ToasterPhase } from './smeg-toaster';
import SparkleBurst from './sparkle-burst';
import styles from './xmas-card.module.css';

export default function XmasCard() {
  const [toasterPopped, setToasterPopped] = useState(false);
  const [sparkleBurstKey, setSparkleBurstKey] = useState(0);

  const handleToasterPhaseChange = useCallback((phase: ToasterPhase) => {
    if (phase === 'popped') {
      setToasterPopped(true);
      setSparkleBurstKey(k => k + 1);
    } else {
      setToasterPopped(false);
    }
  }, []);

  return (
    <main className={styles.page}>
      <SparkleBurst active={toasterPopped} burstKey={sparkleBurstKey} />

      <div className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.greeting}>Merry Christmas Amy</h1>
          <p className={styles.tagline}>
            Who&apos;s ready for a
            <br />
            <em className={styles.taglinePunch}>hot and toasty new website!</em>
          </p>
        </header>

        <div className={styles.toasterWrap}>
          <SmegToaster
            inputImageSrc="/static/xmas-2026/duo-cutout.webp"
            outputImageSrc="/static/xmas-2026/mockup-tablet.webp"
            onPhaseChange={handleToasterPhaseChange}
          />
        </div>
      </div>
    </main>
  );
}
