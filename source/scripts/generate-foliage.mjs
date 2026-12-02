// Run against the local Vite dev server after changing the original artwork or
// growth model. This is an authoring step, never a visitor-side dependency.
// node scripts/generate-foliage.mjs http://127.0.0.1:5202 /path/to/playwright/package.json
import {createRequire} from 'node:module';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {foliageInputHash} from './foliage-input-hash.mjs';
const [base='http://127.0.0.1:5202',playwrightPackage]=process.argv.slice(2);
const require=createRequire(playwrightPackage?resolve(playwrightPackage):import.meta.url);
const {chromium}=require('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true});
const inputs=['public/media/ivory-cosmos/tree-growth/bare-planet.webp','app/homepage-poc/homepage-rc4/growth-geometry.ts','app/homepage-poc/light-home-v22/growth-model.ts','app/homepage-poc/light-foliage-attachment-study/model.ts'];
try{
 // A neutral same-origin document also works before the generated JSON exists.
 const page=await browser.newPage();
 await page.route('**/__foliage_author__',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><head></head><body></body></html>'}));
 await page.goto(`${base}/__foliage_author__`);
 await page.evaluate(async()=>{
  const {default:refresh}=await import('/@react-refresh');refresh.injectIntoGlobalHook(window);
  window.$RefreshReg$=()=>{};window.$RefreshSig$=()=>type=>type;
  window.__vite_plugin_react_preamble_installed__=true;
 });
 const result=await page.evaluate(async()=>{
  const {makeSkeleton,attachments,sample}=await import('/app/homepage-poc/light-foliage-attachment-study/model.ts');
  const original=await makeSkeleton(),leaves=attachments(original,'both');
  return {mask:original[0].supportMask,leaves,branches:original.map(branch=>{
   const {raw,points,paintedAnchors,supportMask,...metadata}=branch;
   void raw;void points;void paintedAnchors;void supportMask;
   return {...metadata,leafAnchors:leaves.filter(leaf=>leaf.parentBranchId===branch.id).map(leaf=>({u:leaf.u,...sample(branch,leaf.u)}))};
  })};
 });
 const hashes=Object.fromEntries(await Promise.all(inputs.map(async path=>[path,foliageInputHash(path,await readFile(path))])));
 const output='app/homepage-poc/homepage-light-formation/foliage.generated.json';
 const mask='public/media/ivory-cosmos/tree-growth/foliage-support.png';
 await mkdir('public/media/ivory-cosmos/tree-growth',{recursive:true});
 await writeFile(mask,Buffer.from(result.mask.split(',')[1],'base64'));
 await writeFile(output,JSON.stringify({version:1,inputs:hashes,maskSha256:createHash('sha256').update(await readFile(mask)).digest('hex'),branches:result.branches,leaves:result.leaves})+'\n');
 console.log(`Generated ${result.branches.length} branches and ${result.leaves.length} attached leaves without rounding.`);
}finally{await browser.close();}
