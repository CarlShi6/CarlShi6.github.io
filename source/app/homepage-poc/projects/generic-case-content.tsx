import Image from 'next/image';
import Link from 'next/link';
import type {ProjectCase} from './case-study-data';
import styles from './project-case-studies.module.css';
export function GenericCaseContent({project,next}:{project:ProjectCase;next:{href:string;label:string}}){
 const isLuggageCase=project.slug==='ai-travel-assistant',executionImages=project.images;
 return <>
          <section className={styles.problemSection} aria-labelledby={`${project.slug}-problem`}>
            <span>01 · Problem</span>
            <h3 id={`${project.slug}-problem`}>{isLuggageCase ? "Know the allowance before deciding what to pack." : "What the product needs to make clear."}</h3>
            <div className={styles.problemCopy}>
              <p>{project.problem}</p>

            </div>
          </section>

          <section className={styles.systemSection} aria-labelledby={`${project.slug}-system`}>
            <header>
              <span>02 · Project system</span>
              <h3 id={`${project.slug}-system`}>The logic inside this project.</h3>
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
              <h3 id={`${project.slug}-evidence`}>{isLuggageCase ? "The original prototype, from trip setup to phone testing." : "The system made visible."}</h3>
            </header>
            <div className={styles.storySequence}>
              {executionImages.map(([src, alt, caption], index) => (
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
            <h3 id={`${project.slug}-outcome`}>{project.outcome}</h3>
            <Link href={next.href}>
              Next · {next.label} <i aria-hidden="true">→</i>
            </Link>
          </section>

 </>;
}
