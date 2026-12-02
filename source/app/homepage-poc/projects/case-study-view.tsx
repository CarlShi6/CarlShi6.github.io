import Image from 'next/image';
import type {Metadata} from 'next';
import {ProjectCaseStudyPage} from './project-case-studies';
import {projectCases} from './case-study-data';
import {caseStudyHref,type CaseStudySlug} from './case-study-routes';
import {BuildHopeBlueprint} from './build-hope-visuals';
import {BuildHopeCaseContent} from './build-hope-case-content';
import {AiPcCaseContent} from './ai-pc-case-content';
import {DenturePreviewContent,DenturePreviewVideo} from './denture-preview';
import {LuggageHelperVisual} from './luggage-helper-visual';
import {GenericCaseContent} from './generic-case-content';
import styles from './project-case-studies.module.css';

export function caseStudyMetadata(slug:CaseStudySlug):Metadata {
 const project=projectCases.find(item=>item.slug===slug)!;
 return {title:`${project.title} — Carl Shi`,description:project.intro,robots:{index:true,follow:true},alternates:{canonical:caseStudyHref(slug)},openGraph:{title:`${project.title} — Carl Shi`,description:project.intro,url:caseStudyHref(slug),images:[{url:project.heroImage,alt:project.heroAlt}]}};
}

/** Render exactly one chapter on the server: unrelated cases and images never mount. */
export function CaseStudyView({slug}:{slug:CaseStudySlug}) {
 const projectIndex=projectCases.findIndex(item=>item.slug===slug),project=projectCases[projectIndex];
 const nextProject=projectCases[(projectIndex+1)%projectCases.length],next={href:caseStudyHref(nextProject.slug),label:nextProject.navLabel};
 const {title,navLabel,category,intro,facts}=project;
 const hero=slug==='denture-preview'?<DenturePreviewVideo/>:slug==='build-hope-content-operations'?<BuildHopeBlueprint compact/>:slug==='ai-travel-assistant'?<LuggageHelperVisual/>:<Image src={project.heroImage} alt={project.heroAlt} fill style={{objectFit:'contain'}} sizes="(max-width: 760px) 94vw, 72vw" unoptimized/>;
 return <ProjectCaseStudyPage project={{slug,title,navLabel,category,intro,facts}} projectIndex={projectIndex} hero={hero} next={next}>
  {slug==='build-hope-content-operations'?<>
   <aside className={styles.hopeContribution}><span>My contribution · Product Strategy & Operations Consultant</span><p>I clarified stakeholder goals and operational constraints, contributed to platform evaluation, and developed and presented the 30-day implementation roadmap and content-management playbook.</p><small>Five-day, four-person client engagement through USC Iovine and Young Academy · September 2026</small></aside>
   <BuildHopeCaseContent/>
  </>:slug==='ai-pc-build-advisor'?<AiPcCaseContent/>:slug==='denture-preview'?<DenturePreviewContent/>:<GenericCaseContent project={project} next={next}/>}
 </ProjectCaseStudyPage>;
}
