"use client";
import {useEffect,useLayoutEffect,useRef,useState,useSyncExternalStore,type RefObject} from 'react';
import Link from 'next/link';
import {PortfolioIdentity} from '../ivory-home';
import {art,FormationArtwork,FallingLeaves} from '../light-home-v24-formation/artwork';
import {createFormation,type FoliageDriver} from '../light-home-v24-formation/motion';
import {foliageMask,loadPreparedFoliage,type PreparedFoliage} from './prepared-foliage';
import {FoliageRig} from '../light-foliage-attachment-study/rig';
import {createAttachedFoliage} from './attached-foliage';
import base from '../light-home-v23/study.module.css';
import world from '../light-home-v24-formation/world.module.css';
import styles from './scene.module.css';
import {BotanicalPreview} from './botanical-preview';
import {HomepageBotanicalScan} from '../botanical-scan/home-interactions';

export type FormationController=ReturnType<typeof createFormation>;
const subscribe=()=>()=>undefined;
export function FormationScene({controllerRef,interactive=false,active=true,unifiedScan=false}:{controllerRef:RefObject<FormationController|null>;interactive?:boolean;active?:boolean;unifiedScan?:boolean}){
 const root=useRef<HTMLDivElement>(null);
 const driver=useRef<FoliageDriver|null>(null);
 const [rig,setRig]=useState<PreparedFoliage|null>(null);
 const [artFailed,setArtFailed]=useState(false);
 // Keep the original collection links in server HTML and without JavaScript.
 const hydrated=useSyncExternalStore(subscribe,()=>true,()=>false);
 useLayoutEffect(()=>{
  const element=root.current!,api=createFormation(element,interactive?{getFoliage:()=>driver.current}:{});let disposed=false;
  controllerRef.current=api;
  // Parent controller takes over synchronously for the initial entrance; instant
  // theme switches (mobile/reduced motion) use this complete, accessible state.
  api.finish();
  const image=new Image();image.src=art;
  void image.decode().catch(()=>{}).then(()=>{if(!disposed&&!interactive)element.dataset.artReady='true';});
  return()=>{disposed=true;api.dispose();if(controllerRef.current===api)controllerRef.current=null;};
 },[controllerRef,interactive]);
 useEffect(()=>{
  if(!interactive)return;
  let disposed=false;
  void loadPreparedFoliage().then(prepared=>{if(!disposed)setRig(prepared);}).catch(()=>{if(!disposed)setArtFailed(true);});
  return()=>{disposed=true;};
 },[interactive]);
 useLayoutEffect(()=>{
  if(!rig||!interactive)return;
  const api=controllerRef.current!;driver.current=createAttachedFoliage(root.current!,rig.branches,rig.leaves);
  const state=api.snapshot();api.seek(state.progress);if(state.settled)api.finish();else if(!state.paused)api.play();
  root.current!.dataset.artReady='true';
  return()=>{driver.current=null;};
 },[rig,interactive,controllerRef]);
 return <div ref={root} className={`${base.page} ${world.page} ${styles.scene}`} data-formation-scene data-attached-foliage={interactive} data-art-ready="false" aria-label="Ivory Cosmos portfolio">
  {interactive&&<link rel="preload" as="image" href={foliageMask}/>}
  {!unifiedScan && <div className={base.note}><span>01 / Personal universe</span><span>AI · Product · Design</span></div>}
  <section className={base.scene} data-light-stage aria-label="A watercolor planet grows trees and releases falling leaves">
   <div className={`${base.composition} ${world.composition}`} data-light-composition>
    <div className={base.world}><FormationArtwork/><span className={styles.center} data-light-center aria-hidden="true"/><PortfolioIdentity portfolio={unifiedScan}/></div>
    {interactive&&rig&&<FoliageRig branches={rig.branches} leaves={rig.leaves} mode="both" interactive/>}
    {unifiedScan&&<div className={styles.collectionHints}>
     <span>Projects<svg viewBox="0 0 36 12" aria-hidden="true"><path d="M1 6H33M28 1L33 6L28 11"/></svg></span>
     <span>Skills<svg viewBox="0 0 36 12" aria-hidden="true"><path d="M1 6H33M28 1L33 6L28 11"/></svg></span>
    </div>}
    {artFailed&&<nav className={styles.artFallback} aria-label="Portfolio collections"><Link href="/homepage-poc/projects#projects">Explore projects →</Link><Link href="/homepage-poc/projects#skills">Explore skills →</Link></nav>}
    {interactive&&active&&hydrated&&rig?(unifiedScan?<HomepageBotanicalScan sceneRef={root} rig={rig}/>:<BotanicalPreview sceneRef={root} active={active}/>):unifiedScan?<noscript><nav aria-label="Portfolio collections"><Link href="/homepage-poc/projects#projects">Explore my work</Link>{' · '}<Link href="/homepage-poc/projects#skills">Explore my toolbox</Link></nav></noscript>:<div className={`${base.labels} ${world.labels} ${styles.labels}`}>
     <span><Link href="/homepage-poc/projects#projects">Projects<small>Explore my work</small></Link></span>
     <span><Link href="/homepage-poc/projects#skills">Skills<small>Explore my toolbox</small></Link></span>
    </div>}
   </div>
  </section>
  <FallingLeaves/>
  <footer className={base.footer}><span>Page inspired by The Little Prince</span></footer>
 </div>;
}
