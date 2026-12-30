/* eslint-disable @next/next/no-img-element -- The exported WebP slides are also the source for the enlarged interface details. */
"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./build-hope-story.module.css";

// Center each 480 × 340 detail on the corresponding interface in the original 1920 × 1080 slide.
const stages = [
  { title: "Content assets", center: 311, action: "Collect the event photos", detail: "Keep photos, video clips, quotes and program updates together so staff can find the material for a story." },
  { title: "Organization", center: 311, action: "Group stories by event", detail: "Tag each item by event or program and keep a list of upcoming stories." },
  { title: "Review", center: 780, action: "Choose what to share", detail: "Select the next stories and approve the photos and copy before scheduling." },
  { title: "Scheduling", center: 780, action: "Set dates in one calendar", detail: "Give each approved post a date in Metricool so the team can see what each channel will publish." },
  { title: "Publishing", center: 1174, action: "Publish across channels", detail: "Schedule the approved posts together and check that each one goes live." },
  { title: "Analytics", center: 1540, action: "Compare the response", detail: "Check which stories drew views and engagement. Track how the follower count changed." },
  { title: "Improvement", center: 1540, action: "Pick the next format", detail: "Compare topics and formats before choosing which photos or short clips to try next." },
];

export function HopeOperationsExplorer({ slide }: { slide: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const rail = useRef<HTMLDivElement>(null);
  const stage = stages[active];
  useEffect(() => {
    const list = rail.current;
    const tab = list?.querySelector<HTMLButtonElement>("[aria-selected='true']");
    if (list && tab) list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
  }, [active]);

  function selectWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const count = stages.length;
    const next = event.key === "Home" ? 0 : event.key === "End" ? count - 1 : (index + (event.key === "ArrowRight" ? 1 : -1) + count) % count;
    setActive(next);
    rail.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
  }

  return <>
    <div ref={rail} className={styles.tabs} role="tablist" aria-label="Explore the proposed content operations workflow">
      {stages.map((item, index) => <button key={item.title} type="button" id={`${id}-${index}`} role="tab"
        aria-selected={active === index} aria-controls={id} tabIndex={active === index ? 0 : -1}
        onClick={() => setActive(index)} onKeyDown={event => selectWithKeyboard(event, index)}>
        {item.title}
      </button>)}
    </div>
    <div className={styles.workflow} id={id} role="tabpanel" aria-labelledby={`${id}-${active}`} tabIndex={0}>
      <div className={styles.crop} data-portrait={stage.title === "Publishing"}>
        <img src={slide} loading="lazy" width="1920" height="1080" alt="Metricool interface example from the client presentation"
          style={{ left: `${(240 - stage.center) / 480 * 100}%` }} />
      </div>
      <div>
        <div aria-live="polite" aria-atomic="true">
          <h3>{stage.action}</h3>
          <p>{stage.detail}</p>
        </div>
        <div className={styles.steps}>
          <button type="button" onClick={() => setActive(active - 1)} disabled={!active} aria-label="Previous workflow stage">← Previous</button>
          <span>{active + 1} / {stages.length}</span>
          <button type="button" onClick={() => setActive(active + 1)} disabled={active === stages.length - 1} aria-label="Next workflow stage">Next →</button>
        </div>
      </div>
    </div>
  </>;
}

const phases = [
  { start: 1, end: 2, title: "Set up", goal: "A baseline for each channel", tasks: ["Connect the social accounts", "Review recent posts", "Record starting metrics"] },
  { start: 3, end: 5, title: "Organize", goal: "A shared media library", tasks: ["Gather photos and videos", "Create content categories", "Tag existing files"] },
  { start: 6, end: 7, title: "Plan", goal: "A calendar ready for review", tasks: ["Choose upcoming stories", "Set publishing dates", "Review and approve posts"] },
  { start: 8, end: 21, title: "Execute", goal: "The first round of posts", tasks: ["Schedule through Metricool", "Publish across channels", "Track reach and engagement"] },
  { start: 22, end: 30, title: "Optimize", goal: "Priorities for next month", tasks: ["Find the strongest posts", "Compare topics and formats", "Adjust next month’s calendar"] },
];

export function HopeRoadmapExplorer() {
  const [day, setDay] = useState(1);
  const id = useId();
  const phase = phases.find(item => day <= item.end)!;

  function selectWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const count = phases.length;
    const next = event.key === "Home" ? 0 : event.key === "End" ? count - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + count) % count;
    setDay(phases[next].start);
    event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
  }

  return <div className={styles.plan}>
    <div className={styles.timeline} role="group" aria-label="Select an implementation phase">
      <label>Day {day} / 30
        <input type="range" min="1" max="30" step="1" value={day} aria-valuetext={`Day ${day}, ${phase.title}`}
          onChange={event => setDay(Number(event.target.value))} />
      </label>
      {phases.map((item, i) => <button type="button" key={item.title} aria-pressed={item === phase} aria-controls={id}
        onClick={() => setDay(item.start)} onKeyDown={event => selectWithKeyboard(event, i)}>
        {item.title}
        <span className={styles.track} aria-hidden="true">
          <span style={{ gridColumn: `${item.start} / ${item.end + 1}` }} />
          <i style={{ left: `${(day - 0.5) / 30 * 100}%` }} />
        </span>
      </button>)}
    </div>
    <div id={id} aria-live="polite" aria-atomic="true">
      <h3>{phase.goal}</h3>
      <p>Days {phase.start}–{phase.end}</p>
      <ol className={styles.tasks} aria-label="In this phase · Proposed tasks">
        {phase.tasks.map(task => <li key={task}>{task}</li>)}
      </ol>
    </div>
  </div>;
}

type Slide = { src: string; title: string; alt: string };

export function HopeSlideViewer({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const slide = slides[active];
  return <div className={styles.viewer}>
    <div className={styles.thumbs} role="group" aria-label="Client presentation slides">
      {slides.map((item, i) => <button key={item.src} type="button" aria-label={item.title}
        aria-pressed={i === active} aria-controls={id} onClick={() => setActive(i)}>
        <img src={item.src} alt="" loading="lazy" width="1920" height="1080" />
        <span>{item.title}</span>
      </button>)}
    </div>
    <figure id={id} aria-live="polite">
      <a href={slide.src} target="_blank" rel="noopener">
        <img src={slide.src} alt={slide.alt} loading="lazy" width="1920" height="1080" />
        <span className={styles.source}>{slide.title} · Full size <span aria-hidden="true">↗</span></span>
      </a>
    </figure>
  </div>;
}
