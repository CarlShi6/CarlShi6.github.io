import { BuildHopeArtifactGallery, BuildHopeBlueprint, BuildHopeRoadmap, BuildHopeEvidence, BuildHopePlatformEvidence } from './build-hope-visuals';
import styles from './project-case-studies.module.css';

export function BuildHopeCaseContent() {
  return <div className={styles.operationsCase}>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-challenge">
      <span>01 · The brief</span>
      <h3 id="build-hope-challenge">How could a small team publish more consistently?</h3>
      <p>Build Hope wanted more people to see its work. I helped the team trace what happened to photos and videos after each event.</p>
      <div className={styles.hopeProblemFlow}>
        <article><span>Starting point</span><h4>Plenty of material</h4><p>Events already generated photos, videos and program updates.</p></article>
        <article><span>Constraint</span><h4>Little time to publish</h4><p>Staff had to sort the material, schedule posts and check results across channels.</p></article>
        <article><span>Our approach</span><h4 id="build-hope-reframe">One shared calendar</h4><p>Plan posts in batches and use the results to choose what to share next.</p></article>
      </div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-gaps">
      <span>02 · Requirements</span>
      <h3 id="build-hope-gaps">What staff needed to do each week</h3>
      <div className={styles.gapGrid}>
        <article><b>01</b><h4>Automated publishing</h4><p>Prepare and schedule content without repeating the same manual steps for every channel.</p></article>
        <article><b>02</b><h4>Reporting</h4><p>Compare views and engagement across posts.</p></article>
        <article><b>03</b><h4>Story planning</h4><p>Keep a list of upcoming events, milestones and community stories.</p></article>
        <article><b>04</b><h4>Channel coordination</h4><p>See what each channel will publish in a shared calendar.</p></article>
      </div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-evaluation">
      <span>03 · Tool selection</span>
      <h3 id="build-hope-evaluation">Why I recommended Metricool</h3>
      <p>I tested Buffer, Metricool, and Monday.com. Of the three, Metricool combined scheduling and engagement reports at a cost that fit the nonprofit’s budget.</p>
      <div className={`${styles.hopeDecisionTable} ${styles.hopePlatformMatrix}`}>
        <table><caption>September 2026 team comparison · Four shortlisted platforms</caption><thead><tr><th scope="col">Criterion</th><th scope="col" data-recommended="true">Metricool</th><th scope="col">Monday.com</th><th scope="col">Buffer</th><th scope="col">Agorapulse</th></tr></thead><tbody>
          <tr><th scope="row">Engagement reports and actionable insights</th><td data-label="Metricool" data-state="yes">✓</td><td data-label="Monday.com" data-state="no">—</td><td data-label="Buffer" data-state="no">—</td><td data-label="Agorapulse" data-state="yes">✓</td></tr>
          <tr><th scope="row">Scheduling and auto-publishing</th><td data-label="Metricool" data-state="yes">✓</td><td data-label="Monday.com" data-state="no">—</td><td data-label="Buffer" data-state="yes">✓</td><td data-label="Agorapulse" data-state="yes">✓</td></tr>
          <tr><th scope="row">AI content assistant</th><td data-label="Metricool" data-state="yes">✓</td><td data-label="Monday.com" data-state="no">—</td><td data-label="Buffer" data-state="yes">✓</td><td data-label="Agorapulse" data-state="no">—</td></tr>
          <tr><th scope="row">Affordability</th><td data-label="Metricool" data-state="yes">✓</td><td data-label="Monday.com" data-state="yes">✓</td><td data-label="Buffer" data-state="yes">✓</td><td data-label="Agorapulse" data-state="no">—</td></tr>
        </tbody></table>
        <p>✓ Met our criterion at the time of the project. A dash marks a gap for Build Hope.</p>
      </div>
      <BuildHopePlatformEvidence />
      <div className={styles.hopeEvaluation}>
        <div><span>Team evaluation</span><strong>8 platforms</strong><p>Our initial list of tools for managing content.</p></div>
        <div><span>My hands-on testing</span><strong>3 tools</strong><p>Buffer · Metricool · Monday.com</p></div>
        <div><span>Shown in final delivery</span><strong>4 platforms</strong><p>Metricool · Monday.com · Buffer · Agorapulse</p></div>
        <aside><span>Trade-off</span><p>Agorapulse also covered scheduling and reporting, but fell short on affordability in our comparison.</p></aside>
      </div>
      <BuildHopeEvidence src="/media/build-hope-content-operations/platform-evaluation.webp" label="View original platform evaluation" />
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-model">
      <span>04 · Workflow</span>
      <h3 id="build-hope-model">From event photos to scheduled posts</h3>
      <p>We mapped seven steps so staff could see when to organize files, approve a post and review its performance.</p>
      <div className={styles.hopeWide}><BuildHopeBlueprint /><BuildHopeEvidence src="/media/build-hope-content-operations/hero-operating-model.webp" label="View original operating model" note="Original project artifact · includes third-party Metricool interface references · September 2026" /></div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-roadmap">
      <span>05 · Rollout</span>
      <h3 id="build-hope-roadmap">Five phases in 30 days</h3>
      <p>I co-wrote a plan that starts with connecting accounts and organizing media. Staff could then plan, publish and review the first batch of posts.</p>
      <div className={styles.hopeWide}><BuildHopeRoadmap /><BuildHopeEvidence src="/media/build-hope-content-operations/implementation-roadmap.webp" label="View original 30-day roadmap" /></div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-playbook">
      <span>06 · Staff guide</span>
      <h3 id="build-hope-playbook">What to do after the next event</h3>
      <p>We put the steps into a guide staff could reuse, from choosing a story to checking what readers responded to.</p>
      <div className={styles.hopeWide}>
        <ol className={styles.hopePlaybook}>{["Define", "Gather", "Create", "Organize", "Publish", "Learn"].map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol>
        <p className={styles.hopeFeedback}>Create → Publish → Measure → Learn → Improve → Repeat</p>
        <BuildHopeEvidence src="/media/build-hope-content-operations/content-playbook.webp" label="View original content playbook" />
        <BuildHopeEvidence src="/media/build-hope-content-operations/feedback-loop.webp" label="View original feedback loop" />
      </div>
    </section>
    <section className={styles.operationsNarrative} aria-labelledby="build-hope-artifacts">
      <span>07 · Client presentation</span>
      <h3 id="build-hope-artifacts">What we shared with Build Hope</h3>
      <p>Open a slide to see the team’s original comparison, roadmap or publishing guide.</p>
      <BuildHopeArtifactGallery />
    </section>
    <section className={`${styles.operationsNarrative} ${styles.closingNarrative}`} aria-labelledby="build-hope-impact">
      <span>08 · Outcome</span>
      <div className={styles.closingCopy}>
      <h3 id="build-hope-impact">Build Hope put the plan into practice.</h3>
      <div className={styles.hopeImpact}>
        <article><span>September 2026</span><h4>Client walkthrough</h4><p>I walked the client through the 30-day plan and staff guide. We also shared ideas for posts and a way to organize event media.</p></article>
        <article><span>October 19, 2026</span><h4>Follow-up on posting activity</h4><p>I counted eight posts on the existing channel from October 1–19, compared with six across July (3), August (1) and September (2). The periods differ in length, so these counts alone can’t tell us how much the plan changed posting behavior.</p></article>
      </div>
      </div>
    </section>
    <section className={`${styles.operationsNarrative} ${styles.closingNarrative}`} aria-labelledby="build-hope-role">
      <span>09 · My role</span>
      <div className={styles.closingCopy}>
      <h3 id="build-hope-role">My contribution · Product Strategy &amp; Operations Consultant</h3>
      <div className={styles.hopeContributionGrid}>
        <article><span>01</span><h4>Problem definition</h4><p>I helped trace a request for more views back to the time staff spent preparing posts.</p></article>
        <article><span>02</span><h4>Tool testing</h4><p>I compared scheduling, reporting and cost across three tools and recommended Metricool.</p></article>
        <article><span>03</span><h4>Publishing plan</h4><p>I helped structure the content library and co-wrote the five-phase plan and staff guide in one week.</p></article>
        <article><span>04</span><h4>Client handoff</h4><p>I showed the client how to use the plan and guide together.</p></article>
      </div>
      <p>For a follow-up test, I proposed reusing event footage in short videos and tracking views, engagement and follower changes.</p>
      </div>
    </section>
  </div>;
}
