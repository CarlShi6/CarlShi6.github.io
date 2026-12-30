'use client';

import { useId, useRef } from 'react';
import styles from './luggage-helper-visual.module.css';

const steps = ['01 / Set the trip', '02 / Check an item', '03 / See the whole bag'];

export function LuggageHelperVisual() {
  const id = useId();
  const controls = useRef<(HTMLInputElement | null)[]>([]);

  function showStep(index: number) {
    const control = controls.current[index];
    control?.click();
    control?.focus({ preventScroll: true });
  }

  return <div className={styles.showcase} role="group" aria-label="Luggage Helper visual redesign based on the existing mobile prototype">
    <div className={styles.demo}>
      <div className={styles.steps} role="radiogroup" aria-label="Luggage Helper screens">
        {steps.map((step, index) =>
          <label key={step}>
            <input type="radio" name={id} value={index} defaultChecked={index === 0}
              aria-controls={`${id}-screen-${index}`} ref={input => { controls.current[index] = input; }} />
            <span>{step}</span>
          </label>
        )}
      </div>

      <div className={styles.phone}>
        <div className={styles.status} aria-hidden="true"><span>9:41</span><span>●●● ▰</span></div>
        <div className={styles.screens}>
          <div id={`${id}-screen-0`} className={styles.trip}>
            <div className={styles.appHeader}>Luggage Helper</div>
            <div className={styles.screenBody}>
              <h2>Where are you headed?</h2>
              <div className={styles.route}>
                <div><small>From</small><b>JFK</b><span>New York</span></div>
                <i aria-hidden="true">→</i>
                <div><small>To</small><b>PVG</b><span>Shanghai</span></div>
              </div>
              <div className={styles.field}><span>Checked luggage limit</span><strong>23 <small>kg</small></strong></div>
              <button type="button" className={styles.primaryAction} onClick={() => showStep(1)}>
                Continue to packing <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div id={`${id}-screen-1`} className={styles.item}>
            <div className={styles.appHeader}>Add an item</div>
            <div className={styles.screenBody}>
              <h2>Know before you pack.</h2>
              <div className={styles.itemInfo}>
                <b>18650 lithium-ion battery</b>
                <small>Photo analysis · Estimated 0.1 kg</small>
              </div>
              <div className={styles.warning}>
                <strong>Check carrying rules</strong>
                <p>Spare lithium batteries are generally kept in carry-on luggage. Verify your airline’s policy before travel.</p>
              </div>
              <button type="button" className={styles.primaryAction} onClick={() => showStep(2)}>
                Add to packing list <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div id={`${id}-screen-2`} className={styles.bag}>
            <div className={styles.appHeader}>My luggage · JFK → PVG</div>
            <div className={styles.screenBody}>
              <h2>Your bag at a glance.</h2>
              <div className={styles.weight}>
                <div><span>Packed weight</span><strong>3.9 <small>/ 23 kg</small></strong></div>
                <div className={styles.progress} aria-hidden="true"><i /></div>
                <small>19.1 kg remaining</small>
              </div>
              <div className={styles.listHead}><b>Items in luggage</b><span>5 items</span></div>
              <div className={styles.itemRow}>Shirt, jeans, T-shirt, sweater</div>
              <button type="button" className={styles.review} onClick={() => showStep(1)}>
                <span>18650 battery<small>1 item needs a carrying-rule check</small></span>
                <span aria-hidden="true">→</span>
              </button>
              <div className={styles.checklist}><b>Packing checklist</b><small>Review what is still needed</small></div>
            </div>
          </div>
        </div>
        <div className={styles.homeIndicator} aria-hidden="true" />
      </div>

      <p className={styles.disclosure}>Untested redesign. The original tested screens are below.</p>
    </div>
  </div>;
}
