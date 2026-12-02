import Link from 'next/link';
import {caseStudyHref} from './case-study-routes';
import { BuildHopeArtifactGallery, BuildHopeBlueprint, BuildHopeRoadmap, BuildHopeEvidence, BuildHopePlatformEvidence } from './build-hope-visuals';
import styles from './project-case-studies.module.css';

export function BuildHopeCaseContent() {
  return <div className={styles.operationsCase}>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-challenge">
      <span>01–02 · Challenge & reframing</span>
      <h3 id="build-hope-challenge">The bottleneck was the workflow—not the stories.</h3>
      <p>Build Hope needed a sustainable way to turn existing event media into consistent publishing, within limited staff capacity.</p>
      <div className={styles.hopeProblemFlow}>
        <article><span>Existing inputs</span><h4>Stories worth sharing</h4><p>Event photos, videos, program updates, and community impact.</p></article>
        <article><span>Operating constraint</span><h4>Limited team capacity</h4><p>Inconsistent publishing and a need to organize, schedule, and review content.</p></article>
        <article><span>Reframing</span><h4 id="build-hope-reframe">A repeatable operating system</h4><p>Connect assets, planning, publishing, and learning—not simply request more posts.</p></article>
      </div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-gaps">
      <span>03 · Operational gaps</span>
      <h3 id="build-hope-gaps">Four capabilities the operating system needed to address.</h3>
      <div className={styles.gapGrid}>
        <article><b>01</b><h4>Automated publishing</h4><p>Prepare and schedule content without repeating the same manual steps for every channel.</p></article>
        <article><b>02</b><h4>Social analytics</h4><p>Bring performance signals together so the team can identify useful patterns.</p></article>
        <article><b>03</b><h4>Content ideation</h4><p>Maintain a practical backlog built from programs, events, milestones, and community stories.</p></article>
        <article><b>04</b><h4>Cross-platform management</h4><p>Coordinate multiple social channels from a shared operational view.</p></article>
      </div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-evaluation">
      <span>04 · Solution evaluation</span>
      <h3 id="build-hope-evaluation">Choose for the operating constraints—not the longest feature list.</h3>
      <p>I helped recommend Metricool based on analytics, workflow fit, and cost. The decision connected the nonprofit’s content needs to a tool the proposed operating model could use.</p>
      <div className={`${styles.hopeDecisionTable} ${styles.hopePlatformMatrix}`}>
        <table><caption>Four platforms shown in the September 2026 delivery · qualitative presence/absence matrix, not a scored ranking</caption><thead><tr><th scope="col">Verified criterion</th><th scope="col" data-recommended="true">Metricool</th><th scope="col">Monday.com</th><th scope="col">Buffer</th><th scope="col">Agorapulse</th></tr></thead><tbody>
          <tr><th scope="row">Engagement reports and actionable insights</th><td data-label="Metricool" data-state="yes">✓</td><td data-label="Monday.com" data-state="no">—</td><td data-label="Buffer" data-state="no">—</td><td data-label="Agorapulse" data-state="yes">✓</td></tr>
          <tr><th scope="row">Scheduling and auto-publishing</th><td data-label="Metricool" data-state="yes">✓</td><td data-label="Monday.com" data-state="no">—</td><td data-label="Buffer" data-state="yes">✓</td><td data-label="Agorapulse" data-state="yes">✓</td></tr>
          <tr><th scope="row">AI content assistant</th><td data-label="Metricool" data-state="yes">✓</td><td data-label="Monday.com" data-state="no">—</td><td data-label="Buffer" data-state="yes">✓</td><td data-label="Agorapulse" data-state="no">—</td></tr>
          <tr><th scope="row">Affordability</th><td data-label="Metricool" data-state="yes">✓</td><td data-label="Monday.com" data-state="yes">✓</td><td data-label="Buffer" data-state="yes">✓</td><td data-label="Agorapulse" data-state="no">—</td></tr>
        </tbody></table>
        <p>The source presentation marked these four criteria as available or unavailable at the time of the engagement. It is preserved as project evidence, not presented as a current market audit.</p>
      </div>
      <BuildHopePlatformEvidence />
      <div className={styles.hopeEvaluation}>
        <div><span>Team evaluation</span><strong>8 platforms</strong><p>Broader exploration of content-management options.</p></div>
        <div><span>My hands-on testing</span><strong>3 tools</strong><p>Buffer · Metricool · Monday.com</p></div>
        <div><span>Shown in final delivery</span><strong>4 platforms</strong><p>Metricool · Monday.com · Buffer · Agorapulse</p></div>
        <aside><span>Decision boundary</span><p>The engagement delivered a tool recommendation and rollout plan. Client adoption and performance after implementation were not validated.</p></aside>
      </div>
      <BuildHopeEvidence src="/media/build-hope-content-operations/platform-evaluation.webp" label="View original platform evaluation" />
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-model">
      <span>05 · Product strategy / operating workflow</span>
      <h3 id="build-hope-model">A seven-stage system connects assets to learning.</h3>
      <p>Content assets → organization → review → scheduling → publishing → analytics → improvement.</p>
      <div className={styles.hopeWide}><BuildHopeBlueprint /><BuildHopeEvidence src="/media/build-hope-content-operations/hero-operating-model.webp" label="View original operating model" note="Original project artifact · includes third-party Metricool interface references · September 2026" /></div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-roadmap">
      <span>06 · 30-day implementation roadmap</span>
      <h3 id="build-hope-roadmap">Build the foundation before increasing the publishing load.</h3>
      <p>Sequence setup, asset organization, planning, execution, and optimization into a proposed first operating cycle.</p>
      <div className={styles.hopeWide}><BuildHopeRoadmap /><BuildHopeEvidence src="/media/build-hope-content-operations/implementation-roadmap.webp" label="View original 30-day roadmap" /></div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-playbook">
      <span>07 · Content playbook / feedback loop</span>
      <h3 id="build-hope-playbook">A repeatable playbook connects creation to learning.</h3>
      <p>The playbook turns the workflow into a reusable guide. Performance review feeds the next round of content choices.</p>
      <div className={styles.hopeWide}>
        <ol className={styles.hopePlaybook}>{["Define", "Gather", "Create", "Organize", "Publish", "Learn"].map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol>
        <p className={styles.hopeFeedback}>Create → Publish → Measure → Learn → Improve → Repeat</p>
        <BuildHopeEvidence src="/media/build-hope-content-operations/content-playbook.webp" label="View original content playbook" />
        <BuildHopeEvidence src="/media/build-hope-content-operations/feedback-loop.webp" label="View original feedback loop" />
      </div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-artifacts">
      <span>08 · Delivery evidence</span>
      <h3 id="build-hope-artifacts">The handoff, preserved as project artifacts.</h3>
      <p>Open each item to inspect the original presentation material. Labels separate authored deliverables from third-party interface references and reconstructed diagrams.</p>
      <BuildHopeArtifactGallery />
    </section>
    <section className={`${styles.operationsNarrative} ${styles.closingNarrative}`} aria-labelledby="build-hope-impact">
      <span>09 · Deliverables & results</span>
      <div className={styles.closingCopy}>
      <h3 id="build-hope-impact">Separate the handoff, the intended value, and the evidence.</h3>
      <div className={styles.hopeImpact}>
        <article><span>Delivered artifacts</span><h4>A system and a practical handoff</h4><p>A five-phase, 30-day roadmap, CMS concept, content ideas, and content-management playbook.</p></article>
        <article><span>Client feedback</span><h4>No verified quote or adoption record in the available source set.</h4><p>This case study does not infer satisfaction, implementation, or endorsement.</p></article>
        <article><span>Proposed future outcome</span><h4>Less administration. More consistent storytelling.</h4><p>Expected value—not measured changes in engagement, reach, productivity, or revenue.</p></article>
        <article><span>Observed follow-up · October 19, 2026</span><h4>Posting activity changed after the engagement.</h4><p>I counted eight posts during October 1–19, versus six total across July (3), August (1), and September (2) on the existing social channel.</p><p><strong>Unequal observation periods; no causal attribution.</strong> This does not establish full roadmap adoption or prove the engagement caused the change.</p></article>
      </div>
      </div>
    </section>
    <section className={`${styles.operationsNarrative} ${styles.closingNarrative}`} aria-labelledby="build-hope-role">
      <span>10 · My contribution & reflection</span>
      <div className={styles.closingCopy}>
      <h3 id="build-hope-role">Design the operating rhythm before increasing the content load.</h3>
      <div className={styles.hopeContributionGrid}>
        <article><span>01</span><h4>Problem reframing</h4><p>Helped translate a request for more views into an operating-capacity and workflow challenge.</p></article>
        <article><span>02</span><h4>CMS concept</h4><p>Contributed to the structure for organizing content assets, categories, review, and publishing work.</p></article>
        <article><span>03</span><h4>30-day roadmap</h4><p>Developed the phased rollout connecting setup, organization, planning, execution, and optimization.</p></article>
        <article><span>04</span><h4>Stakeholder communication</h4><p>Helped present the recommendation, operating model, roadmap, and playbook as part of the four-person team.</p></article>
      </div>
      <p>My key takeaway was to translate a request for more views into a sustainable workflow, with clear steps and signals the team could review over time.</p>
      <p>I also proposed reusing event photos and videos in recurring short-form content, evaluated through views, engagement, and follower changes. This was a proposed test—not a launched TikTok channel.</p>
      <Link href={caseStudyHref('ai-pc-build-advisor')}>Next · PC Advisor <i aria-hidden="true">→</i></Link>
      </div>
    </section>
  </div>;
}
