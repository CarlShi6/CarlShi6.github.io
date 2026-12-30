"use client";

import { cards, projectItems } from './projects/case-previews';
import { applicationSteps, teamPresentation, teamRepository } from './projects/applyspace-screens';
import { teamDemos } from './projects/team-demo-link';
import { TrendLabSample } from './projects/trendlab-sample';
import { chapterFragmentNavigation } from './chapter-fragment-navigation';
import { PortfolioContact } from './portfolio-contact';
import { skillSpacecraft } from './space-system.data';
import { caseStudyHref } from './projects/case-study-routes';
import Image from "next/image";
import { StaticHomeLink } from './static-home-link';
import { Fragment, useEffect, useRef, useState } from "react";
import { AccordionGallery } from "./accordion-gallery";
import { EditorialMotion } from "./editorial-motion";
import { CsLogo } from "./cs-logo";
import { ThemeSwitch } from "./theme-switch";
import { LineSidebar } from "@/src/components/react-bits/LineSidebar";
import type { SpatialBranch } from "./spatial-scenes";
import styles from "./unified-detail.module.css";

const branchOrder: SpatialBranch[] = ["projects", "skills", "about"];
const sectionLinks = branchOrder.map((item) => ({ href: `#${item}`, label: item.charAt(0).toUpperCase() + item.slice(1) }));
// The two course projects get interactive previews below the accordion.
const galleryItems = projectItems.filter(item => !(item.slug in teamDemos));
const applicationPreview = applicationSteps.filter(step => step.file !== "packet-saved");

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function ApplySpaceStory() {
  return (
    <article className={styles.teamProject} id="applyspace" aria-labelledby="applyspace-title">
      <header>

        <h3 id="applyspace-title"><a href={caseStudyHref('applyspace')}>ApplySpace</a></h3>
        <p>{cards.applyspace.description}</p>
        <a className={styles.teamCaseLink} href={caseStudyHref('applyspace')}>View case study <span aria-hidden="true">→</span></a>
      </header>
      <fieldset className={styles.applicationFlow}>
        <legend>Follow one application through the team prototype</legend>
        <div>
          {applicationPreview.map(({ name, file, caption, alt }, index) => (
            <Fragment key={file}>
              <input type="radio" id={`application-${file}`} name="applyspace-step" defaultChecked={index === 0} aria-controls={`screen-${file}`} />
              <label htmlFor={`application-${file}`}>{name}</label>
              <figure id={`screen-${file}`}>
                <a href={`/media/applyspace/${file}.jpg`} target="_blank" rel="noreferrer" aria-label={`Open full-size ${name.toLowerCase()} screenshot in a new tab`}>
                  <Image src={`/media/applyspace/${file}.jpg`} width={694} height={434} unoptimized loading="lazy" alt={alt} />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            </Fragment>
          ))}
        </div>
      </fieldset>
      <div className={styles.teamProjectCopy}>
        <div className={styles.teamProjectLinks}>
          <a href={teamDemos.applyspace.url} target="_blank" rel="noopener noreferrer">Try ApplySpace <span aria-hidden="true">↗</span></a>
          <a href={teamPresentation}>Presentation <span aria-hidden="true">↗</span></a>
          <a href={teamRepository}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}

function TrendLabStory() {
  const project = cards['trendlab-ai'];
  return (
    <article className={styles.teamProject} id="trendlab-ai" aria-labelledby="trendlab-title">
      <header>

        <h3 id="trendlab-title"><a href={caseStudyHref('trendlab-ai')}>{project.title}</a></h3>
        <p>{project.description}</p>
        <a className={styles.teamCaseLink} href={caseStudyHref('trendlab-ai')}>View case study <span aria-hidden="true">→</span></a>
      </header>
      <div className={styles.teamSample}><TrendLabSample compact /></div>
      <div className={styles.teamProjectCopy}>
        <div className={styles.teamProjectLinks}>
          <a href={teamDemos['trendlab-ai'].url} target="_blank" rel="noopener noreferrer">Try TrendLab <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}

export function BranchDetailPage({ branch }: { branch: SpatialBranch }) {
  const motionVideos = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeBranch, setActiveBranch] = useState<SpatialBranch>(branchOrder.includes(branch) ? branch : "projects");

  useEffect(() => {
    // preload="none" delays the MP4 but browsers still fetch a normal poster
    // immediately. Load stills just ahead of scrolling, even in reduced motion.
    const posters = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLVideoElement)) continue;
        if (target.dataset.poster) target.poster = target.dataset.poster;
        posters.unobserve(target);
      }
    }, { rootMargin: "320px 0px" });
    motionVideos.current?.querySelectorAll("video").forEach(video => posters.observe(video));
    return () => posters.disconnect();
  }, []);

  useEffect(() => {
    const videos = Array.from(motionVideos.current?.querySelectorAll("video") ?? []);
    if (reducedMotion) {
      videos.forEach((video) => video.pause());
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      });
    }, { threshold: 0.1 });
    videos.forEach((video) => observer.observe(video));
    return () => {
      observer.disconnect();
      videos.forEach((video) => video.pause());
    };
  }, [reducedMotion]);

  useEffect(() => {
    const requested = document.getElementById(window.location.hash.slice(1));
    const chapter = requested?.closest<HTMLElement>("[data-chapter]")?.id as SpatialBranch | undefined;
    const target = chapter ?? (branchOrder.includes(branch) ? branch : "projects");
    window.requestAnimationFrame(() => {
      setActiveBranch(target);
      if (target !== "projects" || window.location.hash) {
        const scrollingElement = document.documentElement;
        const previousBehavior = scrollingElement.style.scrollBehavior;
        scrollingElement.style.scrollBehavior = "auto";
        const anchor = chapter ? requested : document.getElementById(target);
        anchor?.scrollIntoView({ block: "start" });
        window.requestAnimationFrame(() => { scrollingElement.style.scrollBehavior = previousBehavior; });
      }
    });
  }, [branch]);

  useEffect(() => {
    const sections = branchOrder
      .map((item) => document.getElementById(item))
      .filter((item): item is HTMLElement => Boolean(item));
    let updateFrame = 0;
    const updateActiveBranch = () => {
      window.cancelAnimationFrame(updateFrame);
      updateFrame = window.requestAnimationFrame(() => {
        const anchor = Math.max(116, window.innerHeight * 0.2);
        const visible = [...sections].reverse().find((section) => section.getBoundingClientRect().top <= anchor) ?? sections[0];
        if (visible) setActiveBranch(visible.id as SpatialBranch);
      });
    };
    updateActiveBranch();
    window.addEventListener("scroll", updateActiveBranch, { passive: true });
    window.addEventListener("resize", updateActiveBranch);
    return () => {
      window.cancelAnimationFrame(updateFrame);
      window.removeEventListener("scroll", updateActiveBranch);
      window.removeEventListener("resize", updateActiveBranch);
    };
  }, []);

  const jumpToSection = (index: number) => {
    const target = branchOrder[index];
    if (!target) return;
    setActiveBranch(target);
    window.history.replaceState(null, "", `#${target}`);
    document.getElementById(target)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <main className={styles.detailPage} data-branch={activeBranch}>
      <script dangerouslySetInnerHTML={{ __html: chapterFragmentNavigation }} />
      <nav className={styles.detailNav} aria-label="Portfolio navigation">
        <StaticHomeLink className={styles.homePageLink} aria-label="Carl Shi — Home">
          <span className={styles.navBrandMark} aria-hidden="true"><CsLogo /></span>
          <span className={styles.homeLabel}>Home</span>
        </StaticHomeLink>
        <div className={styles.navBalance}><ThemeSwitch transition="circle" /></div>
      </nav>

      <aside className={styles.sectionRail}>
        <p className={styles.railEyebrow}>On this page</p>
        <LineSidebar ariaLabel="Portfolio section navigation" items={sectionLinks} activeIndex={branchOrder.indexOf(activeBranch)} accentColor="var(--text)" textColor="var(--rail-muted)" markerColor="var(--line-bright)" markerLength={22} markerGap={10} maxShift={4} itemGap={18} fontSize={0.875} proximityRadius={65} smoothing={130} onItemClick={jumpToSection} />
      </aside>
      <nav className={styles.mobileSectionNav} aria-label="Portfolio section navigation">
        {sectionLinks.map((item, index) => (
          <a key={item.href} href={item.href} aria-current={branchOrder[index] === activeBranch ? "location" : undefined}>
            {item.label}
          </a>
        ))}
      </nav>

      <section className={`${styles.chapter} ${styles.projectsChapter}`} id="projects" data-chapter="projects">
        <header className={styles.chapterHeader}>
          <div>
            <h1><EditorialMotion text="Projects" /></h1>
            <nav className={styles.caseShortcuts} aria-label="Case study shortcuts">
              <a href="/homepage-poc/projects/case-studies/">All 8 cases</a>
              <a href={caseStudyHref('applyspace')}>ApplySpace</a>
              <a href={caseStudyHref('trendlab-ai')}>TrendLab AI</a>
            </nav>
          </div>
        </header>
        <AccordionGallery typographyMotion items={galleryItems} />

        <ApplySpaceStory />
        <TrendLabStory />

        <details className={styles.mapDisclosure}>
          <summary>Project map</summary>
          <section className={styles.projectMap} aria-labelledby="project-map-title">
            <header>
              <h3 id="project-map-title">Digital and physical projects</h3>
            </header>
            <div className={styles.quadrantMap}>
              <span className={styles.axisTop}>Decision support</span>
              <span className={styles.axisBottom}>Experiential interaction</span>
              <span className={styles.axisLeft}>Digital interface</span>
              <span className={styles.axisRight}>Physical environment</span>
              {projectItems.map((item) => (
                <a href={item.href} className={styles.mapNode} data-project={item.position} key={`map-${item.title}`}>
                  <div className={styles.mapThumb}>
                    <Image src={item.thumbnail ?? item.image} alt="" fill sizes="120px" unoptimized />
                  </div>
                  <strong>{item.title}</strong>
                </a>
              ))}
            </div>
          </section>
        </details>

        <section className={styles.designExtension} aria-labelledby="design-experiments-title">
          <header className={styles.designExtensionIntro}>
            <h2 id="design-experiments-title">Other Work</h2>
          </header>
          <div className={styles.designExtensionGrid} ref={motionVideos}>
            <figure>
              <video controls muted loop playsInline preload="none" data-poster="/media/design-experiments/unity-game-poster.jpg" aria-label="Unity game scene">
                <source src="/media/design-experiments/unity-game.mp4" type="video/mp4" />
              </video>
              <figcaption>
                <h3>Top-down combat · Unity</h3>
              </figcaption>
            </figure>
            <figure>
              <video controls muted loop playsInline preload="none" data-poster="/media/design-experiments/blender-animation-poster.jpg" aria-label="Blender animation">
                <source src="/media/design-experiments/blender-animation.mp4" type="video/mp4" />
              </video>
              <figcaption>
                <h3>Sci-fi animation · Blender</h3>
              </figcaption>
            </figure>
          </div>
        </section>
      </section>

      <section className={`${styles.chapter} ${styles.editorialChapter}`} id="skills" data-chapter="skills">
        <header className={styles.chapterHeader}>
          <div>
            <h2>Skills</h2>
          </div>
        </header>
        <div className={styles.skillsOverview} data-skills-overview>
          {skillSpacecraft.map(skill => (
            <article className={styles.skillEntry} key={skill.id} id={skill.id}>
              <h3>{skill.title}</h3>
              <div className={styles.skillBody}>
                <p>{skill.summary}</p>
                <a className={styles.evidenceLink} href={skill.href}>{skill.action} <span aria-hidden="true">→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.editorialChapter}`} id="about" data-chapter="about">
        <header className={styles.chapterHeader}>
          <div>
            <h2>About</h2>
            <p>I’m Jiahao (Carl) Shi, a USC master’s student based in Los Angeles and the Bay Area. I’m looking for AI product and technical PM roles.</p>
            <PortfolioContact className={styles.contactActions} />
          </div>
        </header>
        <div className={styles.aboutField}>
          <section className={styles.experience} aria-labelledby="experience-title">
            <h3 id="experience-title">Experience</h3>
            <article className={styles.skillEntry}>
              <h4>Build Hope <small>Sep 2026</small></h4>
              <div className={styles.skillBody}>
                <strong>Product Strategy &amp; Operations Consultant</strong>
                <p>I tested three scheduling tools for a USC consulting team. Build Hope adopted the 30-day plan I co-wrote.</p>
                <a className={styles.evidenceLink} href={caseStudyHref("build-hope-content-operations")}>Build Hope case study <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article className={styles.skillEntry}>
              <h4>Xfanatical <small>Jun – Sep 2025</small></h4>
              <div className={styles.skillBody}>
                <strong>Assistant Software Engineer Intern</strong>
                <p>I worked on employee profiles, leave management and analytics across 8 reviewed pull requests using Vue 3, Python and MongoDB.</p>
                <p>I traced a profile bug to missing API fields, verified the fix in Postman and documented the API.</p>
              </div>
            </article>
          </section>
          <div className={styles.aboutEducation}>
            <h3>Education</h3>
            <div>
              <p><strong>University of Southern California</strong><span>USC Iovine and Young Academy</span><span>M.S. in Integrated Design, Business and Technology · Expected May 2028</span></p>
              <p><strong>New York University</strong><span>B.S. in Computer Science, minor in Integrated Media Design · May 2026</span></p>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.detailFooter}>
        <StaticHomeLink className={styles.homePageLink}>
          <span className={styles.navBrandMark} aria-hidden="true"><CsLogo /></span>
          Home
        </StaticHomeLink>
        <a href="#projects">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </main>
  );
}
