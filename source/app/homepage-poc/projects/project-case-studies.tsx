"use client";

import Link from 'next/link';
import {useEffect,useState,type ReactNode} from 'react';
import {StaticHomeLink} from '../static-home-link';
import {CsLogo} from '../cs-logo';
import {CursorHint} from '../cursor-hint';
import {ThemeSwitch} from '../theme-switch';
import {EditorialMotion} from '../editorial-motion';
import {AiPcLiveLink} from './ai-pc-live-link';
import {LineSidebar} from '@/src/components/react-bits/LineSidebar';
import {caseSections,caseStudySlugs,type CaseStudySlug} from './case-study-routes';
import type {ProjectCase} from './case-study-data';
import styles from './project-case-studies.module.css';

type CaseIntroduction=Pick<ProjectCase,'slug'|'title'|'navLabel'|'category'|'intro'|'facts'>;
/** Shared editorial shell. Only the selected case's server-rendered content is passed in. */
export function ProjectCaseStudyPage({project,projectIndex,hero,children,next}:{project:CaseIntroduction;projectIndex:number;hero:ReactNode;children:ReactNode;next:{href:string;label:string}}){
 const sections=caseSections[project.slug as CaseStudySlug];
 const [activeIndex,setActiveIndex]=useState(0),[chapterProgress,setChapterProgress]=useState(0);
 const readingItems=sections.map(section=>({href:`#${section.id}`,label:section.label}));
 useEffect(()=>{
  let frame=0,align=0;
  const update=()=>{
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const anchor=Math.min(innerHeight*.18,160);
    let active=0;
    sections.forEach((section,index)=>{if((document.getElementById(section.id)?.getBoundingClientRect().top??Infinity)<=anchor)active=index;});
    setActiveIndex(active);
    const bounds=document.getElementById(project.slug)?.getBoundingClientRect();
    if(bounds)setChapterProgress(Math.round(Math.min(1,Math.max(0,(anchor-bounds.top)/Math.max(1,bounds.height-innerHeight+anchor)))*100));
   });
  };
  // Preserve deep-section bookmarks without forcing an unrelated title jump.
  let requested='';try{requested=decodeURIComponent(location.hash.slice(1));}catch{/* Invalid hash. */}
  if(requested)align=requestAnimationFrame(()=>document.getElementById(requested)?.scrollIntoView({block:'start',behavior:'instant'}));
  update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);window.addEventListener('hashchange',update);
  const observer=new ResizeObserver(update);const chapter=document.getElementById(project.slug);if(chapter)observer.observe(chapter);
  return()=>{cancelAnimationFrame(frame);cancelAnimationFrame(align);observer.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('resize',update);window.removeEventListener('hashchange',update);};
 },[project.slug,sections]);
 const jumpToSection=(index:number)=>{const section=sections[index];if(section)location.hash=section.id;};
 return <main className={styles.casesPage} data-single-case={project.slug}>
  <CursorHint/><div className={styles.caseBackdrop} aria-hidden="true"/>
  <nav className={styles.caseNav} aria-label="Project case study navigation">
   <StaticHomeLink className={styles.homeLink} aria-label="Carl Shi — Home" data-cursor-hint="Main"><span className={styles.homeIcon} aria-hidden="true"><CsLogo/></span><span className={styles.homeLabel}>Home</span></StaticHomeLink>
   <div className={styles.readingContext}><ThemeSwitch transition="circle"/></div>
   <Link className={styles.indexLink} href="/homepage-poc/projects#projects"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M16 10H4m5-5-5 5 5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>All Projects</Link>
  </nav>
  <aside className={styles.readingRail} aria-label="On this page">
   <p className={styles.railEyebrow}>On this page</p>
   <LineSidebar items={readingItems} activeIndex={activeIndex} accentColor="var(--text)" textColor="var(--rail-muted)" markerColor="var(--bright-line)" markerLength={22} markerGap={10} maxShift={4} itemGap={18} fontSize={0.875} proximityRadius={65} smoothing={130}/>
   <div className={styles.readingProgress}><span>This project <b>{chapterProgress}%</b></span><progress max={100} value={chapterProgress} aria-label={`${project.navLabel} reading progress`}/><small>{String(projectIndex+1).padStart(2,'0')} / {String(caseStudySlugs.length).padStart(2,'0')}</small></div>
  </aside>
  <div className={styles.mobileReadingNav}>
   <label htmlFor="case-reading-section">On this page</label><select id="case-reading-section" value={activeIndex} onChange={event=>jumpToSection(Number(event.target.value))}>{sections.map((section,index)=><option value={index} key={section.id}>{section.label}</option>)}</select><span>{chapterProgress}%</span>
  </div>
  <section className={styles.caseChapter} data-build-hope={project.slug==='build-hope-content-operations'} data-denture={project.slug==='denture-preview'||undefined} data-compact-media={project.slug==='interactive-music-installation'} id={project.slug}>
   <header className={styles.caseOpening}>
    <div className={styles.caseIndex}><span>{String(projectIndex+1).padStart(2,'0')} / {String(caseStudySlugs.length).padStart(2,'0')}</span><i/></div>
    <div className={styles.caseTitleBlock}><span>{project.category}</span><h1><EditorialMotion key={project.slug} text={project.title}/></h1><p>{project.intro}</p>{project.slug==='ai-pc-build-advisor'&&<AiPcLiveLink/>}</div>
   </header>
   <div className={styles.caseLead}>
    <div className={styles.caseHeroMedia} data-build-hope={project.slug==='build-hope-content-operations'} data-luggage={project.slug==='ai-travel-assistant'}>{hero}</div>
    <dl className={styles.caseFacts}>{project.facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
   </div>
   {children}
  </section>
  <footer className={styles.caseFooter}>
   <Link href="/homepage-poc/projects#projects">← All Projects</Link><Link href={next.href}>Next · {next.label} →</Link><a href={`#${project.slug}`}>Back to top ↑</a>
  </footer>
 </main>;
}
