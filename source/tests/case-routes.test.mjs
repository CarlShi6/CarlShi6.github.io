import assert from 'node:assert/strict';
import test from 'node:test';
import {caseStudySlugs,caseStudyHref,caseSections,legacyCaseDestination} from '../app/homepage-poc/projects/case-study-routes.ts';
import {productionRoutes} from '../scripts/production-policy.mjs';

test('all eight independent case pages are included in production in portfolio reading order',()=>{
  assert.deepEqual(caseStudySlugs, [
    'ai-pc-build-advisor', 'applyspace', 'build-hope-content-operations', 'denture-preview',
    'trendlab-ai', 'dog-behavior-camera', 'ai-travel-assistant', 'interactive-music-installation',
  ]);
  for(const slug of caseStudySlugs)assert.ok(productionRoutes.includes(caseStudyHref(slug).replace(/\/$/,'')));
});

test('legacy chapter and section bookmarks preserve their selected case and section',()=>{
  for(const slug of caseStudySlugs){
    assert.equal(legacyCaseDestination(`#${slug}`),caseStudyHref(slug));
    for(const {id} of caseSections[slug])assert.equal(legacyCaseDestination(`#${id}`),caseStudyHref(slug)+(id===slug?'':`#${id}`));
  }
  for(const [anchor,slug] of [['build-hope-reframe','build-hope-content-operations'],['build-hope-gaps','build-hope-content-operations'],['build-hope-playbook','build-hope-content-operations'],['aipc-real-photo-read','ai-pc-build-advisor'],['denture-video-caption','denture-preview']]){
    assert.equal(legacyCaseDestination('#'+anchor),caseStudyHref(slug)+'#'+anchor);
  }
  assert.equal(legacyCaseDestination(''),null);
  assert.equal(legacyCaseDestination('#unknown'),null);
  assert.equal(legacyCaseDestination('#%broken'),null);
});
