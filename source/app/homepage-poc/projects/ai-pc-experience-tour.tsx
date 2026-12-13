'use client';

import Image from 'next/image';
import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import type { aiPcTour } from './ai-pc-content';
import styles from './ai-pc-experience-tour.module.css';

const interactiveLayout = '(min-width: 720px) and (scripting: enabled)';

function subscribeToLayout(onChange: () => void) {
  const query = window.matchMedia(interactiveLayout);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const getLayout = () => window.matchMedia(interactiveLayout).matches;
const getServerLayout = () => false;

export function AiPcExperienceTour({ steps }: { steps: typeof aiPcTour }) {
  const [current, setCurrent] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const interactive = useSyncExternalStore(subscribeToLayout, getLayout, getServerLayout);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, from: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowRight': next = (from + 1) % steps.length; break;
      case 'ArrowLeft': next = (from - 1 + steps.length) % steps.length; break;
      case 'Home': next = 0; break;
      case 'End': next = steps.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setCurrent(next);
    buttons.current[next]?.focus({ preventScroll: true });
  }

  return <div className={styles.tour}>
    <div className={styles.tabs} role="tablist" aria-label="Product experience steps">
      {steps.map((step, i) =>
        <button key={step.label} type="button" role="tab" id={`aipc-tab-${i}`}
          aria-controls={`aipc-panel-${i}`} aria-selected={current === i}
          tabIndex={current === i ? 0 : -1} ref={el => { buttons.current[i] = el; }}
          onClick={() => setCurrent(i)} onKeyDown={event => navigate(event, i)}>
          {step.label}
        </button>
      )}
    </div>
    {steps.map((step, i) =>
      <div key={step.label} id={`aipc-panel-${i}`} className={styles.panel} data-current={i === current}
        role={interactive ? 'tabpanel' : undefined} aria-labelledby={interactive ? `aipc-tab-${i}` : undefined}>
        <figure className={styles.frame}>
          <a className={styles.original} href={step.image} target="_blank" rel="noreferrer"
            aria-label={`Open original screenshot: ${step.label} (new tab)`}>
            <Image src={step.image} width={800} height={500} alt={step.alt} loading="lazy" unoptimized />
            <span aria-hidden="true">View original ↗</span>
          </a>
          <figcaption className={styles.caption}>
            <span className={styles.stepLabel}>{String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')} · {step.label}</span>
            <h4>{step.title}</h4>
            <p>{step.description}</p>
          </figcaption>
        </figure>
      </div>
    )}
  </div>;
}
