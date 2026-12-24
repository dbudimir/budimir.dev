'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';
import styles from './concepts.module.css';
import SmegToaster, { type ToasterPhase } from '../smeg-toaster';
import SparkleBurst from '../sparkle-burst';

const CONCEPTS = [
  { id: 'concept-1', label: 'Concept 1' },
  { id: 'concept-2', label: 'Concept 2' },
  { id: 'concept-3', label: 'Concept 3' },
] as const;

type ConceptId = (typeof CONCEPTS)[number]['id'];

export default function ConceptsStage() {
  const [active, setActive] = useState<ConceptId>('concept-1');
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

  const current = CONCEPTS.find(c => c.id === active) ?? CONCEPTS[0];

  return (
    <main className={styles.page}>
      <nav className={styles.toolbar} aria-label="Concepts">
        {CONCEPTS.map(concept => (
          <button
            key={concept.id}
            type="button"
            className={`${styles.tab} ${active === concept.id ? styles.tabActive : ''}`}
            onClick={() => setActive(concept.id)}
            aria-pressed={active === concept.id}
          >
            {concept.label}
          </button>
        ))}
      </nav>

      <section className={styles.frame} aria-label={`${current.label} mobile canvas`}>
        {active === 'concept-1' && (
          <div className={styles.conceptOne}>
            <header className={styles.conceptOneHeader}>
              <h1 className={styles.greeting}>Merry Christmas Amy</h1>
              <p className={styles.tagline}>
                Caught yah a fresh one... <em className={styles.taglinePunch}>a fresh website...!</em>
              </p>
            </header>

            <div className={styles.catchVisual}>
              <Image
                src="/static/xmas-2026/david-holding-laptop.webp"
                alt="David holding up a laptop displaying Amy's new website"
                width={1600}
                height={1677}
                priority
                className={styles.catchImage}
              />
            </div>
          </div>
        )}

        {active === 'concept-2' && (
          <div className={styles.conceptTwo}>
            <SparkleBurst active={toasterPopped} burstKey={sparkleBurstKey} />

            <header className={styles.conceptHeader}>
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
        )}

        {active === 'concept-3' && (
          <div className={styles.conceptStub}>
            <h1 className={styles.greeting}>Merry Christmas Amy</h1>
            <span className={styles.stubLabel}>Concept 3</span>
          </div>
        )}
      </section>
    </main>
  );
}
