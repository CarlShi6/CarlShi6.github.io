import Image from 'next/image';
import { dentureMedia } from './denture-preview-content';
import styles from './denture-preview.module.css';

type EditorFigureProps = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  eager?: boolean;
  fullSize?: boolean;
  className?: string;
};

function EditorFigure({ src, alt, caption, width, height, eager = false, fullSize = false, className = '' }: EditorFigureProps) {
  const screenshot = <Image src={src} alt={alt} width={width} height={height} unoptimized loading={eager ? 'eager' : 'lazy'} />;
  return <figure className={`${styles.editorFigure} ${className}`}>
    {fullSize ? <a className={styles.zoom} href={src} target="_blank" rel="noreferrer" aria-label={`Open full screenshot in a new tab: ${alt}`}>
      {screenshot}
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5H5v4m10-4h4v4M5 15v4h4m10-4v4h-4" /></svg>
    </a> : screenshot}
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export function DenturePreviewHero() {
  return <EditorFigure src={dentureMedia.review} width={1725} height={980} eager fullSize
    alt="Review models screen of the Denture Preview prototype with the full upper denture assembly"
    caption="The full assembly in the prototype’s model-review workspace." />;
}

function DenturePreviewVideo() {
  return <figure className={styles.walkthrough}>
    <video controls playsInline preload="none" poster={dentureMedia.illustrationPoster} aria-label="Illustrated editing sequence on a separate synthetic model" aria-describedby="denture-video-caption">
      <source src={dentureMedia.video} type="video/mp4" />
      <track kind="captions" src={dentureMedia.captions} srcLang="en" label="English" />
      <a href={dentureMedia.video}>Download the Denture Preview walkthrough</a>
    </video>
    <figcaption id="denture-video-caption">This separate illustration uses a synthetic model to explain the editing sequence. English captions are available.</figcaption>
  </figure>;
}

function SurfaceComparison() {
  const views = [
    {value: 'before', label: 'Before · Current draft', image: dentureMedia.before, className: styles.beforeFrame,
      alt: 'Before selected in the comparison dialog, showing the current upper denture base',
      caption: 'Current draft. The selected area retains its saved surface.'},
    {value: 'after', label: 'After · Candidate', image: dentureMedia.after, className: styles.afterFrame,
      alt: 'After selected at the same camera position, with a candidate preview and 119 changed vertices reported',
      caption: 'Candidate. The editor reports 119 changed vertices and a maximum displacement of 0.028 file units.'},
  ] as const;
  return <fieldset className={styles.comparison} aria-label="Compare the same denture surface">
    <input className={styles.choice} type="radio" name="denture-surface" id="denture-show-before" value="before" defaultChecked />
    <label htmlFor="denture-show-before">{views[0].label}</label>
    <input className={styles.choice} type="radio" name="denture-surface" id="denture-show-after" value="after" />
    <label htmlFor="denture-show-after">{views[1].label}</label>
    {views.map(view => <EditorFigure key={view.value} className={view.className}
      src={view.image} width={1450} height={950} fullSize alt={view.alt} caption={view.caption} />)}
  </fieldset>;
}

export function DenturePreviewContent() {
  return <div className={styles.case}>
    <div className={styles.flow}>
      <section id="denture-opportunity" className={styles.spread} aria-labelledby="denture-entry-title">
        <div className={styles.copy}>
          <h2 id="denture-entry-title">The design comes back for review.</h2>
          <p>In this walkthrough, the dentist wants to keep the base shape and try a little texture on the gum. I placed <strong>Review design</strong> on the approval screen so they can open the returned assembly and try that change.</p>
        </div>
        <EditorFigure className={styles.scene} src={dentureMedia.entry} width={1425} height={938} fullSize
          alt="Needs Approval screen with a Review design button for the returned full denture assembly" />
      </section>
      <section id="denture-stippling" className={`${styles.spread} ${styles.detailSpread}`} aria-labelledby="denture-tool-title">
        <div className={styles.copy}>
          <h2 id="denture-tool-title">Try a finish on one small area.</h2>
          <p>The dentist selects <strong>Area 1</strong> on the full base. I kept the dimple pattern fixed so they could focus on depth. In this trial, the recess is set to <strong>0.028 file units</strong>.</p>
        </div>
        <EditorFigure className={styles.scene} src={dentureMedia.adjust} width={1725} height={980} fullSize
          alt="Adjust and compare screen with a patch highlighted on the upper denture base above the teeth" />
        <EditorFigure className={styles.detail} src={dentureMedia.depth} width={344} height={252}
          alt="Stippling settings for Full base, Area 1, showing Fine dimples and recess depth 0.028" />
      </section>
      <section id="denture-before" className={styles.spread} aria-labelledby="denture-compare-title">
        <div className={styles.copy}>
          <h2 id="denture-compare-title">What changed on the surface?</h2>
          <p>With the depth set, the dentist can switch between the current draft and the candidate. I kept the camera fixed so a subtle change in texture can be judged from exactly the same angle.</p>
        </div>
        <SurfaceComparison />
      </section>
      <section id="denture-apply" className={`${styles.spread} ${styles.detailSpread}`} aria-labelledby="denture-draft-title">
        <div className={styles.copy}>
          <h2 id="denture-draft-title">Save an adjustment you can reopen.</h2>
          <p><strong>Apply to draft</strong> saves the finish as one Stippling adjustment. The record keeps its area and depth together, with <strong>Edit</strong> and <strong>Withdraw</strong> available when the dentist returns to the draft.</p>
        </div>
        <EditorFigure className={styles.scene} src={dentureMedia.draft} width={1725} height={980} fullSize
          alt="Review draft screen after applying the Stippling candidate to the selected patch of the full denture base" />
        <EditorFigure className={styles.detail} src={dentureMedia.record} width={344} height={209}
          alt="One saved Stippling adjustment for Full base, Area 1, depth 0.028, with Edit and Withdraw buttons" />
      </section>
    </div>
    <section id="denture-verified" className={styles.notes} aria-labelledby="denture-verified-title">
      <h2 id="denture-verified-title">What I tested myself</h2>
      <p>I compared edits with the original, undid one change at a time and reopened saved drafts to check which edits persisted. I also discarded a trial without changing the finish I had already saved.</p>
      <p>Next I would ask dentists to predict the slider’s effect, then compare unaided completion and hands-on time on matched review tasks. Clinical suitability and printed texture remain open questions.</p>
      <details className={styles.replay}>
        <summary>Watch a separate synthetic-model illustration <span>45 sec</span></summary>
        <DenturePreviewVideo />
      </details>
    </section>
  </div>;
}
