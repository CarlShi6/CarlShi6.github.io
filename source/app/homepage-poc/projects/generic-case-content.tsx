import { Fragment } from 'react';
import Image from 'next/image';
import type { ProjectCase } from './case-study-data';
import styles from './generic-case-content.module.css';

const questions = {
  'dog-behavior-camera': 'When should the toy move?',
  'ai-travel-assistant': 'Will this fit in my bag?',
  'interactive-music-installation': 'Joining in from the path',
};

type GenericProject = Extract<ProjectCase, {slug: keyof typeof questions}>;

function TestImages({project}: {project: Exclude<GenericProject, {slug: 'interactive-music-installation'}>}) {
  const group = project.slug + '-screens';
  return (
    <fieldset className={styles.viewer} aria-label={project.slug === 'ai-travel-assistant' ? 'Original tested screens' : 'Detection frames and hardware'}>
      {project.images.map(([src, name, caption, alt], index) => {
        const id = group + '-' + index;
        return (
          <Fragment key={src}>
            <input type="radio" name={group} id={id} defaultChecked={index === 0} aria-controls={id + '-image'} />
            <label htmlFor={id}>
              <span><Image src={src} alt="" fill unoptimized loading="lazy" /></span>
              {name}
            </label>
            <figure id={id + '-image'}>
              <a href={src} target="_blank" rel="noreferrer" aria-label={`Enlarge ${name.toLowerCase()} in a new tab`}>
                <Image src={src} alt={alt} fill unoptimized loading="lazy" />
              </a>
              <figcaption>{caption}</figcaption>
            </figure>
          </Fragment>
        );
      })}
    </fieldset>
  );
}

export function GenericCaseContent({project}: {project: GenericProject}) {
  const {slug} = project;
  const music = project.slug === 'interactive-music-installation';
  return (
    <div className={styles.story}>
      <section id={slug + '-evidence'} aria-labelledby={slug + '-problem'}>
        <header>
          <h2 id={slug + '-problem'}>{questions[slug]}</h2>
          <p id={slug + '-system'}>{project.problem}</p>
        </header>
        {music ? (
          <figure className={styles.render}>
            <Image src={project.images[0][0]} width={209} height={251} unoptimized alt="Music Pulse from a visitor’s position on the park path" />
            <figcaption>{project.images[0][2]}</figcaption>
          </figure>
        ) : <TestImages project={project} />}
      </section>
      <section id={slug + '-outcome'} aria-labelledby={slug + '-result'}>
        <h2 id={slug + '-result'}>{music ? 'Concept stage' : 'What I tested'}</h2>
        <p>{project.outcome}</p>
      </section>
    </div>
  );
}
