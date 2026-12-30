'use client';

import Image from 'next/image';
import { useId, useState } from 'react';
import { flashcardTiming } from './trendlab-timing';
import styles from './trendlab-sample.module.css';

const drafts = ['Original draft', 'Sample fit'] as const;
const lengthInSeconds = 30;
const examples = drafts.map((name, index) => {
  const { beats, budget, spoken } = flashcardTiming(lengthInSeconds, index === 1);
  return { name, spoken, shots: [...beats, { start: budget, line: 'Knovus logo · silent' }] };
});

export function TimingComparison() {
  const [position, setPosition] = useState(15);
  const id = useId();
  return (
    <div className={styles.comparison}>
      <label htmlFor={id}>Compare cuts at <strong>{position} s</strong></label>
      <input id={id} type="range" min={0} max={lengthInSeconds} value={position}
        aria-valuetext={position + ' seconds'} onChange={event => setPosition(event.target.valueAsNumber)} />
      <div role="status" aria-atomic="true">
        {examples.map(({ name, spoken, shots }) => {
          const active = shots.reduce((current, shot) => shot.start <= position ? shot : current);
          return (
            <div key={name} className={styles.track}>
              <div>{name} <span>~{spoken} s speech</span></div>
              <div className={styles.cuts} aria-hidden="true">
                {shots.map((shot, index) => (
                  <i key={shot.start} data-active={shot === active} style={{ flex: (shots[index + 1]?.start ?? lengthInSeconds) - shot.start }} />
                ))}
              </div>
              <div className={styles.lines}>
                {shots.map(shot => <span key={shot.start} aria-hidden={shot !== active}>{shot.line}</span>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TrendLabSample({ compact = false }: { compact?: boolean }) {
  const [fit, setFit] = useState(false);
  const [duration, setDuration] = useState(30);
  const sliderId = useId();
  const { beats, budget, spoken, gap, feedback } = flashcardTiming(duration, fit);
  return (
    <figure className={styles.demo}>
      <div className={styles.editor}>
        <div className={styles.hook}>
          <blockquote>{beats[0].line}</blockquote>
          <Image src="/media/trendlab-ai/mascot.png" alt="" width={360} height={360} unoptimized />
        </div>
        <div className={styles.options} role="group" aria-label="Compare script versions">
          <button type="button" aria-pressed={!fit} onClick={() => setFit(false)}>{drafts[0]}</button>
          <button type="button" aria-pressed={fit} onClick={() => setFit(true)}>{drafts[1]}</button>
        </div>
        <label htmlFor={sliderId}>Video length <strong>{duration} s</strong></label>
        <input id={sliderId} type="range" min={5} max={45} value={duration}
          aria-valuetext={duration + ' seconds'} onChange={event => setDuration(event.target.valueAsNumber)} />
        <div className={styles.bar} aria-hidden="true">
          <span style={{ width: Math.min(spoken, budget) / duration * 100 + '%' }} />
          <i style={{ width: 100 / duration + '%' }} />
        </div>
        <div className={styles.pacing} role="status" aria-atomic="true">
          <span>{spoken.toFixed(1)} s speech</span>
          <span data-over={gap < 0}>{Math.abs(gap).toFixed(1)} s {gap < 0 ? 'over' : 'spare'}</span>
          <span>1 s logo</span>
          {!compact && <div className={styles.feedback}>{feedback}</div>}
        </div>
        {!compact && (
          <details className={styles.script}>
            <summary>Read the timed script</summary>
            <ol>
              {beats.map(({ start, line }) => <li key={line}><time dateTime={'PT' + start + 'S'}>{start.toFixed(1)} s</time>{line}</li>)}
              <li><time dateTime={'PT' + budget + 'S'}>{budget} s</time>Knovus logo · silent</li>
            </ol>
          </details>
        )}
      </div>
      <figcaption>Prewritten sample v1.2 · 150 words/min{!compact && ' · Live demo v1.1.2'}</figcaption>
    </figure>
  );
}
