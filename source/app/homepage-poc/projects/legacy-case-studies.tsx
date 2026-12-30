'use client';
import {useEffect} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {StaticHomeLink} from '../static-home-link';
import {CsLogo} from '../cs-logo';
import {ThemeSwitch} from '../theme-switch';
import {caseStudyHref,legacyCaseDestination} from './case-study-routes';
import styles from './project-case-studies.module.css';

/** Public compatibility entry, uses only small previews and keeps chapter bookmarks working. */
export function LegacyCaseStudies({items}:{items:readonly {slug:string;title:string;image:string}[]}) {
 useEffect(()=>{
  const resolve=()=>{const target=legacyCaseDestination(location.hash);if(target){const url=new URL(target,location.origin);url.search=location.search;location.replace(url.href);}};
  resolve();window.addEventListener('hashchange',resolve);return()=>window.removeEventListener('hashchange',resolve);
 },[]);
 return <main className={styles.casesPage} data-case-index>
  <nav className={styles.caseNav} aria-label="Project case study navigation">
   <StaticHomeLink className={styles.homeLink} aria-label="Carl Shi — Home"><span className={styles.homeIcon}><CsLogo/></span><span className={styles.homeLabel}>Home</span></StaticHomeLink>
   <div className={styles.readingContext}><ThemeSwitch transition="circle"/></div><Link className={styles.indexLink} href="/homepage-poc/projects#projects">All Projects</Link>
  </nav>
  <section className={styles.caseDirectory}>
   <h1>Case Studies</h1>
   <ol>
    {items.map(item => (
     <li key={item.slug}>
      <Link href={caseStudyHref(item.slug)} prefetch={false}>
       <Image src={item.image} alt="" width={136} height={78} loading="lazy" unoptimized />
       {item.title}
       <span aria-hidden="true">→</span>
      </Link>
     </li>
    ))}
   </ol>
   <noscript>Choose a project above to continue from an older bookmark.</noscript>
  </section>
 </main>;
}
