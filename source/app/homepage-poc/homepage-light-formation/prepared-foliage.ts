import gsap from 'gsap';
import {MotionPathPlugin} from 'gsap/MotionPathPlugin';
import {branchSpecs} from '../light-home-v22/growth-model';
import {art} from '../light-home-v24-formation/artwork';
import type {Branch,Attachment} from '../light-foliage-attachment-study/model';
import prepared from './foliage.generated.json';

export const foliageMask='/media/ivory-cosmos/tree-growth/foliage-support.png';
export type PreparedFoliage={branches:Branch[];leaves:Attachment[]};

/** Restore the original guide samples. No image scans, flood fills or graph search. */
export function restoreFoliage():PreparedFoliage{
 gsap.registerPlugin(MotionPathPlugin);
 const branches:Branch[]=prepared.branches.map(branch=>{
  const raw=MotionPathPlugin.getRawPath(branchSpecs[branch.index].d);
  MotionPathPlugin.cacheRawPathMeasurements(raw,24);
  const points=Array.from({length:161},(_,i)=>{const p=MotionPathPlugin.getPositionOnPath(raw,i/160,true);return{x:p.x,y:p.y};});
  return {...branch,points,paintedAnchors:[],supportMask:foliageMask};
 });
 return {branches,leaves:prepared.leaves};
}

let pending:Promise<PreparedFoliage>|undefined;
export function loadPreparedFoliage(){
 return pending??=Promise.all([art,foliageMask].map(async src=>{
  const image=new Image();image.src=src;await image.decode();
 })).then(restoreFoliage).catch(error=>{pending=undefined;throw error;});
}
