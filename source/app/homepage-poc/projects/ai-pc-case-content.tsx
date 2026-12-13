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
  { label: '+ Fast appearance read', seconds: 5.6 },
  { label: '+ PC check in parallel', seconds: 2.5 },
];

const photoReadFrames = [
  { image: 'photo-read-outlines.jpg', title: 'Reading the visible parts.', description: 'Dashed outlines hold space for visible components. CPU, storage and power supply remain open for the user to add.' },
  { image: 'photo-read-arrival.jpg', title: 'Useful feedback before the read is complete.', description: 'The case, GPU and cooler appear while the motherboard and memory are still being read. The Studio remains available to explore.' },
  { image: 'photo-read-complete.jpg', title: 'A visual draft, with uncertainty still visible.', description: 'The completed read labels proportions as estimated and offers five parts for optional model matching. These are matching opportunities, not five confirmed identifications.' },
];

function EvidenceImage({ file, alt }: { file: string; alt: string }) {
  const image = `/media/ai-pc-build-advisor/v3/${file}`;
  return <a className={styles.imageLink} href={image} target="_blank" rel="noreferrer" aria-label={`Open original screenshot: ${alt} (new tab)`}>
    <Image src={image} alt={alt} width={1080} height={675} unoptimized />
    <span aria-hidden="true">View original ↗</span>
  </a>;
}

export function AiPcCaseContent() {
  return <div className={styles.case}>
    <section className={styles.section} aria-labelledby="aipc-opportunity">
      <span className={styles.eyebrow}>01 · First version</span>
      <h3 id="aipc-opportunity">Why did the advisor pick this part?</h3>
      <p>My first version suggested compatible parts within a budget. Two of three early testers wanted to know why the advisor picked certain parts. I made price and performance easier to compare and removed direct checkout from scope.</p>
      <details className={styles.history}><summary>Earlier prototype · June–August 2026</summary><p>The first version included five user interviews, three prototype testers and 37 merged pull requests. I deployed it on Cloudflare, where it reached about 100 cumulative visitors.</p><a href="/media/ai-pc-build-advisor/working-recommendation-review.png" target="_blank" rel="noreferrer">View the earlier recommendation workspace ↗</a></details>
    </section>

    <section className={styles.section} aria-labelledby="aipc-tour">
      <span className={styles.eyebrow}>02 · Second prototype</span>
      <h3 id="aipc-tour">From a PC photo to a shopping list</h3>
      <p>{aiPcCase.problem}</p>
      <ol className={styles.flow} aria-label="Photo-to-build experience">
        {['Photo', 'Appearance', '3D draft', 'Candidates', 'User confirms', 'Studio + plan'].map((step, index) => <li key={step}><small>{String(index + 1).padStart(2, '0')}</small>{step}</li>)}
      </ol>
      <AiPcExperienceTour steps={aiPcTour} />
      <p className={styles.note}>Showcase sample · 3D proportions estimated. The tests below use a real photo.</p>
    </section>

    <section className={styles.section} aria-labelledby="aipc-decisions">
      <span className={styles.eyebrow}>03 · Three product decisions</span>
      <h3 id="aipc-decisions">What should the AI decide?</h3>

      <article className={styles.decision}>
        <header><span className={styles.eyebrow}>Decision 01 · Trust</span><h4>Separate appearance from identity.</h4></header>
        <div className={styles.decisionBody}>
          <p>In my first test, only the case matched a catalog entry. I added 21 parts from manufacturer data and used visible features to suggest possible matches. I kept exact model selection optional.</p>
          <dl className={styles.trust}>
            <div><dt>What the photo shows</dt><dd>Case shape, glass, colors and visible component layout → an editable visual draft.</dd></div>
            <div><dt>What the user confirms</dt><dd>Candidate model, hidden parts and final choices → the build and shopping plan.</dd></div>
          </dl>
          <p className={styles.note}>Replaying the same photo surfaced two motherboard candidates and three possible coolers. Unknown prices stay blank and incomplete checks read “not checked”.</p>
          <figure className={styles.matchEvidence}>
            <EvidenceImage file="photo-read-matching.jpg" alt="Real-photo read replay: optional part matching with AI guesses, visible text and no automatically selected model" />
            <figcaption><strong>The user picks the model.</strong><p>The interface flags uncertain text as “may be misread” and leaves candidates unselected.</p></figcaption>
          </figure>
        </div>
      </article>

      <article className={styles.decision}>
        <header><span className={styles.eyebrow}>Decision 02 · Evaluation</span><h4>Compare models before rewriting another prompt.</h4></header>
        <div className={styles.decisionBody}>
          <p>Prompt changes fixed only one of four misreads. I compared two models on the same real photo, then paired the stronger result with contradiction rules and an editable appearance panel.</p>
          <div className={styles.tableWrap} role="region" aria-label="Single-photo model comparison" tabIndex={0}>
            <table><caption>Four inspected fields · One real photo · Local evaluation, November 2026</caption><thead><tr><th scope="col">Field</th><th scope="col">GPT-4.1-mini</th><th scope="col">GPT-5.4</th><th scope="col">Observed</th></tr></thead><tbody>{modelComparison.map(([field, ...values]) => <tr key={field}><th scope="row">{field}</th>{values.map((value, i) => <td key={i}>{value}</td>)}</tr>)}</tbody></table>
          </div>
          <p className={styles.note}>Four incorrect appearance fields became zero in this one comparison. Cost per read rose from approximately $0.005 to $0.04. This is an early evaluation, not a general accuracy benchmark.</p>
        </div>
      </article>

      <article className={styles.decision}>
        <header id="aipc-timing"><span className={styles.eyebrow}>Decision 03 · Responsiveness</span><h4>Show the first part while the model keeps reading.</h4></header>
        <div className={styles.decisionBody}>
          <p>I ran a quick check of the PC and its visible features alongside the full analysis. As each part appears, people can rotate the build, zoom in and choose a model. The full analysis preserves those choices.</p>
          <figure className={styles.timing}><figcaption>Seconds until the first 3D part appears · Same real-photo test</figcaption><ol>{feedback.map(item => <li key={item.label}><span>{item.label}</span><div><i style={{ width: `${item.seconds / 10.8 * 100}%` }} aria-hidden="true" /><b>{item.seconds} s</b></div></li>)}</ol></figure>
          <p className={styles.note}>Earlier feedback raised the cost from about $0.033 to $0.041 per photo. The Studio labels corrections “Adjusted after full read”.</p>
        </div>
        <section className={styles.readEvidence} aria-labelledby="aipc-real-photo-read">
          <span className={styles.eyebrow}>Recorded real-photo test</span>
          <h4 id="aipc-real-photo-read">How the draft fills in</h4>
          <p>These three frames replay the same recorded response at its original pace.</p>
          <div className={styles.readFrames}>
            {photoReadFrames.map((frame, index) => <figure key={frame.image}>
              <EvidenceImage file={frame.image} alt={`Real-photo read replay — ${frame.title}`} />
              <figcaption><span className={styles.eyebrow}>Stage 0{index + 1}</span><h5>{frame.title}</h5><p>{frame.description}</p></figcaption>
            </figure>)}
          </div>
        </section>
      </article>
    </section>

    <section className={styles.section} aria-labelledby="aipc-current-state">
      <span className={styles.eyebrow}>04 · Current testing</span>
      <h3 id="aipc-current-state">Does the shopping list follow each swap?</h3>
      <p>{aiPcCase.outcome}</p>
      <AiPcLiveLink />
      <p className={styles.note}>I defined the scope and acceptance criteria, chose the model, evaluated costs and reviewed the AI-assisted implementation.</p>
    </section>
  </div>;
}
