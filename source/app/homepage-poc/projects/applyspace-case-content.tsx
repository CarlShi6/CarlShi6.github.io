import Image from 'next/image';
import { Fragment } from 'react';
import { applicationSteps, teamPresentation, teamRepository } from './applyspace-screens';
import styles from './applyspace.module.css';

const findings = [
  {
    count: 2, total: 6,
    observation: 'opened the other Figma role first.',
    change: 'We moved the job title ahead of the company name.',
  },
  {
    count: 3, total: 6,
    observation: 'opened interview prep before the application record.',
    change: 'Quick Recall now opens the saved application first.',
  },
  {
    count: 2, total: 5,
    observation: 'students who thought they’d saved had confirmed a résumé.',
    change: 'We put the job link and filename beside the confirmation.',
  },
] as const;

export function ApplySpaceHero({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className={styles.hero}>
      <a href={src} target="_blank" rel="noreferrer" aria-label="Open the full ApplySpace dashboard in a new tab">
        <picture>
          <source media="(max-width: 600px)" srcSet="/media/applyspace/applications-mobile.png" width={780} height={682} />
          <Image src={src} alt={alt} width={1440} height={1000} unoptimized loading="eager" />
        </picture>
      </a>
      <figcaption>Early prototype · Sample applications</figcaption>
    </figure>
  );
}

const versions = [
  {
    file: 'before', name: 'Before the fix',
    alt: 'The application folder shows Accessibility v2.',
    caption: 'Uploading a file also selects it for this job.',
  },
  {
    file: 'after', name: 'After the fix',
    alt: 'The same application folder still shows Portfolio v1.',
    caption: 'The draft keeps the original file until I pick another.',
  },
] as const;

function ApplicationWalkthrough({ compare = false }: { compare?: boolean }) {
  const steps = compare ? versions : applicationSteps;
  return (
    <fieldset className={`${styles.walkthrough} ${compare ? styles.comparison : ''}`}>
      <legend>{compare ? 'Selected résumé after uploading Accessibility v2' : 'Alex’s application'}</legend>
      {steps.map(({ file, name, alt, caption }, index) => (
        <Fragment key={file}>
          <input type="radio" name={compare ? 'version-fix' : 'application-stage'} id={`step-${file}`} defaultChecked={index === 0} aria-controls={`view-${file}`} aria-describedby={`caption-${file}`} />
          <label htmlFor={`step-${file}`}>{name}</label>
          <figure id={`view-${file}`}>
            <a href={`/media/applyspace/${file}.${compare ? 'png' : 'jpg'}`} target="_blank" rel="noreferrer" aria-label={`Open full-size ${name.toLowerCase()} screen in a new tab`}>
              <Image src={`/media/applyspace/${file}.${compare ? 'png' : 'jpg'}`} width={compare ? 752 : 694} height={compare ? 564 : 434} unoptimized alt={alt} />
            </a>
            <figcaption id={`caption-${file}`}>{caption}</figcaption>
          </figure>
        </Fragment>
      ))}
    </fieldset>
  );
}

export function ApplySpaceContent() {
  return (
    <div className={styles.story}>
      <section className={styles.flow} aria-labelledby="flow-heading">
        <header id="applyspace-workflow">
          <h2 id="flow-heading">Two roles at Figma, two résumés</h2>
          <p>Figma calls Alex for a second interview. The listing is gone. Which résumé did Alex send?</p>
          <p>My interview tracker links each call to the saved application.</p>
          <a className={styles.link} href={teamPresentation}>Team presentation <span aria-hidden="true">↗</span></a>
        </header>
        <ApplicationWalkthrough />
      </section>

      <section className={styles.versions} aria-labelledby="version-heading">
        <header id="applyspace-versions">
          <h2 id="version-heading">A new upload changed my draft</h2>
          <p>I picked Portfolio v1 for a job. When I added Accessibility v2 to my library, the draft switched files without asking.</p>
          <p>I separated uploading a résumé from choosing one for a job.</p>
          <a className={styles.link} href={`${teamRepository}/pull/2`}>View the code changes <span aria-hidden="true">↗</span></a>
        </header>
        <ApplicationWalkthrough compare />
      </section>

      <section className={styles.testing} aria-labelledby="testing-heading">
        <header id="applyspace-testing">
          <h2 id="testing-heading">Where students got stuck</h2>
          <p>We tracked clicks and task times as six graduate students prepared for a recruiter call and saved an application on their own.</p>
        </header>
        <ol className={styles.findings}>
          {findings.map(({ count, total, observation, change }) => (
            <li key={observation}>
              <div className={styles.measure}>
                <strong>{count} of {total}</strong>
                <span aria-hidden="true">
                  {Array.from({length: total}, (_, i) => <i key={i} data-filled={i < count || undefined} />)}
                </span>
              </div>
              <p>{observation}</p>
              <p className={styles.change}>{change}</p>
            </li>
          ))}
        </ol>
        <a className={styles.link} href={`${teamPresentation}#testing`}>Testing notes <span aria-hidden="true">↗</span></a>
      </section>

      <section className={styles.next} aria-labelledby="next-heading">
        <header id="applyspace-next">
          <h2 id="next-heading">Can students answer in 30 seconds?</h2>
        </header>
        <div>
          <p>Four of six found the résumé, project and team. The median was <strong>49 seconds</strong>. We haven’t retested the changes.</p>
          <p>I’d repeat the call with two similar roles, time each answer and check the saved file against the student’s choice.</p>
        </div>
      </section>
      <footer className={styles.credits}>
        <p>Team project with Mengbo Chen, Xinyi (CC) Cui and Eileen Zhang.</p>
        <a className={styles.link} href={teamRepository}>Team repository <span aria-hidden="true">↗</span></a>
      </footer>
    </div>
  );
}
