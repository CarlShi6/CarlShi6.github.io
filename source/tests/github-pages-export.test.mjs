import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { createHash } from "node:crypto";
import test from "node:test";
import { productionRoutes } from '../scripts/production-policy.mjs';
import { sourceRoutes } from '../scripts/prepare-production-routes.mjs';
import {caseStudySlugs,caseStudyHref,caseSections} from '../app/homepage-poc/projects/case-study-routes.ts';

const output = new URL("../dist/client/", import.meta.url);

test("exports the portfolio and case studies with GitHub Pages metadata", async () => {
  for (const route of ["index.html", "homepage-poc/projects/index.html", "homepage-poc/projects/case-studies/index.html", ...caseStudySlugs.map(slug=>caseStudyHref(slug).slice(1)+"index.html")]) {
    const html = await readFile(new URL(route, output), "utf8");
    assert.match(html, /https:\/\/carlshi6\.github\.io/);
    assert.doesNotMatch(html, /localhost:3000/);
    const path = route === "index.html" ? "" : route.replace(/index\.html$/, "");
    assert.ok(html.includes(`rel="canonical" href="https://carlshi6.github.io/${path}"`));
    assert.match(html, /name="robots" content="index, follow"/);
  }
});

test("excludes development route HTML and RSC while retaining their source", async () => {
  const experiments=sourceRoutes().filter(route=>!productionRoutes.includes(route));
  assert.ok(experiments.length>=37);
  for(const route of experiments){
    await assert.rejects(access(new URL(route.slice(1)+'/index.html',output)));
    await assert.rejects(access(new URL(route.slice(1)+'.rsc',output)));
    await access(new URL('../app'+route+'/page.tsx',import.meta.url));
  }
  const manifest=JSON.parse(await readFile(new URL('../dist/server/vinext-prerender.json',import.meta.url),'utf8'));
  for(const entry of manifest.routes)assert.ok(productionRoutes.includes(entry.route)||entry.route==='/404',entry.route);
  for(const environment of ['client','ssr','rsc']){
    const modules=JSON.parse(await readFile(new URL(`../dist/release-modules/${environment}.json`,import.meta.url),'utf8'));
    for(const route of experiments)assert.ok(!modules.some(path=>path===`app${route}/page.tsx`),`${environment}: ${route}`);
  }
  for (const route of ["index.html", "homepage-poc/projects/index.html", "homepage-poc/projects/case-studies/index.html", ...caseStudySlugs.map(slug=>caseStudyHref(slug).slice(1)+"index.html")]) {
    const html = await readFile(new URL(route, output), "utf8");
    assert.doesNotMatch(html, /<a[^>]+href="[^"]*(?:typography-motion-lab|dark-motion-e6|homepage-rc2)/);
    const links=[...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match=>new URL(match[1],'http://localhost').pathname.replace(/\/$/,''));
    for(const route of experiments)assert.ok(!links.includes(route),`Public navigation links to ${route}`);
  }
});

test("omits experiment entry modules and unused artwork without removing shared production modules", async()=>{
  const modules=JSON.parse(await readFile(new URL('../dist/release-modules/client.json',import.meta.url),'utf8'));
  for(const name of ['typography-motion-lab/lab.tsx','inner-theme-transition-study/study.tsx','theme-spiral-prototype.tsx','dark-motion-e6/prototype.tsx'])assert.ok(!modules.some(path=>path.endsWith(name)),name);
  for(const name of ['editorial-motion.tsx','homepage-light-formation/controller.ts','dark-reference-flow/scanner.tsx'])assert.ok(modules.some(path=>path.endsWith(name)),name);
  for(const path of ['homepage-poc/motion-e6/approved-field-1440.png','models/carl-wing-hero.glb'])await assert.rejects(access(new URL(path,output)));
  const audit=JSON.parse(await readFile(new URL('../dist/production-audit.json',import.meta.url),'utf8'));
  assert.deepEqual([...audit.htmlRoutes].sort(),[...productionRoutes].sort());
  for(const path of audit.includedAssets)await access(new URL(path.slice(1),output));
});

test("every case opens with a direct link to its own evidence", async () => {
  for (const slug of caseStudySlugs) {
    const html = await readFile(new URL(caseStudyHref(slug).slice(1) + "index.html", output), "utf8");
    const opening = html.split(`id="${slug}"`)[1]?.split("</header>")[0];
    const target = opening?.match(/<a\b[^>]*href="#([^"]+)"/)?.[1];
    assert.ok(target, `Missing evidence shortcut on ${slug}`);
    assert.notEqual(target, slug);
    assert.equal(html.split(`id="${target}"`).length, 2, `Expected one destination for #${target}`);
    if (slug === "ai-pc-build-advisor") {
      assert.match(opening, /single-photo test/);
      assert.match(opening, /2\.5 seconds, down from 10\.8/);
      assert.match(opening, /about 16 seconds/);
    }
  }
});

test("case openings start with a single title and keep reading links and historical anchors intact", async () => {
  for (const slug of caseStudySlugs) {
    const page = await readFile(new URL(caseStudyHref(slug).slice(1) + "index.html", output), "utf8");
    const opening = page.split(`id="${slug}"`)[1]?.split("</header>")[0] ?? "";
    assert.equal(opening.split("<h1>").length, 2, slug);
    assert.doesNotMatch(opening.split("<h1>")[0], /<(?:small|span|p)\b/);
    for (const {id} of caseSections[slug]) assert.equal(page.split(`id="${id}"`).length, 2, id);
    if (["dog-behavior-camera", "ai-travel-assistant", "interactive-music-installation"].includes(slug)) {
      for (const suffix of ["problem", "system", "evidence", "outcome"]) {
        assert.equal(page.split(`id="${slug}-${suffix}"`).length, 2, slug + "-" + suffix);
      }
    }
  }
});

test("visual choices have labeled, linked evidence in the static export", async () => {
  for (const slug of ["dog-behavior-camera", "ai-travel-assistant", "applyspace"]) {
    const page = await readFile(new URL(caseStudyHref(slug).slice(1) + "index.html", output), "utf8");
    const inputs = [...page.matchAll(/<input\b[^>]*type="radio"[^>]*>/g)].map(match => match[0]);
    assert.ok(inputs.length >= 4, slug);
    for (const input of inputs) {
      const id = input.match(/\bid="([^"]+)"/)?.[1];
      const target = input.match(/\baria-controls="([^"]+)"/)?.[1];
      assert.ok(target && page.includes(`id="${target}"`), input);
      assert.ok(id ? page.includes(`for="${id}"`) : page.includes("<label>" + input), input);
    }
  }
});

test("includes the current Build Hope narrative and interactive controls", async () => {
  const html = await readFile(new URL("homepage-poc/projects/case-studies/build-hope-content-operations/index.html", output), "utf8");
  for (const content of ["Product Strategy &amp; Operations Consultant", "What I delivered in one week", "September 2026 team comparison", "Explore the proposed content operations workflow", "In this phase · Proposed tasks", "The periods differ in length", "Build Hope put the plan into practice"]) assert.ok(html.includes(content), content);
  assert.match(html, /type="range" min="1" max="30"/);
  assert.doesNotMatch(html, /Alphabet|Saratoga/);
});

test("exports the current résumé and skill artwork", async () => {
  const digest = bytes => createHash("sha256").update(bytes).digest("hex");
  assert.equal(digest(await readFile(new URL("carl-shi-resume.pdf", output))), digest(await readFile(new URL("../public/carl-shi-resume.pdf", import.meta.url))));
  for (const name of ["ai", "build", "design", "strategy"]) await access(new URL(`media/skill-objects/${name}.png`, output));
});

test("the project directory ships small previews and defers offscreen video posters", async () => {
  const html = await readFile(new URL("homepage-poc/projects/index.html", output), "utf8");
  const pictures = [...html.matchAll(/<picture>(.*?)<\/picture>/g)].map(match => match[1]);
  // These team projects have interactive previews separate from the accordion.
  assert.equal(pictures.length, caseStudySlugs.filter(slug => !['applyspace', 'trendlab-ai'].includes(slug)).length);
  for (const slug of caseStudySlugs) assert.ok(html.includes(`href="${caseStudyHref(slug)}"`), slug);
  assert.match(pictures[0], /loading="eager"/);
  let mobileBytes = 0;
  for (const picture of pictures) {
    const preview = picture.match(/<source\b[^>]*\bsrcset="([^"]+)"/i)?.[1];
    const fallback = picture.match(/<img\b[^>]*\bsrc="([^"]+)"/)?.[1];
    assert.ok(fallback && fallback.startsWith('/media/'));
    await access(new URL(fallback.slice(1), output));
    mobileBytes += (await readFile(new URL((preview ?? fallback).slice(1), output))).length;
  }
  assert.ok(mobileBytes < 160 * 1024, 'avoid downloading full case assets for directory thumbnails');
  const clips = [...html.matchAll(/<video\b[^>]*>/g)].map(match => match[0]);
  assert.equal(clips.length, 2);
  for (const clip of clips) {
    assert.match(clip, /preload="none"/);
    assert.doesNotMatch(clip, /\sposter=/);
    const poster = clip.match(/data-poster="([^"]+)"/)?.[1];
    assert.ok(poster);
    await access(new URL(poster.slice(1), output));
  }
});

test("ships the original Denture captures and three ApplySpace team prototype screens", async () => {
  const captureNames = ["entry", "review", "adjust", "depth", "before", "after", "draft", "record"];
  for (const [page, directory, expected] of [
    ["homepage-poc/projects/case-studies/denture-preview/index.html", "/media/denture-preview/", captureNames.map(name => `original-${name}.webp`)],
    ["homepage-poc/projects/index.html", "/media/applyspace/", ["job-posting.jpg", "application-materials.jpg", "quick-recall.jpg"]],
  ]) {
    const html = await readFile(new URL(page, output), "utf8");
    const images = new Set();
    const story = directory === '/media/applyspace/' ? html.split('id="applyspace"')[1]?.split('</article>')[0] : html;
    assert.ok(story, page);
    for (const [tag] of story.matchAll(/<img\b[^>]*>/gi)) {
      const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
      if (!src?.startsWith(directory)) continue;
      assert.match(tag, /\balt="[^"]+"/, `Missing image description for ${src}`);
      await access(new URL(src.slice(1), output));
      images.add(src);
    }
    assert.deepEqual([...images].sort(), expected.map(name => directory + name).sort(), page);
  }
  const archive = await readFile(new URL("homepage-poc/projects/index.html", output), "utf8");
  assert.match(archive, /<img\b[^>]*\bsrc="\/media\/denture-preview\/original-cover\.webp"/);
  assert.doesNotMatch(archive, /<img\b[^>]*\bsrc="\/media\/denture-preview\/denture-preview-poster\.jpg"/);
  await access(new URL("media/denture-preview/original-cover.webp", output));
});

test("both team projects link to their public demos from the archive and case opening", async () => {
  const archive = await readFile(new URL("homepage-poc/projects/index.html", output), "utf8");
  for (const [slug, url] of [
    ["applyspace", "https://applyspace-demo.sunsetz.chatgpt.site/"],
    ["trendlab-ai", "https://trendlab-ai.vercel.app/"],
  ]) {
    const href = caseStudyHref(slug);
    const story = archive.split(`id="${slug}"`)[1]?.split("</article>")[0];
    assert.ok(story?.includes(`href="${href}"`), slug);
    const page = await readFile(new URL(href.slice(1) + "index.html", output), "utf8");
    const opening = page.split(`id="${slug}"`)[1]?.split("</header>")[0];
    for (const block of [story, opening]) {
      assert.ok(block?.includes(`href="${url}" target="_blank" rel="noopener noreferrer"`), url);
    }
    for (const {id} of caseSections[slug]) assert.equal(page.split(`id="${id}"`).length, 2, id);
  }
});

test("TrendLab exports the duration control in both previews and ships the original Knovus media", async () => {
  const archive = await readFile(new URL("homepage-poc/projects/index.html", output), "utf8");
  const page = await readFile(new URL(caseStudyHref("trendlab-ai").slice(1) + "index.html", output), "utf8");
  const story = archive.split('id="trendlab-ai"')[1]?.split("</article>")[0];
  const hero = page.split('id="trendlab-ai"')[1]?.split('id="trendlab-ai-scope"')[0];
  for (const preview of [story, hero]) {
    assert.match(preview, /<input\b(?=[^>]*type="range")(?=[^>]*min="5")(?=[^>]*max="45")/);
    assert.ok(preview.includes('src="/media/trendlab-ai/mascot.png"'));
  }
  for (const file of ["mascot.png", "day1.jpg", "day3.jpg"]) {
    assert.ok(page.includes(`src="/media/trendlab-ai/${file}"`), file);
    await access(new URL(`media/trendlab-ai/${file}`, output));
  }
});

test("ApplySpace keeps four prototype steps and implementation evidence on its own page", async () => {
  const href = caseStudyHref("applyspace");
  const page = await readFile(new URL(href.slice(1) + "index.html", output), "utf8");
  for (const file of ["job-posting", "application-materials", "packet-saved", "quick-recall"]) {
    assert.ok(page.includes(`aria-controls="view-${file}"`));
    assert.ok(page.includes(`id="view-${file}"`));
    assert.ok(page.includes(`src="/media/applyspace/${file}.jpg"`));
    await access(new URL(`media/applyspace/${file}.jpg`, output));
  }
  for (const file of ["applications", "applications-mobile", "before", "after"]) {
    assert.ok(page.includes(`/media/applyspace/${file}.png`));
    await access(new URL(`media/applyspace/${file}.png`, output));
  }
  assert.match(page, /haven’t retested the changes/);
  assert.match(page, /github.com\/eileenyhz\/applyspace\/pull\/2/);
  assert.match(page, /eileenyhz.github.io\/applyspace-fp2\/#testing/);
});
