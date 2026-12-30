'use client';

import Image from 'next/image';
import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import type { aiPcTour } from './ai-pc-content';
import styles from './ai-pc-experience-tour.module.css';

const wideLayout = '(min-width: 920px)';

function subscribeToLayout(onChange: () => void) {
  const query = window.matchMedia(wideLayout);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const getLayout = () => window.matchMedia(wideLayout).matches;
const getServerLayout = () => false;

type TourProps = {
  steps: typeof aiPcTour;
  id?: string;
  label?: string;
};

export function AiPcExperienceTour({ steps, id = 'aipc', label = 'Product experience steps' }: TourProps) {
  const [current, setCurrent] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const vertical = useSyncExternalStore(subscribeToLayout, getLayout, getServerLayout);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, from: number) {
    let next: number;
    if (!vertical && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) return;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight': next = (from + 1) % steps.length; break;
      case 'ArrowUp':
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
    <div className={styles.tabs} role="tablist" aria-label={label} aria-orientation={vertical ? 'vertical' : 'horizontal'}>
      {steps.map((step, i) =>
        <button key={step.label} type="button" role="tab" id={`${id}-tab-${i}`}
          aria-controls={`${id}-panel-${i}`} aria-selected={current === i}
          tabIndex={current === i ? 0 : -1} ref={el => { buttons.current[i] = el; }}
          onClick={() => setCurrent(i)} onKeyDown={event => navigate(event, i)}>
          <Image src={step.image} alt="" width={160} height={100} loading="lazy" unoptimized />
          {step.label}
        </button>
      )}
    </div>
    {steps.map((step, i) =>
      <div key={step.label} id={`${id}-panel-${i}`} className={styles.panel} data-current={i === current}
        role="tabpanel" aria-labelledby={`${id}-tab-${i}`}>
        <figure className={styles.frame}>
          <a className={styles.original} href={step.image} target="_blank" rel="noreferrer"
            aria-label={`Open original screenshot: ${step.title} (new tab)`}>
            <Image src={step.image} width={800} height={500} alt={step.alt} loading="lazy" unoptimized />
          </a>
          <figcaption className={styles.caption}>
            <strong>{step.title}</strong>
            <span>{step.description}</span>
          </figcaption>
        </figure>
      </div>
    )}
  </div>;
}
