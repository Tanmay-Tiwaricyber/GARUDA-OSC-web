import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, BookOpen, CheckCircle2, ChevronDown, Download, Sparkles } from "lucide-react";
import handbook from "./data-science-content.json";
import "./data-science-roadmap.css";

const phases = [
  { title: "Foundations & Python basics", tag: "START HERE", description: "Get comfortable with data, Python, decisions and reusable code." },
  { title: "Your Python data toolkit", tag: "WORK WITH DATA", description: "Move from Python collections into NumPy, Pandas and clean datasets." },
  { title: "Statistics & visualization", tag: "FIND THE STORY", description: "Understand distributions, build charts and explore what the data says." },
  { title: "Machine learning foundations", tag: "MEET THE MODELS", description: "Explore regression, classification, evaluation and overfitting." },
  { title: "Projects & portfolio", tag: "BUILD IN PUBLIC", description: "Choose a dataset, build a project and share the results responsibly." },
];
const resources = [
  ["Python tutorial", "https://docs.python.org/3/tutorial/"], ["NumPy", "https://numpy.org/doc/"],
  ["Pandas", "https://pandas.pydata.org/docs/"], ["Matplotlib", "https://matplotlib.org/stable/"],
  ["Seaborn", "https://seaborn.pydata.org/"], ["Scikit-learn", "https://scikit-learn.org/stable/"],
  ["Google Colab", "https://colab.research.google.com/"], ["Kaggle", "https://kaggle.com/"], ["GitHub", "https://github.com/"],
];
const storageKey = "garuda-data-science-30-progress-v1";
function readProgress() {
  try { const data = JSON.parse(localStorage.getItem(storageKey) || "[]"); return Array.isArray(data) ? data.filter(n => Number.isInteger(n) && n >= 1 && n <= 30) : []; } catch { return []; }
}
function LessonBody({ text }) {
  const tokens = text.split(/^(PRACTICAL CODE|EXPECTED OUTPUT \/ RESULT|YOUR DAILY ASSIGNMENT|QUICK KNOWLEDGE CHECK)\s*$/m);
  return <div className="ds-lesson-body">{tokens.map((part, i) => {
    if (/^(PRACTICAL CODE|EXPECTED OUTPUT \/ RESULT|YOUR DAILY ASSIGNMENT|QUICK KNOWLEDGE CHECK)$/.test(part)) return <h4 key={i}>{part}</h4>;
    const content = part.replace(/^\s*-{3,}\s*\n/, "").trim();
    if (!content) return null;
    const previous = tokens[i - 1];
    return previous === "PRACTICAL CODE" || previous === "EXPECTED OUTPUT / RESULT"
      ? <pre key={i} className="ds-code"><code>{content}</code></pre>
      : <div key={i} className="ds-lesson-text">{content}</div>;
  })}</div>;
}
function ArtDivider({ flip = false }) {
  return <div className={`ds-art-divider ${flip ? "is-flipped" : ""}`} aria-hidden="true"><span /> <img src={flip ? "/images/illustrations/data-divider-left-v107.webp" : "/images/illustrations/data-divider-right-v106.webp"} alt="" loading="lazy" /></div>;
}
export function DataScienceRoadmapPage({ onNavigate, embedded = false }) {
  const PageElement = embedded ? "div" : "main";
  const [completed, setCompleted] = useState(readProgress);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(completed)); } catch {} }, [completed]);
  function toggle(day) { setCompleted(current => current.includes(day) ? current.filter(n => n !== day) : [...current, day]); }
  return <PageElement className="ds-roadmap" id="data-roadmap-top">
    <section className="ds-hero sprue-backdrop"><div className="container">
      {!embedded && <a className="cert-back-pill ds-back" href="/roadmaps" onClick={e => { e.preventDefault(); onNavigate("/roadmaps"); }}><ArrowLeft size={15} /> Back to Roadmaps</a>}
      <div className="ds-hero-grid"><div className="ds-hero-copy">
        <div className="section-kicker"><span>✦</span> / YOUR 30-DAY LEARNING PATH</div>
        <h1>From curious to <span>data-driven.</span></h1>
        <p>Thirty days, five phases, one project. Learn the foundations of data science, explore with Python, and turn your findings into something worth sharing.</p>
        <div className="ds-hero-chips"><span>BEGINNER FRIENDLY</span><span>30 CHAPTERS</span><span>PYTHON FIRST</span></div>
        <div className="ds-hero-actions"><a href="#ds-path" className="button button-red">Explore the 30 days <span aria-hidden="true">↘</span></a><a className="ds-download" href="/resources/30-days-of-data-science.txt" download><Download size={16} /> Download handbook</a></div>
      </div><figure className="ds-hero-art"><img src="/images/illustrations/data-science-hero-v104.webp" alt="Cartoon eagle exploring data visualizations and notebooks" /><figcaption>let the data adventure begin! ↗</figcaption></figure></div>
    </div></section>
    <ArtDivider />
    <section className="ds-start section"><div className="container"><div className="ds-start-grid">
      <div><div className="section-kicker"><span>01</span> / BEFORE YOU BEGIN</div><h2>One day at a time. <em>Big ideas ahead.</em></h2><p>Study one chapter a day, run the examples in Google Colab or your own Python environment, complete the assignment and try the knowledge check. Save your notebooks as you go.</p></div>
      <div className="ds-progress-card"><div className="ds-progress-top"><span><Sparkles size={15} /> YOUR JOURNEY</span><b>{completed.length} / 30</b></div><h3>{completed.length === 30 ? "You made it!" : "Little steps count."}</h3><p>Mark a day complete when you finish. Progress is stored in this browser.</p><div className="ds-progress-track" role="progressbar" aria-label="Days completed" aria-valuemin="0" aria-valuemax="30" aria-valuenow={completed.length}><span style={{width: `${completed.length / 30 * 100}%`}} /></div><small>{Math.round(completed.length / 30 * 100)}% COMPLETE · NO SIGN-IN NEEDED</small></div>
    </div><div className="ds-setup-note"><BookOpen size={18} /><p><strong>A quick setup note:</strong> Google Colab lets you start without installing Python. Local setups may need NumPy, Pandas, Matplotlib, Seaborn and Scikit-learn. Check dataset licenses before reuse.</p><a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer">Open Colab <ArrowUpRight size={15} /></a></div></div></section>
    <ArtDivider flip />
    <section className="ds-path section" id="ds-path"><div className="container"><div className="ds-path-head"><div><div className="section-kicker"><span>02</span> / THE LEARNING TRAIL</div><h2>Thirty days. <em>Your pace.</em></h2></div><p>Open any day for its concept notes, examples, assignment and knowledge check. No need to finish in one sitting.</p></div>
      {phases.map((phase, index) => <section className="ds-phase" key={phase.title} aria-labelledby={`phase-${index}`}><div className="ds-phase-head"><div className="ds-phase-number">0{index + 1}</div><div><span>PHASE 0{index + 1} · DAYS {String(index * 6 + 1).padStart(2,"0")}–{String(index * 6 + 6).padStart(2,"0")}</span><h3 id={`phase-${index}`}>{phase.title}</h3><p>{phase.description}</p></div><b>{phase.tag}</b></div>
        <div className="ds-days">{handbook.chapters.slice(index * 6, index * 6 + 6).map(day => <article className="ds-day-card" key={day.day} id={`day-${day.day}`}><details><summary><span className="ds-day-num">{String(day.day).padStart(2, "0")}</span><span className="ds-day-title"><small>DAY {String(day.day).padStart(2,"0")}</small><strong>{day.title}</strong><em>{day.goal}</em></span><span className="ds-day-status">{completed.includes(day.day) && <CheckCircle2 size={16} aria-label="Completed" />}<ChevronDown size={19} /></span></summary><div className="ds-day-details"><LessonBody text={day.body} /><label className="ds-complete"><input type="checkbox" checked={completed.includes(day.day)} onChange={() => toggle(day.day)} /> <span>Mark day {day.day} complete</span></label></div></details></article>)}</div>
      </section>)}
    </div></section>
    <ArtDivider />
    <section className="ds-capstone section"><div className="container"><div className="ds-capstone-card"><div className="section-kicker"><span>03</span> / PUT IT ALL TOGETHER</div><h2>Your first <em>data story.</em></h2><p>Bring your 30-day journey together with a student performance analysis. Explore responsibly, document your limitations and share what you learn.</p><details><summary>Open the final capstone guide <ChevronDown size={18} /></summary><div className="ds-capstone-text">{handbook.capstone.replace(/^FINAL CAPSTONE: Student Performance Data Analysis\s*/, "")}</div></details></div>
    <div className="ds-resources"><div><div className="section-kicker"><span>04</span> / KEEP EXPLORING</div><h2>Good tools. <em>Great questions.</em></h2><p>Official documentation and free places to keep practicing.</p></div><div className="ds-resource-grid">{resources.map(([name,url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name} <ArrowUpRight size={15} /></a>)}</div></div></div></section>
  </PageElement>;
}
