import React from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Home, Sparkles, Rocket } from "lucide-react";
import SectionDivider from "./section-divider.jsx";

const destinations = [
  { label: "Club Notes", sub: "Learn something new", path: "/notes", icon: BookOpen, number: "01" },
  { label: "Roadmaps", sub: "Find your next path", path: "/roadmaps", icon: Compass, number: "02" },
  { label: "The Shipyard", sub: "See what we’re building", path: "/shipyard", icon: Rocket, number: "03" },
];

export function NotFoundPage({ attemptedPath = "/404", onNavigate }) {
  const go = path => e => { e.preventDefault(); onNavigate(path); };
  return (
    <main className="lost-page" id="not-found-top">
      <section className="lost-hero sprue-backdrop" aria-labelledby="lost-title">
        <div className="container lost-wrap">
          <div className="lost-topline"><span><span className="lost-status-dot" /> FLIGHT LOG · GARUDA CLUB</span><span>ERROR / 404</span></div>
          <div className="lost-grid">
            <div className="lost-copy">
              <div className="lost-kicker"><Sparkles size={15} /> WELL, THIS IS AWKWARD</div>
              <h1 id="lost-title">Looks like we <em>took a wrong turn.</em></h1>
              <p>Even the best explorers get a little lost. This page has flown off the map, but your next adventure is just a click away.</p>
              <div className="lost-route"><span>FLIGHT PATH NOT FOUND</span><code>{attemptedPath || "/unknown"}</code></div>
              <div className="lost-actions">
                <a href="/" className="button button-red lost-home" onClick={go("/")}><Home size={18} /> Take me home <ArrowRight size={18} /></a>
                <a href="/notes" className="lost-notes-link" onClick={go("/notes")}>Explore club notes <ArrowUpRight size={17} /></a>
              </div>
            </div>
            <div className="lost-visual">
              <div className="lost-big-number" aria-hidden="true">4<span>0</span>4</div>
              <img className="lost-eagle" src="/images/illustrations/lost-eagle-flight-v76.webp" alt="A puzzled Garuda eagle and a ghost buddy navigate with a map on a paper airplane" />
              <div className="lost-field-note"><span>✦ FIELD NOTE #404</span><strong>We’re not lost.<br />We’re exploring.</strong></div>
              <div className="lost-hand-note">wrong turn, right vibe! ↗</div>
            </div>
          </div>
          <div className="lost-destinations">
            <div className="lost-dest-head"><div><span>THE FLOCK KNOWS THE WAY</span><h2>Pick a new destination<span>.</span></h2></div><p>There’s plenty more to discover around here.</p></div>
            <div className="lost-dest-grid">{destinations.map(({label,sub,path,icon: Icon,number}) => <a className="lost-dest-card" href={path} key={path} onClick={go(path)}><span className="lost-dest-icon"><Icon size={21} /></span><span className="lost-dest-copy"><strong>{label}</strong><small>{sub}</small></span><span className="lost-dest-end"><small>{number} /</small><ArrowUpRight size={19} /></span></a>)}</div>
          </div>
        </div>
      </section>
      <SectionDivider variant="footer" compact />
    </main>
  );
}
