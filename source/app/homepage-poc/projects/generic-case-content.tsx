import Image from 'next/image';
import type {ProjectCase} from './case-study-data';
import styles from './project-case-studies.module.css';
const headings = {
  'dog-behavior-camera': {
    problem: 'When should the camera move the arm?',
    system: 'From camera frames to servo movement',
    evidence: 'What I saw during testing',
    outcome: 'A camera and servo tested together',
  },
  'ai-travel-assistant': {
    problem: 'Know the allowance before deciding what to pack.',
    system: 'Check each item against the trip',
    evidence: 'The original prototype, from trip setup to phone testing.',
    outcome: 'What I tested on a phone',
  },
  'interactive-music-installation': {
    problem: 'What would make someone stop and play?',
    system: 'How movement would shape the display',
    evidence: 'The installation from a visitor’s perspective',
    outcome: 'A concept for a Brooklyn park',
  },
};

type GenericProject = Extract<ProjectCase, {slug: keyof typeof headings}>;
export function GenericCaseContent({project}:{project:GenericProject}){
 const heading= headings[project.slug];
 return <>
          <section className={styles.problemSection} aria-labelledby={`${project.slug}-problem`}>
            <span>01 · Problem</span>
            <h3 id={`${project.slug}-problem`}>{heading.problem}</h3>
            <div className={styles.problemCopy}>
              <p>{project.problem}</p>
            </div>
          </section>

          <section className={styles.systemSection} aria-labelledby={`${project.slug}-system`}>
            <header>
              <span>02 · Project system</span>
              <h3 id={`${project.slug}-system`}>{heading.system}</h3>
            </header>
            <ol>
              {project.system.map(([title, description], index) => (
                <li key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i aria-hidden="true"><b /><b /><b /></i>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.evidenceSection} aria-labelledby={`${project.slug}-evidence`}>
            <header>
              <span>03 · Evidence</span>
              <h3 id={`${project.slug}-evidence`}>{heading.evidence}</h3>
            </header>
            <div className={styles.storySequence}>
              {project.images.map(([src, alt, caption], index) => (
                <figure data-reverse={index % 2 === 1} key={src}>
                  <div className={styles.storyMedia}><Image src={src} alt={alt} fill style={{ objectFit: "contain" }} sizes="(max-width: 760px) 90vw, (max-width: 1028px) 45vw, 458px" unoptimized /></div>
                  <figcaption>
                    <span>{String(index + 1).padStart(2, "0")} · Project evidence</span>
                    <h4>{alt}</h4>
                    <p>{caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className={styles.outcomeSection} aria-labelledby={`${project.slug}-outcome`}>
            <span>04 · Outcome</span>
            <h3 id={`${project.slug}-outcome`}>{heading.outcome}</h3>
            <p>{project.outcome}</p>
          </section>

 </>;
}
