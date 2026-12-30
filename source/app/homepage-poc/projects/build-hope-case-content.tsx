import { BuildHopeArtifactGallery, BuildHopeBlueprint, BuildHopeRoadmap, BuildHopeEvidence } from './build-hope-visuals';
import styles from './build-hope-story.module.css';

const shortlist = [
  { name: 'Metricool', budget: true, reports: true, scheduling: true, assistant: true },
  { name: 'Monday.com', budget: true, reports: false, scheduling: false, assistant: false },
  { name: 'Buffer', budget: true, reports: false, scheduling: true, assistant: true },
  { name: 'Agorapulse', budget: false, reports: true, scheduling: true, assistant: false },
] as const;

function PlatformComparison() {
  return <div>
    <table className={styles.comparison}>
      <caption>September 2026 team comparison</caption>
      <thead>
        <tr><th scope="col">Platform</th><th scope="col">Within budget</th><th scope="col">Auto-posting</th><th scope="col">Reports</th><th scope="col">AI help</th></tr>
      </thead>
      <tbody>{shortlist.map(tool => <tr key={tool.name} data-choice={tool.name === 'Metricool'}>
        <th scope="row">{tool.name}</th>
        {(['budget', 'scheduling', 'reports', 'assistant'] as const).map(key => <td key={key}>
          <span aria-hidden="true">{tool[key] ? '✓' : '—'}</span>
          <span className={styles.srOnly}>{tool[key] ? 'Met our criterion' : 'Did not meet our criterion'}</span>
        </td>)}
      </tr>)}</tbody>
    </table>
    <BuildHopeEvidence src="/media/build-hope-content-operations/platform-evaluation.webp" label="Original platform comparison" />
  </div>;
}

export function BuildHopeCaseContent() {
  return <div className={styles.story}>
    <section className={styles.choice} aria-labelledby="build-hope-evaluation">
      <header id="build-hope-challenge">
        <h2 id="build-hope-evaluation">Why I recommended Metricool</h2>
        <p id="build-hope-gaps">Event photos piled up while staff scheduled posts and checked reports one channel at a time.</p>
        <p id="build-hope-reframe">We shortlisted four of 8 platforms. I tested the three within budget. Only Metricool could schedule posts and report engagement.</p>
      </header>
      <PlatformComparison />
    </section>
    <section aria-labelledby="build-hope-model">
      <h2 id="build-hope-model">From event photos to scheduled posts</h2>
      <BuildHopeBlueprint />
      <BuildHopeEvidence src="/media/build-hope-content-operations/hero-operating-model.webp" label="Original workflow slide" />
    </section>
    <section aria-labelledby="build-hope-roadmap">
      <h2 id="build-hope-roadmap">The first 30 days</h2>
      <BuildHopeRoadmap />
      <BuildHopeEvidence src="/media/build-hope-content-operations/implementation-roadmap.webp" label="Original 30-day plan" />
    </section>
    <section aria-labelledby="build-hope-artifacts">
      <header id="build-hope-playbook"><h2 id="build-hope-artifacts">A guide for the next event</h2></header>
      <BuildHopeArtifactGallery />
    </section>
    <section aria-labelledby="build-hope-impact">
      <h2 id="build-hope-impact">Build Hope put the plan into practice.</h2>
      <div className={styles.result}>
        <div>
          <h3 id="build-hope-role">What I delivered in one week</h3>
          <p>I co-wrote the staff guide and showed the team how to schedule event posts. I suggested testing short clips from existing footage and tracking views, engagement and follower growth.</p>
        </div>
        <div>
          <h3>Posts I counted in 2026</h3>
          <dl className={styles.counts}>
            <div><dt>July through September</dt><dd>6</dd></div>
            <div><dt>October 1–19</dt><dd>8</dd></div>
          </dl>
          <p>The periods differ in length, so I can’t attribute the change to the plan alone.</p>
        </div>
      </div>
    </section>
  </div>;
}
