import Image from 'next/image';
import { aiPcCase, aiPcTour } from './ai-pc-content';
import { AiPcExperienceTour } from './ai-pc-experience-tour';
import { AiPcLiveLink } from './ai-pc-live-link';
import styles from './ai-pc-case-content.module.css';

const modelComparison = [
  ['Case type', 'Mesh mid-tower', 'Dual-chamber', 'Dual-chamber'],
  ['Glass panels', 'Side', 'Front + side', 'Front + side'],
  ['GPU fan count', '3 · guessed', 'Unknown', 'Not visible'],
  ['Top case fans', '3 · radiator fans', '0', '0'],
];

const feedback = [
  { label: 'Single read, streamed', seconds: 10.8 },
  { label: 'Added a fast appearance read', seconds: 5.6 },
  { label: 'Ran the PC check in parallel', seconds: 2.5 },
];

const photoReadFrames = [
  {
    label: 'Outlines', image: '/media/ai-pc-build-advisor/v3/photo-read-outlines.jpg',
    alt: 'Outlines in the 3D editor before the first parts arrive',
    title: 'Some parts stay hidden',
    description: 'The CPU and power supply are out of view, so their slots stay blank.',
  },
  {
    label: 'First parts', image: '/media/ai-pc-build-advisor/v3/photo-read-arrival.jpg',
    alt: 'The draft with the case, graphics card and cooler in place',
    title: 'The first parts appear',
    description: 'The motherboard and memory are still loading, but the builder can already rotate the draft.',
  },
  {
    label: 'Matches', image: '/media/ai-pc-build-advisor/v3/photo-read-complete.jpg',
    alt: 'Optional catalog matches alongside the completed draft',
    title: 'Five parts have possible matches',
    description: 'The builder chooses which models to use. None are preselected.',
  },
];

const matchingImage = '/media/ai-pc-build-advisor/v3/photo-read-matching.jpg';

export function AiPcCaseContent() {
  return <div className={styles.case}>
    <section className={styles.split} aria-labelledby="aipc-opportunity">
      <h2 id="aipc-opportunity">Why this part?</h2>
      <div>
        <p>Two of three early testers wanted to know why the advisor recommended a part. I dropped checkout and focused on comparing price and performance.</p>
        <details className={styles.history}>
          <summary>Earlier prototype · June–August 2026</summary>
          <p>I interviewed five people and tested the prototype with three. The first release included 37 merged pull requests.</p>
          <a href="/media/ai-pc-build-advisor/working-recommendation-review.png" target="_blank" rel="noreferrer">Original recommendations ↗</a>
        </details>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="aipc-tour">
      <h2 id="aipc-tour">From a PC photo to a shopping list</h2>
      <p className={styles.note}>Sample build · 3D proportions estimated.</p>
      <AiPcExperienceTour steps={aiPcTour} />
    </section>

    <section className={styles.section} aria-labelledby="aipc-decisions">
      <div className={styles.split}>
        <div>
          <h2 id="aipc-decisions">Which model is in the photo?</h2>
          <p>{aiPcCase.problem}</p>
          <p>Only the case matched my catalog. I added 21 parts from manufacturer data and tried the same photo again. This time the advisor suggested two motherboards and three coolers.</p>
        </div>
        <figure className={styles.matchEvidence}>
          <a href={matchingImage} target="_blank" rel="noreferrer" aria-label="Open original matching screenshot (new tab)">
            <Image src={matchingImage} alt="The advisor flags uncertain text and leaves the model choice open" width={1080} height={675} unoptimized />
          </a>
          <figcaption>Uncertain text gets a “may be misread” label. Missing prices stay blank.</figcaption>
        </figure>
      </div>

      <article className={styles.split}>
        <div>
          <h3>Four misreads on one photo</h3>
          <p>Changing the prompt fixed one error. I compared two models, added checks for conflicting details and made the draft editable.</p>
        </div>
        <div>
          <div className={styles.tableWrap} role="region" aria-label="Single-photo model comparison" tabIndex={0}>
            <table>
              <caption>One real photo · Local evaluation, November 2026</caption>
              <thead><tr><th scope="col">Field</th><th scope="col">GPT-4.1-mini</th><th scope="col">GPT-5.4</th><th scope="col">Observed</th></tr></thead>
              <tbody>{modelComparison.map(([field, ...values]) =>
                <tr key={field}><th scope="row">{field}</th>{values.map((value, i) => <td key={i}>{value}</td>)}</tr>
              )}</tbody>
            </table>
          </div>
          <p className={styles.note}>GPT-5.4 matched all four observations at about $0.04 per read, up from $0.005. This single test is not a general accuracy benchmark.</p>
        </div>
      </article>

      <article className={styles.split}>
        <div>
          <h3 id="aipc-timing">Editing before analysis finishes</h3>
          <p>I ran a quick visual check alongside the full analysis. Builders can rotate the draft and choose parts without losing their edits when the results arrive.</p>
        </div>
        <figure className={styles.timing}>
          <figcaption>Time to first 3D part on the same photo</figcaption>
          <ol>{feedback.map(item =>
            <li key={item.label}>
              <span>{item.label}</span>
              <div><i style={{ width: `${item.seconds / 10.8 * 100}%` }} aria-hidden="true" /><b>{item.seconds} s</b></div>
            </li>
          )}</ol>
          <p className={styles.note}>Running both checks raised the cost from about $0.033 to $0.041 per photo.</p>
        </figure>
      </article>

      <section className={styles.recording} aria-labelledby="aipc-real-photo-read">
        <h3 id="aipc-real-photo-read">Three frames from the recorded test</h3>
        <AiPcExperienceTour id="aipc-read" label="Recorded photo analysis" steps={photoReadFrames} />
      </section>
    </section>

    <section className={styles.split} aria-labelledby="aipc-current-state">
      <h2 id="aipc-current-state">Does the shopping list follow each swap?</h2>
      <div>
        <p>{aiPcCase.outcome}</p>
        <AiPcLiveLink />
        <p className={styles.note}>I set the acceptance criteria, chose the model, compared costs and reviewed the AI-assisted code.</p>
      </div>
    </section>
  </div>;
}
