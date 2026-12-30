/* eslint-disable @next/next/no-img-element -- The static export serves these pre-compressed WebP slides directly. */
import styles from './build-hope-story.module.css';
import { HopeOperationsExplorer, HopeRoadmapExplorer, HopeSlideViewer } from './build-hope-interactive';

const workflowSlide = '/media/build-hope-content-operations/hero-operating-model.webp';

export function BuildHopeBlueprint({ compact = false }: { compact?: boolean }) {
  if (!compact) return <HopeOperationsExplorer slide={workflowSlide} />;
  return <figure className={styles.hero}>
    <a href={workflowSlide} target="_blank" rel="noopener">
      <img src={workflowSlide} alt="Build Hope slide showing Metricool’s tools for ideation, planning, publishing and reporting" width="1920" height="1080" />
    </a>
    <figcaption>
      <span>Client walkthrough with Metricool interface examples</span>
      <a href="#build-hope-model">Explore the workflow <span aria-hidden="true">↓</span></a>
    </figcaption>
  </figure>;
}

export function BuildHopeRoadmap() {
  return <HopeRoadmapExplorer />;
}

export function BuildHopeEvidence({ src, label }: { src: string; label: string }) {
  return <details className={styles.evidence}>
    <summary>{label}</summary>
    <a href={src} target="_blank" rel="noopener">
      <img src={src} alt={label} width="1920" height="1080" loading="lazy" />
      <span className={styles.source}>Full size <span aria-hidden="true">↗</span></span>
    </a>
  </details>;
}

const slides = [
  { src: '/media/build-hope-content-operations/content-playbook.webp', title: 'Staff playbook', alt: 'Six steps for each story. Define the goal, gather material, create the post, organize, publish and learn.' },
  { src: '/media/build-hope-content-operations/feedback-loop.webp', title: 'Feedback loop', alt: 'How the team could use engagement on a post to plan the next story.' },
  { src: workflowSlide, title: 'Metricool workflow', alt: 'Our four-part workflow illustrated with examples from the Metricool interface.' },
  { src: '/media/build-hope-content-operations/implementation-roadmap.webp', title: '30-day plan', alt: 'Five phases for the first month, from setting up the accounts to reviewing results.' },
  { src: '/media/build-hope-content-operations/platform-evaluation.webp', title: 'Platform comparison', alt: 'The four tools we presented to Build Hope, compared on reporting, scheduling, AI assistance and cost.' },
];

export function BuildHopeArtifactGallery() {
  return <HopeSlideViewer slides={slides} />;
}
