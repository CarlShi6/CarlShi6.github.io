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
    caption="Upper denture · Prototype" />;
}

function DenturePreviewVideo() {
  return <figure className={styles.walkthrough}>
    <video controls playsInline preload="none" poster={dentureMedia.illustrationPoster} aria-label="Illustrated editing sequence on a separate synthetic model" aria-describedby="denture-video-caption">
      <source src={dentureMedia.video} type="video/mp4" />
      <track kind="captions" src={dentureMedia.captions} srcLang="en" label="English" />
      <a href={dentureMedia.video}>Download the Denture Preview walkthrough</a>
    </video>
    <figcaption id="denture-video-caption">Illustration on a synthetic model. English captions available.</figcaption>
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
          <h2 id="denture-entry-title">Keep the shape, change the finish</h2>
          <p>From the approval screen, <strong>Review design</strong> opens the returned draft for editing.</p>
        </div>
        <EditorFigure className={styles.scene} src={dentureMedia.entry} width={1425} height={938} fullSize
          alt="Needs Approval screen with a Review design button for the returned full denture assembly" />
      </section>
      <section id="denture-stippling" className={`${styles.spread} ${styles.detailSpread}`} aria-labelledby="denture-tool-title">
        <div className={styles.copy}>
          <h2 id="denture-tool-title">Adjusting depth</h2>
          <p>I fixed the dimple pattern and changed only the depth in <strong>Area 1</strong>, here set to <strong>0.028 file units</strong>.</p>
        </div>
        <EditorFigure className={styles.scene} src={dentureMedia.adjust} width={1725} height={980} fullSize
          alt="Adjust and compare screen with a patch highlighted on the upper denture base above the teeth" />
        <EditorFigure className={styles.detail} src={dentureMedia.depth} width={344} height={252}
          alt="Stippling settings for Full base, Area 1, showing Fine dimples and recess depth 0.028" />
      </section>
      <section id="denture-before" className={styles.spread} aria-labelledby="denture-compare-title">
        <div className={styles.copy}>
          <h2 id="denture-compare-title">Before and after</h2>
          <p>I kept the camera angle fixed so the texture shift is easier to see.</p>
        </div>
        <SurfaceComparison />
      </section>
      <section id="denture-apply" className={`${styles.spread} ${styles.detailSpread}`} aria-labelledby="denture-draft-title">
        <div className={styles.copy}>
          <h2 id="denture-draft-title">Reopening a saved edit</h2>
          <p><strong>Apply to draft</strong> saves the area and depth together. <strong>Edit</strong> reopens that adjustment. <strong>Withdraw</strong> removes it.</p>
        </div>
        <EditorFigure className={styles.scene} src={dentureMedia.draft} width={1725} height={980} fullSize
          alt="Review draft screen after applying the Stippling candidate to the selected patch of the full denture base" />
        <EditorFigure className={styles.detail} src={dentureMedia.record} width={344} height={209}
          alt="One saved Stippling adjustment for Full base, Area 1, depth 0.028, with Edit and Withdraw buttons" />
      </section>
    </div>
    <section id="denture-verified" className={styles.notes} aria-labelledby="denture-verified-title">
      <h2 id="denture-verified-title">Testing saved edits</h2>
      <p>I reopened saved drafts, undid individual edits and checked that discarding a trial preserved the previous finish.</p>
      <p>Next I’d test whether dentists can predict the slider’s effect. Clinical suitability and printed texture remain unverified.</p>
      <details className={styles.replay}>
        <summary>Watch the synthetic model demo <span>45 sec</span></summary>
        <DenturePreviewVideo />
      </details>
    </section>
  </div>;
}
