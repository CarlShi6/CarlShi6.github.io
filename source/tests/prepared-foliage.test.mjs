import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import test from 'node:test';
import {foliageInputHash} from '../scripts/foliage-input-hash.mjs';

const root=new URL('../',import.meta.url);
test('prepared foliage matches its artwork and model inputs without stale attachment data',async()=>{
 const prepared=JSON.parse(await readFile(new URL('app/homepage-poc/homepage-light-formation/foliage.generated.json',root),'utf8'));
 for(const [path,expected]of Object.entries(prepared.inputs)){
  const input=await readFile(new URL(path,root));
  assert.equal(foliageInputHash(path,input),expected,`${path} changed: regenerate with scripts/generate-foliage.mjs`);
  if(path.endsWith('.ts')){
   const lf=input.toString('utf8').replaceAll('\r\n','\n');
   assert.equal(foliageInputHash(path,Buffer.from(lf)),expected);
   assert.equal(foliageInputHash(path,Buffer.from(lf.replaceAll('\n','\r\n'))),expected);
  }
 }
 const mask=await readFile(new URL('public/media/ivory-cosmos/tree-growth/foliage-support.png',root));
 assert.equal(createHash('sha256').update(mask).digest('hex'),prepared.maskSha256);
 assert.equal(prepared.branches.length,54);assert.equal(prepared.leaves.length,117);
 const byIndex=new Map(),byId=new Map();
 for(const branch of prepared.branches){
  assert.ok(branch.parent===null||byIndex.has(branch.parent),'Parents must be restored before children');
  byIndex.set(branch.index,branch);byId.set(branch.id,branch);
 }
 for(const leaf of prepared.leaves){
  const branch=byId.get(leaf.parentBranchId),anchor=branch?.leafAnchors.find(anchor=>anchor.u===leaf.u);
  assert.ok(anchor,`Missing exact anchor for ${leaf.id}`);
  assert.ok([anchor.x,anchor.y,anchor.angle,branch.start,branch.span].every(Number.isFinite));
 }
});
