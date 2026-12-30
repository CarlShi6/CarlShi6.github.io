import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {productionRoutes} from '../scripts/production-policy.mjs';
import {sourceRoutes} from '../scripts/prepare-production-routes.mjs';
import {caseStudySlugs,caseStudyHref} from '../app/homepage-poc/projects/case-study-routes.ts';

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  const fetch = typeof worker === "function" ? worker : worker.fetch.bind(worker);

  return fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the accessible Light homepage without a hidden Dark runtime", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Carl Shi — AI Product &amp; Technical Product<\/title>/i);
  assert.match(html, /Ivory Cosmos portfolio/i);
  assert.match(html, /Carl Shi — AI Product and Technical Product/i);
  assert.match(html, /href="\/homepage-poc\/projects#projects"/);
  assert.match(html, /href="\/homepage-poc\/projects#skills"/);
  assert.match(html, /data-home-light="formation-v24"/);
  assert.match(html, /data-formation-art/);
  assert.match(html, /data-falling-layer/);
  assert.match(html, /Explore my work/);
  assert.match(html, /Explore my toolbox/);
  assert.doesNotMatch(html, /Formation · Motion controls/);
  assert.doesNotMatch(html, /href="\/homepage-poc\/projects#education"/);
  assert.match(html, />Carl Shi<\/h1>/);
  assert.match(html, /I’m a USC master’s student building AI tools and interactive prototypes\./);
  assert.doesNotMatch(html, /Design × Business × Technology/);
  assert.match(html, /View projects/);
  assert.match(html, /href="\/homepage-poc\/projects#about"/);
  assert.doesNotMatch(html, /mailto:|carlshi617@gmail\.com/);
  assert.doesNotMatch(html, /New York University|M\.S\. IDBT/);
  assert.match(html, /href="\/carl-shi-resume\.pdf"/);
  assert.doesNotMatch(html, />View selected work<\/a>/);
  assert.doesNotMatch(html, /AI products,<span> made clear\.<\/span>/);
  assert.doesNotMatch(html, /carl-wing-hero\.glb/);
  assert.doesNotMatch(html, /WebGL motion E study|Motion E · Inspector|E\.6 Tidal Inspector|Dark gravitational portfolio system/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("server-renders the original Denture workflow and a separate optional synthetic illustration", async () => {
  const [indexResponse, caseResponse] = await Promise.all([render('/homepage-poc/projects/'), render('/homepage-poc/projects/case-studies/denture-preview/')]);
  const index = await indexResponse.text();
  const cases = await caseResponse.text();
  assert.match(index, /href="\/homepage-poc\/projects\/case-studies\/denture-preview\/"/);
  assert.match(index, /href="\/homepage-poc\/projects\/case-studies\/">All 8 cases<\/a>/);
  const chapter = cases.split('id="denture-preview"')[1]?.split('<footer')[0] ?? '';
  const replay = chapter.match(/<details\b[^>]*>[\s\S]*?<video\b[\s\S]*?<\/details>/i)?.[0] ?? "";
  const story = chapter.replace(replay, "");
  assert.match(story, /Before · Current draft/);
  assert.match(story, /After · Candidate/);
  for (const observed of [/0\.028/, /119/, /Area 1/i, /Withdraw/i]) assert.match(story, observed);
  assert.doesNotMatch(story, /\bSmooth\b|0\.016|denture-preview-poster\.jpg/i);
  assert.match(replay, /synthetic/i);
  assert.doesNotMatch(story, /<video\b/i);
  assert.match(chapter, /<video[^>]*controls=""[^>]*playsInline=""[^>]*preload="none"/i);
  assert.doesNotMatch(chapter, /<video[^>]*(?:autoplay|loop)/i);
  assert.match(chapter, /kind="captions"[^>]*src="\/media\/denture-preview\/denture-preview.en.vtt"/);
  assert.match(chapter, /src="\/media\/denture-preview\/denture-preview.mp4" type="video\/mp4"/);
});

test("server-renders the final project index and case-study routes", async () => {
  const [projectsResponse, casesResponse] = await Promise.all([
    render("/homepage-poc/projects/"),
    render("/homepage-poc/projects/case-studies/"),
  ]);

  assert.equal(projectsResponse.status, 200);
  assert.equal(casesResponse.status, 200);

  const projectsHtml = await projectsResponse.text();
  const projectHeading = projectsHtml.match(/<h1>[\s\S]*?<\/h1>/)?.[0] ?? "";
  assert.match(projectHeading, /data-semantic[^>]*>Projects<\/span>/);
  assert.match(projectHeading, /aria-hidden="true"/);
  assert.doesNotMatch(projectHeading, /data-motion-state="running"/);
  assert.doesNotMatch(projectsHtml, /Three connected views\./);
  assert.match(projectsHtml, /AI PC Build Advisor/);
  assert.match(projectsHtml, /Dog Behavior Camera/);
  assert.match(projectsHtml, /Luggage Helper/);
  assert.match(projectsHtml, /Music Pulse/);
  assert.match(projectsHtml, /<h2>Skills<\/h2>/);
  assert.match(projectsHtml, /<h2>About<\/h2>/);
  assert.doesNotMatch(projectsHtml, /Explore the product decisions|Beyond the case studies/);
  assert.doesNotMatch(projectsHtml, /<h3>Skills, organized by practice\.<\/h3>/);
  assert.match(projectsHtml, /USC Iovine and Young Academy/);
  assert.match(projectsHtml, /M\.S\. in Integrated Design, Business and Technology/);
  assert.match(projectsHtml, /New York University/);
  assert.match(projectsHtml, /B\.S\. in Computer Science, minor in Integrated Media Design/);
  assert.match(projectsHtml, /Product Strategy/);
  assert.match(projectsHtml, /AI Product/);
  assert.doesNotMatch(projectsHtml, /ONNX|Full-stack builder/i);
  assert.match(projectsHtml, /Interaction Design/);
  assert.match(projectsHtml, /data-skills-overview/);
  assert.match(projectsHtml, /Engineering &amp; Testing/);
  assert.match(projectsHtml, /Xfanatical/);
  assert.match(projectsHtml, /8 reviewed pull requests/);
  const map = projectsHtml.indexOf('id="project-map-title"');
  for (const slug of ["applyspace", "trendlab-ai"]) {
    const position = projectsHtml.indexOf(`id="${slug}"`);
    assert.ok(position >= 0 && position < map, `${slug} preview appears before the map`);
  }
  assert.match(projectsHtml, /aria-label="Contact Carl Shi"/);
  assert.match(projectsHtml, /<script>[^<]+stopImmediatePropagation/);
  for (const [slug, section] of [
    ["build-hope-content-operations", "build-hope-roadmap"],
    ["ai-pc-build-advisor", "aipc-opportunity"],
    ["denture-preview", "denture-before"],
    ["dog-behavior-camera", "dog-behavior-camera-evidence"],
  ]) {
    assert.ok(projectsHtml.includes(`href="${caseStudyHref(slug)}#${section}"`));
    const target = await (await render(caseStudyHref(slug))).text();
    assert.ok(target.includes(`id="${section}"`));
  }
  assert.doesNotMatch(projectsHtml, /Drag horizontally or use the arrow keys to scroll/);
  assert.doesNotMatch(projectsHtml, /See project/i);
  assert.match(projectsHtml, /href="\/"/);

  const directoryHtml = await casesResponse.text();
  assert.match(directoryHtml, /Project Case Studies — Carl Shi/);
  assert.doesNotMatch(directoryHtml, /data-single-case|<video/);
  const directory = directoryHtml.match(/<ol\b[^>]*>([\s\S]*?)<\/ol>/)?.[1] ?? "";
  assert.deepEqual([...directory.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => match[1]), caseStudySlugs.map(caseStudyHref));
  const casesHtml = (await Promise.all(caseStudySlugs.map(async slug => (await render(caseStudyHref(slug))).text()))).join('');
  assert.match(casesHtml, /id="ai-pc-build-advisor"/);
  // Keep the new local-beta evidence separate from earlier prototype research.
  const aiPcChapter = casesHtml.split('id="ai-pc-build-advisor"')[1]?.split('id="dog-behavior-camera"')[0] ?? '';
  for (const image of ['photo-entry', 'exploded-build', 'inspect-and-swap', 'shopping-plan']) {
    assert.ok(aiPcChapter.includes(`/media/ai-pc-build-advisor/v3/${image}.jpg`));
  }
  assert.match(aiPcChapter, /Live preview · Early access/);
  assert.doesNotMatch(aiPcChapter, /Not publicly launched/);
  assert.match(aiPcChapter, /href="https:\/\/ai-pc-build-advisor.ai-pc-build-advisor-carl.workers.dev\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(aiPcChapter, /Try live app/);
  assert.match(aiPcChapter, /proportions estimated/);
  assert.match(aiPcChapter, /One real photo/);
  assert.match(aiPcChapter, /not a general accuracy benchmark/);
  assert.match(aiPcChapter, /Earlier prototype · June–August 2026/);
  assert.match(aiPcChapter, /Two of three early testers/);
  assert.match(aiPcChapter, /Try the white showcase sample/);
  assert.match(aiPcChapter, /Does the shopping list follow each swap/);
  assert.match(aiPcChapter, /first 3D part appeared in 2\.5 seconds/);
  assert.match(casesHtml, /id="dog-behavior-camera"/);
  assert.match(casesHtml, /id="ai-travel-assistant"/);
  assert.match(casesHtml, /id="interactive-music-installation"/);
  assert.match(casesHtml, /Live preview · Early access/);
  assert.match(casesHtml, /8 platforms/);
  assert.match(casesHtml, /Metricool/);
  assert.match(casesHtml, /Content assets/);
  assert.match(casesHtml, /Client walkthrough/);
  assert.match(casesHtml, /Build Hope put the plan into practice/);
  assert.doesNotMatch(casesHtml, /No verified quote or adoption record/);
  assert.match(casesHtml, /href="\/"/);
});

test("preserves the remote Travel redesign and its original evidence on its independent page", async () => {
  const response = await render(caseStudyHref("ai-travel-assistant"));
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Luggage Helper visual redesign based on the existing mobile prototype/);
  for (const stage of ["01 / Set the trip", "02 / Check an item", "03 / See the whole bag"]) {
    assert.ok(html.includes(stage), `Missing remote Travel stage: ${stage}`);
  }
  assert.match(html, /Untested redesign\. The original tested screens are below\./);
  assert.match(html, /Travelers still need to verify airline and customs rules/);
  for (const asset of ["app-home-screen.png", "app-item-analysis-flow.png", "app-trip-summary.png", "app-testing-photos.png"]) {
    assert.ok(html.includes(`/media/luggage-helper/${asset}`), `Missing original Travel evidence: ${asset}`);
  }
  assert.doesNotMatch(html, /My contribution · Product Strategy/);
  assert.doesNotMatch(html, /No verified quote or adoption record/);
  assert.match(html, /data-editorial-motion/);
});

test("redirects retired public routes into the final portfolio", async () => {
  const redirects = [
    ["/homepage-poc/", "/"],
    ["/work/", "/homepage-poc/projects#projects"],
    ["/motion-study/", "/homepage-poc/projects/case-studies/ai-pc-build-advisor/"],
    ["/motion-study-v2/", "/homepage-poc/projects/case-studies/ai-pc-build-advisor/"],
    ["/motion-study-v4/", "/homepage-poc/projects/case-studies/ai-pc-build-advisor/"],
    ["/motion-study-v5/", "/homepage-poc/projects/case-studies/ai-pc-build-advisor/"],
    ["/homepage-poc/systems/", "/homepage-poc/projects#projects"],
    ["/homepage-poc/education/", "/"],
  ];

  for (const [pathname, destination] of redirects) {
    const response = await render(pathname);
    assert.match(String(response.status), /^30[178]$/);
    const location = new URL(response.headers.get("location") ?? "", "http://localhost");
    assert.equal(`${location.pathname}${location.hash}`, destination);
  }
});

test('each case has one independent semantic article without mounting other projects', async () => {
  for (const slug of caseStudySlugs) {
    const response = await render(caseStudyHref(slug));
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, new RegExp(`data-single-case="${slug}"`));
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${slug}: one page title`);
    assert.match(html, /data-editorial-motion/);
    assert.doesNotMatch(html, /· Project evidence|The new hero is a visual redesign/);
    assert.match(html, /case-reading-section/);
    assert.match(html, /href="mailto:carlshi617@gmail\.com"/);
    assert.match(html, /href="\/carl-shi-resume\.pdf"/);
    assert.match(html, /linkedin\.com\/in\/carl-shi-0a3843254/);
    assert.equal([...html.matchAll(/Next · /g)].length, 1, slug);
    const next = caseStudySlugs[(caseStudySlugs.indexOf(slug) + 1) % caseStudySlugs.length];
    const nextLink = html.match(/<a\b[^>]*href="([^"]+)"[^>]*>Next · /)?.[1];
    assert.equal(nextLink, caseStudyHref(next), `${slug} continues in switcher order`);
    const switcher = html.match(/<nav\b[^>]*aria-label="Switch project"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(switcher, `${slug}: has project navigation before hydration`);
    const links = [...switcher.matchAll(/<a\b[^>]*>/g)].map(match => match[0]);
    assert.deepEqual(links.map(link => link.match(/href="([^"]+)"/)?.[1]), caseStudySlugs.map(caseStudyHref));
    assert.deepEqual(links.filter(link => link.includes('aria-current="page"')).map(link => link.match(/href="([^"]+)"/)?.[1]), [caseStudyHref(slug)]);
    for (const other of caseStudySlugs.filter(value => value !== slug)) {
      assert.ok(!html.includes(`id="${other}"`), `${slug} mounts ${other}`);
    }
  }
});

test("keeps the root wired to Light formation while preserving RC1–RC4 source but not public routes", async () => {
  const [page, homepage, scenes, rc2] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/homepage-poc/homepage-poc.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/homepage-poc/spatial-scenes.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/homepage-poc/homepage-rc3/prototype.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /HomepagePoc/);
  assert.match(homepage, /import \{HomepageLightFormation\}/);
  assert.match(rc2, /href="\/"/);
  assert.doesNotMatch(scenes, /useGLTF\.preload/);
  for (const route of sourceRoutes().filter(route=>!productionRoutes.includes(route))) {
    const response = await render(route+'/');
    assert.equal(response.status, 404);
    const html = await response.text();
    assert.doesNotMatch(html, /Ivory Cosmos portfolio/);
    assert.doesNotMatch(html, /Dark gravitational portfolio system/);
  }
});
