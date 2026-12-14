import "./styles.css";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, BookOpen, Compass, Award, FolderGit2, Menu, Minus, Pause, Play, Plus, Users, X, GitBranch, Zap, Globe2, Terminal, Sparkles } from "lucide-react";
import SectionDivider from "./section-divider.jsx";
import { NotesHubPage, TrackNotesPage } from "./notes-pages.jsx";
import { ShipyardPage } from "./shipyard-page.jsx";
import { MembersPage } from "./members-page.jsx";
import { CertificationsPage } from "./certifications-page.jsx";
import { NotFoundPage } from "./not-found-page.jsx";

const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/JrNrBDp5DN992d0IkJh0jP";
const navigation = [["About", "about"], ["Explore", "hub"], ["Co-Founders", "people"], ["Contact", "contact"]];

function normalizeRoute(pathname) {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  if (clean === "/" || clean === "/index.html") return "/";
  if (clean === "/notes/python") return "/notes/python";
  if (clean === "/notes/c") return "/notes/c";
  if (clean === "/notes") return "/notes";
  if (clean === "/shipyard" || clean === "/projects") return "/shipyard";
  if (clean === "/members" || clean === "/flock") return "/members";
  if (clean === "/certifications" || clean === "/certification" || clean === "/skills") return "/certifications";
  return "/404";
}

function Brand({ footer = false, onNavigate }) {
  return (
    <a
      className={`brand brand-eagle-flag ${footer ? "footer-brand" : ""}`}
      href="/"
      aria-label="Garuda Club home"
      onClick={e => {
        if (!onNavigate) return;
        e.preventDefault();
        onNavigate("/");
      }}
    >
      <img
        className="brand-flag-logo-img"
        src="/images/garuda-flag-logo.webp?v=40"
        width="680"
        height="303"
        alt="Garuda Club"
        draggable="false"
      />
    </a>
  );
}

function Header({ currentPath, onNavigate, onSectionClick, onJoinFlock }) {
  const [open, setOpen] = useState(false);
  const onNotes = currentPath.startsWith("/notes");
  const onShipyard = currentPath === "/shipyard";
  const onMembers = currentPath === "/members";
  const onCerts = currentPath === "/certifications";

  useEffect(() => {
    const escape = e => { if (e.key === "Escape") setOpen(false); };
    const resize = () => { if (window.innerWidth > 1060) setOpen(false); };
    window.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand onNavigate={onNavigate} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.slice(0, 2).map(([label, id]) => (
            <a
              href={`/#${id}`}
              key={id}
              onClick={e => {
                e.preventDefault();
                onSectionClick(id);
              }}
            >
              {label}
            </a>
          ))}
          <a
            href="/notes"
            className={`nav-notes-link ${onNotes ? "active" : ""}`}
            aria-current={onNotes ? "page" : undefined}
            onClick={e => {
              e.preventDefault();
              onNavigate("/notes");
            }}
          >
            Notes
          </a>
          <a
            href="/certifications"
            className={`nav-notes-link ${onCerts ? "active" : ""}`}
            aria-current={onCerts ? "page" : undefined}
            onClick={e => {
              e.preventDefault();
              onNavigate("/certifications");
            }}
          >
            Certifications
          </a>
          <a
            href="/shipyard"
            className={`nav-notes-link ${onShipyard ? "active" : ""}`}
            aria-current={onShipyard ? "page" : undefined}
            onClick={e => {
              e.preventDefault();
              onNavigate("/shipyard");
            }}
          >
            Shipyard
            <span className="nav-notes-dot" aria-hidden="true">LIVE</span>
          </a>
          <a
            href="/members"
            className={`nav-notes-link ${onMembers ? "active" : ""}`}
            aria-current={onMembers ? "page" : undefined}
            onClick={e => {
              e.preventDefault();
              onNavigate("/members");
            }}
          >
            Members
          </a>
          {navigation.slice(2).map(([label, id]) => (
            <a
              href={`/#${id}`}
              key={id}
              onClick={e => {
                e.preventDefault();
                onSectionClick(id);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="button button-light header-join"
          href="/members#join"
          onClick={e => {
            e.preventDefault();
            setOpen(false);
            onJoinFlock();
          }}
        >
          Join the flock <ArrowUpRight size={17} />
        </a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <>
          <div className="mobile-nav-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
          <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
            {navigation.slice(0, 2).map(([label, id]) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={e => {
                  e.preventDefault();
                  setOpen(false);
                  onSectionClick(id);
                }}
              >
                {label}
                <ArrowUpRight size={19} />
              </a>
            ))}
            <a
              href="/notes"
              className={onNotes ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/notes");
              }}
            >
              <span>Notes <small className="mobile-notes-tag">PY &amp; C</small></span>
              <ArrowUpRight size={19} />
            </a>
            <a
              href="/certifications"
              className={onCerts ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/certifications");
              }}
            >
              <span>Certifications <small className="mobile-notes-tag">PYTHON</small></span>
              <ArrowUpRight size={19} />
            </a>
            <a
              href="/shipyard"
              className={onShipyard ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/shipyard");
              }}
            >
              <span>Shipyard <small className="mobile-notes-tag">UPVOTE</small></span>
              <ArrowUpRight size={19} />
            </a>
            <a
              href="/members"
              className={onMembers ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/members");
              }}
            >
              <span>Members <small className="mobile-notes-tag">FLOCK</small></span>
              <ArrowUpRight size={19} />
            </a>
            {navigation.slice(2).map(([label, id]) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={e => {
                  e.preventDefault();
                  setOpen(false);
                  onSectionClick(id);
                }}
              >
                {label}
                <ArrowUpRight size={19} />
              </a>
            ))}
            <a
              className="mobile-whatsapp-link"
              href="/members#join"
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onJoinFlock();
              }}
            >
              Join the flock <ArrowUpRight size={19} />
            </a>
          </nav>
        </>
      )}
    </header>
  );
}

const stickers = [
  { id: "python", name: "Python", file: "python", className: "sticker-python", angle: -13 },
  { id: "javascript", name: "JavaScript", file: "javascript", className: "sticker-js", angle: 10 },
  { id: "react", name: "React", file: "react", className: "sticker-react", angle: 13 },
  { id: "git", name: "Git", file: "git", className: "sticker-git", angle: -11 },
  { id: "html", name: "HTML", file: "html5", className: "sticker-html", angle: 8 },
  { id: "cpp", name: "C++", file: "cplusplus", className: "sticker-cpp", angle: -9 },
];

function DraggableSticker({ sticker, position, setPosition, resetKey }) {
  const ref = useRef(null); const drag = useRef(null); const [dragging, setDragging] = useState(false);
  useEffect(() => { setDragging(false); drag.current = null; }, [resetKey]);
  function start(e) { if (e.button !== undefined && e.button !== 0) return; e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, dx: position.x, dy: position.y }; setDragging(true); }
  function move(e) { if (!drag.current || !ref.current) return; const hero = ref.current.closest(".hero"); const rect = ref.current.getBoundingClientRect(); const bounds = hero.getBoundingClientRect(); let x = drag.current.dx + e.clientX - drag.current.x; let y = drag.current.dy + e.clientY - drag.current.y; const baseX = rect.left - position.x; const baseY = rect.top - position.y; x = Math.max(bounds.left + 8 - baseX, Math.min(bounds.right - rect.width - 8 - baseX, x)); y = Math.max(bounds.top + 8 - baseY, Math.min(bounds.bottom - rect.height - 8 - baseY, y)); setPosition({ x, y }); }
  function end(e) { if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId); drag.current = null; setDragging(false); }
  function keyboard(e) { if (e.key === "Home") { e.preventDefault(); setPosition({ x: 0, y: 0 }); return; } const keys = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }; if (keys[e.key]) { e.preventDefault(); const [x, y] = keys[e.key]; setPosition(p => ({ x: p.x + x, y: p.y + y })); } }
  return <button ref={ref} className={`language-sticker ${sticker.className} ${dragging ? "dragging" : ""}`} style={{ "--angle": `${sticker.angle}deg`, "--dx": `${position.x}px`, "--dy": `${position.y}px` }} aria-label={`Drag ${sticker.name} sticker; use arrow keys to move`} title={`${sticker.name} — drag me!`} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onKeyDown={keyboard} onDoubleClick={() => setPosition({ x: 0, y: 0 })}><img src={`/images/stickers/${sticker.file}.webp`} alt="" draggable="false" /><span>{sticker.name}</span></button>;
}

function Hero({ onNavigate }) {
  const [positions, setPositions] = useState({}); const [resetKey, setResetKey] = useState(0);
  const setPosition = (id, value) => setPositions(prev => ({ ...prev, [id]: typeof value === "function" ? value(prev[id] || { x: 0, y: 0 }) : value }));
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-sprue-wrap" aria-hidden="true">
        <img className="hero-sprue hero-sprue-main" src="/images/illustrations/hero-sprue.webp" alt="" draggable="false" />
      </div>
      <div className="hero-collage" aria-hidden="true">
        <figure className="hero-photo photo-left-one"><img src="/images/club-team.webp" alt="" /><figcaption>build together.</figcaption></figure>
        <figure className="hero-photo photo-left-two"><img src="/images/club-hack.webp" alt="" /><figcaption>hello, builder!</figcaption></figure>
        <figure className="hero-photo photo-left-three"><img src="/images/club-table.webp" alt="" /><figcaption>one more commit.</figcaption></figure>
        <figure className="hero-photo photo-right-one"><img src="/images/club-room.webp" alt="" /><figcaption>make cool stuff.</figcaption></figure>
        <figure className="hero-photo photo-right-two"><img src="/images/club-hardware.webp" alt="" /><figcaption>your people.</figcaption></figure>
        <figure className="hero-photo photo-right-three"><img src="/images/club-build.webp" alt="" /><figcaption>ship it together.</figcaption></figure>
      </div>
      <div className="hero-copy">
        <div className="hero-eyebrow"><i /> OPEN-FOR-ALL STUDENT TECH COMMUNITY</div>
        <h1 id="hero-title">Where <span>builders</span> <br />make cool stuff.</h1>
        <p>Notes, roadmaps, free certifications, and open-source student projects —<br className="desktop-break" /> all in one community built for curious students everywhere.</p>
        <div className="hero-cta-wrap hero-cta-dual">
          <a
            className="button button-red hero-community-btn"
            href={WHATSAPP_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="community-live-dot" aria-hidden="true" />
            Join Community
            <span className="community-arrow" aria-hidden="true">↗</span>
          </a>
          <a
            className="button button-light hero-secondary-btn"
            href="/shipyard"
            onClick={e => {
              e.preventDefault();
              onNavigate("/shipyard");
            }}
          >
            Open Shipyard
            <span className="community-arrow" aria-hidden="true">→</span>
          </a>
        </div>
        <span className="hero-note">Open for all students · <strong>Notes · Roadmaps · Certifications · Shipyard</strong></span>
      </div>
      <div className="hero-stickers" aria-label="Draggable programming language stickers">
        {stickers.map(sticker => (
          <DraggableSticker
            key={sticker.id}
            sticker={sticker}
            position={positions[sticker.id] || { x: 0, y: 0 }}
            setPosition={value => setPosition(sticker.id, value)}
            resetKey={resetKey}
          />
        ))}
      </div>
      <div className="sticker-hint" id="sticker-hint"><span>drag the stickers!</span><span aria-hidden="true">↙</span></div>
      <button className="sticker-reset" onClick={() => { setPositions({}); setResetKey(k => k + 1); }} aria-label="Reset sticker positions">↺ reset</button>
      <a className="hero-scroll" href="#about"><span aria-hidden="true">↓</span> scroll for the good stuff</a>
    </section>
  );
}

function About() {
  return (
    <section className="about section section-plum sprue-backdrop" id="about">
      <div className="container">
        <div className="section-heading about-heading-right reveal">
          <div className="section-kicker"><span>01</span> / THE COMMUNITY</div>
          <h2>Imagine a place where <br />every student <span className="red-word">grows faster:</span></h2>
          <p>100% open for all students — learn from crisp handbooks, follow clear roadmaps, earn certifications, and ship real projects together.</p>
        </div>
        <div className="about-grid">
          <div className="about-art reveal">
            <div className="about-paper about-tv-card">
              <span className="paper-kicker">CH 01 // BOOT SEQUENCE</span>
              <img
                src="/images/illustrations/hello-world-tv.webp"
                alt="Hand-drawn retro CRT television displaying hello, world! on its glowing terminal screen"
                loading="lazy"
              />
              <span className="paper-bottom">made of curiosity & a little chaos.</span>
            </div>
            <div className="about-sticker"><span>START<br />SOMEWHERE.</span></div>
            <div className="about-note">your first commit<br />is a big deal.<span aria-hidden="true">↗</span></div>
          </div>
          <div className="about-copy reveal">
            <h3>We’re better <span>together.</span></h3>
            <p>We’re the students who would rather <strong>learn by building and sharing openly</strong> than gatekeep knowledge. Garuda Club brings together free study notes, structured tech roadmaps, certification guides, and a live student project showcase.</p>
            <p>Submit your GitHub repos, get upvoted by fellow builders, find collaborators across colleges, and level up step by step — no fancy résumé required.</p>
            <a className="text-link" href="#hub">Explore everything inside the hub <ArrowUpRight size={19} /></a>
            <div className="about-stats">
              <div><strong>FREE</strong><span>notes, roadmaps &amp; guides.</span></div>
              <div><strong>LIVE</strong><span>projects &amp; peer upvotes.</span></div>
              <div><strong>100%</strong><span>open for all students.</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const hubPillars = [
  {
    id: "notes",
    num: "01",
    badge: "LIVE NOW",
    badgeTone: "live",
    title: "Notes & Handbooks.",
    highlight: "Python & C handbooks",
    description:
      "written in plain human language with runnable analogies, line-by-line breakdowns, and practice challenges.",
    ctaLabel: "Open Club Notes",
    route: "/notes",
    icon: BookOpen,
    artwork: "/images/illustrations/notes-python-eagle.webp",
    artW: 1120,
    artH: 625,
    artBg: "#1d1826",
  },
  {
    id: "shipyard",
    num: "02",
    badge: "LIVE · UPVOTE",
    badgeTone: "live",
    title: "The Shipyard.",
    highlight: "Dock your student build",
    description:
      "with a stamp icon, field notes, tech stacks, and GitHub source code link. Inspect what peers shipped and boost your favorites live!",
    ctaLabel: "Enter the Shipyard",
    route: "/shipyard",
    icon: FolderGit2,
    artwork: "/images/illustrations/shipyard-pirate-eagle.webp?v=36",
    artW: 1360,
    artH: 760,
    artBg: "radial-gradient(circle at 52% 54%, #3c2233 0%, #191521 82%)",
    artContain: true,
  },
  {
    id: "roadmaps",
    num: "03",
    badge: "COMING SOON",
    badgeTone: "soon",
    title: "Tech Roadmaps.",
    highlight: "Step-by-step learning paths",
    description:
<<<<<<< HEAD
      "with zero fluff for Full-Stack Web, AI & Python, DSA, Systems Programming, and Open Source contributions.",
=======
      "Step-by-step, zero-fluff learning roadmaps for Full-Stack Web, AI & Python, DSA, Systems Programming, and Open Source contributions.",
>>>>>>> cc394de5819227f3dda1a19a8e8c3d35596ac8e4
    ctaLabel: "Coming Soon · Structured Tracks",
    route: null,
    icon: Compass,
    artwork: "/images/illustrations/notes-dsa-eagle.webp",
    artW: 1120,
    artH: 625,
    artBg: "#241b22",
  },
  {
    id: "certifications",
    num: "04",
    badge: "LIVE · PY + CLAUDE",
    badgeTone: "live",
    title: "Free Certifications.",
    highlight: "HackIndia Python & Claude 101",
    description:
<<<<<<< HEAD
      "— earn official developer & AI fluency credentials with verified badges, PDF certificates, and GitHub proof.",
    ctaLabel: "Explore Skill Certifications",
    route: "/certifications",
=======
      "Curated directory of free developer certifications, student cloud packs, exam prep guides, and verified skill credentials.",
    ctaLabel: "Coming Soon · Curated Vault",
    route: null,
>>>>>>> cc394de5819227f3dda1a19a8e8c3d35596ac8e4
    icon: Award,
    artwork: "/images/illustrations/cert-claude-101.webp?v=45",
    artW: 1040,
    artH: 637,
    artBg: "#1c171a",
  },
  {
    id: "members-wall",
    num: "05",
    badge: "LIVE · FLOCK",
    badgeTone: "live",
    title: "Collector Member Passes.",
    highlight: "Mint your club lanyard card",
    description:
      "with your college, course, LinkedIn & GitHub on the live Firebase builder wall and cheer fellow students.",
    ctaLabel: "Mint Your Member Pass",
    route: "/members",
    icon: Users,
    artwork: "/images/illustrations/members-flock-eagle.webp?v=36",
    artW: 1280,
    artH: 714,
    artBg: "#221824",
  },
  {
    id: "c-handbook",
    num: "06",
    badge: "LIVE · SYSTEMS",
    badgeTone: "live",
    title: "C Language Vault.",
    highlight: "Pointers, structs & memory",
    description:
      "explained from absolute zero to systems mastery with visual stack-vs-heap diagrams and terminal labs.",
    ctaLabel: "Read C Handbook",
    route: "/notes/c",
    icon: Terminal,
    artwork: "/images/illustrations/notes-c-eagle.webp",
    artW: 1120,
    artH: 625,
    artBg: "#1a202c",
  },
];

function StudentHub({ onNavigate }) {
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const marqueeItems = [...hubPillars, ...hubPillars];

  return (
    <section className="student-hub section section-dark hub-showcase-section" id="hub">
      <div className="container">
        <div className="hub-showcase-header reveal">
          <div className="hub-showcase-heading">
            <div className="section-kicker"><span>02</span> / EVERYTHING FOR STUDENTS</div>
            <h2>One open hub. Everything to <span className="red-word">level up:</span></h2>
            <p>Notes, roadmaps, certifications, open-source peer projects, and much more — free and open to every student.</p>
          </div>
          <figure className="wings-illustration hub-showcase-figure">
            <img src="/images/illustrations/wings-builders.webp" alt="Hand-drawn Garuda eagle high-fiving a coding ghost buddy beside a laptop, rocket, and soldering iron" loading="lazy" />
            <figcaption>learn, build &amp; ship together ↗</figcaption>
          </figure>
        </div>
      </div>

      {/* Edge-to-edge infinite horizontal marquee — pauses automatically on cursor hover */}
      <div
        className={`hub-marquee-viewport ${manuallyPaused ? "is-paused" : ""}`}
        aria-label="Garuda Club open student hub showcase"
      >
        <div className="hub-marquee-track">
          {marqueeItems.map((item, idx) => {
            const isClone = idx >= hubPillars.length;
            const CardIcon = item.icon;
            return (
              <article
                className={`hub-showcase-card ${item.route ? "is-clickable" : "is-soon"}`}
                key={`${item.id}-${idx}`}
                aria-hidden={isClone ? "true" : undefined}
                onClick={e => {
                  if (!item.route) return;
                  if (e.target.closest("a")) return;
                  onNavigate(item.route);
                }}
              >
                <div
                  className={`hub-showcase-media ${item.artContain ? "is-contain" : ""}`}
                  style={{ background: item.artBg }}
                >
                  <img
                    src={item.artwork}
                    width={item.artW}
                    height={item.artH}
                    alt={isClone ? "" : item.title}
                    draggable="false"
                  />
                  <div className="hub-showcase-badges">
                    <span className="hub-showcase-num">{item.num} /</span>
                    <span className={`hub-status-pill ${item.badgeTone}`}>{item.badge}</span>
                  </div>
                </div>

                <div className="hub-showcase-body">
                  <p className="hub-showcase-copy">
                    <strong className="hub-showcase-title">{item.title}</strong>{" "}
                    <b className="hub-showcase-highlight">{item.highlight}</b>{" "}
                    {item.description}
                  </p>

                  <div className="hub-showcase-foot">
                    {item.route ? (
                      <a
                        href={item.route}
                        className="hub-showcase-cta"
                        tabIndex={isClone ? -1 : undefined}
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(item.route);
                        }}
                      >
                        <span>{item.ctaLabel}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    ) : (
                      <span className="hub-showcase-soon">{item.ctaLabel} ✦</span>
                    )}

                    <span className="hub-showcase-glyph" aria-hidden="true">
                      <CardIcon size={15} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="container">
        <div className="hub-showcase-bottombar">
          <a
            href="/certifications"
            className="button button-light hub-magazine-pill"
            onClick={e => {
              e.preventDefault();
              onNavigate("/certifications");
            }}
          >
            <span>Explore Skill Certifications &amp; Club Vault →</span>
          </a>

          <button
            type="button"
            className="hub-marquee-pause-btn"
            onClick={() => setManuallyPaused(p => !p)}
            aria-pressed={manuallyPaused}
            aria-label={manuallyPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
            title={manuallyPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
          >
            {manuallyPaused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return <section className="manifesto section-plum sprue-backdrop" id="manifesto"><div className="container"><div className="manifesto-heading reveal"><div><div className="section-kicker"><span>03</span> / THE GARUDA WAY</div><h2>A little less gatekeeping. <br />A lot more <span>making.</span></h2></div><img src="/images/illustrations/ghost.webp" alt="" loading="lazy" /></div><div className="values"><article className="reveal"><span className="value-number">01.</span><h3>Start small. <br />Ship anyway.</h3><p>Real repos. Real impact. Your first contribution matters more than a perfect plan.</p></article><article className="reveal"><span className="value-number">02.</span><h3>Learn <br />out loud.</h3><p>Ask the “silly” question. Share what broke. We’re all figuring it out together.</p></article><article className="reveal"><span className="value-number">03.</span><h3>Find your <br />kind of weird.</h3><p>Squad over solo. Find people who’ll debug with you at 2 AM and celebrate when it works.</p></article></div><div className="manifesto-note">Ambitious by nature. Open by choice. <span aria-hidden="true">♥</span></div></div></section>;
}

function Community() {
  return <section className="community" aria-labelledby="community-title"><div className="community-photos" aria-hidden="true"><img src="/images/club-room.webp" alt="" loading="lazy" /><img src="/images/club-team.webp" alt="" loading="lazy" /><img src="/images/club-build.webp" alt="" loading="lazy" /><img src="/images/club-table.webp" alt="" loading="lazy" /></div><div className="community-card reveal"><span className="community-kicker">THE GOOD STUFF HAPPENS TOGETHER.</span><h2 id="community-title">Find your people. <br />Make your <span>thing.</span></h2><p>Big ideas, small beginnings, and a room full of people who get it. That’s the kind of community we’re building.</p><a className="button button-red" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join Community <ArrowUpRight size={19} /></a></div></section>;
}

const founders = [
  {
    id: "01",
    initials: "TT",
    channel: "CH 01 · GIT & OSS",
    liveTag: "OSS ARCHITECT",
    name: "Tanmay Tiwari",
    role: "CO-FOUNDER · GARUDA CLUB",
    linkedin: "https://www.linkedin.com/in/tanmay-tiwari-a4a551235/",
    character: "/images/illustrations/founder-tanmay.webp",
    characterAlt: "Custom zine illustration of Tanmay's builder character with a retro terminal monitor head, crimson hoodie, sticker-covered laptop, and Garuda eagle on his shoulder",
    badgeSticker: "/images/stickers/git.webp",
    bio: "Started Garuda Club so no student builder has to learn Git, open source, or real-world shipping alone.",
    quote: "“Ship your messy v1 — we’ll debug the rest together.”",
    tags: ["Open Source", "First PR Labs", "Community"],
    specs: [
      ["handle", "@Tanmay-Tiwaricyber"],
      ["wing", "Git, Linux & Open Source"],
      ["fuel", "Adrak Chai · 2:15 AM commits"],
      ["motto", "0 gatekeeping, 100% shipping"],
    ],
    stamp: "flock #001",
    icon: Terminal,
    className: "founder-card-one",
  },
  {
    id: "02",
    initials: "AV",
    channel: "CH 02 · HACK NIGHTS",
    liveTag: "SPRINT CAPTAIN",
    name: "Aditya Verma",
    role: "CO-FOUNDER · GARUDA CLUB",
    linkedin: "https://www.linkedin.com/in/aditya-verma-413383434/",
    character: "/images/illustrations/founder-aditya.webp",
    characterAlt: "Custom zine illustration of Aditya's builder character with a pixel-grin arcade screen head, GC bomber jacket, launching rocket, coffee mug, and friendly ghost buddy",
    badgeSticker: "/images/stickers/react.webp",
    bio: "Turns wild midnight “what ifs” into 48-hour hackathon sprints, working prototypes, and fearless builder squads.",
    quote: "“Give a small team a weekend and watch magic happen.”",
    tags: ["Hackathons", "Build Sprints", "Ship Fast"],
    specs: [
      ["handle", "@Aditya-Verma"],
      ["wing", "48h Hackathons & Prototypes"],
      ["fuel", "Lightning Brew + Hardware Rigs"],
      ["motto", "Demo day > slide decks"],
    ],
    stamp: "flock #002",
    icon: Sparkles,
    className: "founder-card-two",
  },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function FounderPassCard({ founder }) {
  const [view, setView] = useState("art");
  const Icon = founder.icon;

  return (
    <article className={`founder-card ${founder.className} reveal`}>
      <span className="founder-tape" aria-hidden="true" />
      <div className="founder-lanyard-slot" aria-hidden="true">
        <span />
      </div>

      <div className="founder-card-top">
        <span className="founder-pass-id">
          <Icon size={13} /> PASS #{founder.id}
        </span>
        <div className="founder-top-right">
          <span className="founder-live-pill">
            <i aria-hidden="true" /> {founder.liveTag}
          </span>
          <span className="founder-monogram" aria-hidden="true">{founder.initials}</span>
        </div>
      </div>

      <div className={`founder-character-stage ${view === "specs" ? "is-specs" : ""}`}>
        <span className="founder-channel-pill">{founder.channel}</span>

        <button
          type="button"
          className="founder-stage-toggle"
          onClick={() => setView(v => (v === "art" ? "specs" : "art"))}
          aria-label={view === "art" ? `View ${founder.name} terminal specs` : `View ${founder.name} character illustration`}
        >
          {view === "art" ? ">_ Specs" : "✦ Art"}
        </button>

        {view === "art" ? (
          <>
            <img
              className="founder-character-img"
              src={founder.character}
              alt={founder.characterAlt}
              loading="lazy"
              draggable="false"
            />
            <img
              className="founder-stage-sticker"
              src={founder.badgeSticker}
              alt=""
              aria-hidden="true"
              draggable="false"
            />
          </>
        ) : (
          <div className="founder-specs-terminal" role="region" aria-label={`${founder.name} builder dossier`}>
            <div className="founder-specs-cmd">$ garuda whoami --pass={founder.id}</div>
            <dl className="founder-specs-list">
              {founder.specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      <div className="founder-title-wrap">
        <div className="founder-name-row">
          <h3>{founder.name}<span>.</span></h3>
          <span className="founder-stamp">{founder.stamp}</span>
        </div>
        <span className="founder-role">{founder.role}</span>
      </div>

      <p className="founder-bio">{founder.bio}</p>
      <blockquote className="founder-quote">{founder.quote}</blockquote>

      <div className="founder-tags">
        {founder.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>

      <div className="founder-divider" aria-hidden="true" />

      <div className="founder-card-bottom">
        <a
          className="founder-linkedin-btn"
          href={founder.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Connect with ${founder.name} on LinkedIn`}
        >
          <span className="founder-in-badge" aria-hidden="true">
            <LinkedInIcon />
          </span>
          <span>Connect on LinkedIn</span>
          <ArrowUpRight size={15} />
        </a>
        <span className="founder-barcode" aria-hidden="true" title={`PASS-${founder.id}-GARUDA`} />
      </div>
    </article>
  );
}

function People({ onNavigate }) {
  return (
    <section className="people section section-plum sprue-backdrop" id="people">
      <div className="container">
        <div className="people-heading reveal">
          <div>
            <div className="section-kicker"><span>04</span> / THE FLOCK</div>
            <h2>Meet the humans <br />behind <span className="red-word">the bird.</span></h2>
          </div>
          <div className="people-handnote">small flock,<br />big dreams!<span aria-hidden="true">↙</span></div>
        </div>
        <div className="people-grid">
          {founders.map(founder => (
            <FounderPassCard key={founder.id} founder={founder} />
          ))}
          <div className="people-invite reveal">
            <img className="invite-illustration" src="/images/illustrations/flock-campfire.webp" alt="Hand-drawn Garuda and coding buddies gathered around a glowing red laptop with coffee mugs" loading="lazy" />
            <h3>Your name <br />could be <span>next.</span></h3>
            <p>Students from every college &amp; course are building here. Browse the member directory or pull up a chair!</p>
            <div className="people-invite-actions">
              <a
                className="button button-red"
                href="/members"
                onClick={e => {
                  e.preventDefault();
                  onNavigate("/members");
                }}
              >
                Meet All Members <ArrowUpRight size={18} />
              </a>
              <a className="button button-light" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join Community <ArrowUpRight size={18} /></a>
            </div>
            <span className="invite-note">yes, you. <span aria-hidden="true">↖</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["Do I need coding experience to join?", "Nope! Curiosity is enough. Start with our beginner-friendly Python & C handbooks, ask questions freely, and learn step by step with fellow students."],
  ["Who can join Garuda Club?", "Garuda Club is 100% open for all students across any college, any course (B.Tech, BCA, MCA, B.Sc, Diploma, and beyond), and any year."],
  ["What can I find & do here?", "Free coding notes & handbooks, upcoming developer roadmaps & free certification directories, the live Shipyard where you can dock your GitHub repo and collect peer upvotes, and collector member passes."],
  ["How do I dock a build or mint my member pass?", "Head to Shipyard to launch your build (name, stamp icon, details, tech stacks & GitHub link) live to Firebase, mint your pass on Members, and hop into our WhatsApp community!"],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return <section className="faq section section-berry" id="faq"><div className="container faq-grid"><div className="faq-heading reveal"><div className="section-kicker"><span>05</span> / GOOD QUESTIONS</div><h2>Everything you <br />want to <span className="red-word">know.</span></h2><p>No gatekeeping. Not even in the FAQ.</p><img className="faq-doodle" src="/images/illustrations/ghost.webp" alt="" loading="lazy" /></div><div className="faq-list reveal">{faqs.map(([question, answer], i) => <article key={question} className={open === i ? "faq-item open" : "faq-item"}><button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`faq-${i}`}>{question}{open === i ? <Minus size={20} /> : <Plus size={20} />}</button><div id={`faq-${i}`} hidden={open !== i}><p>{answer}</p></div></article>)}</div></div></section>;
}

function Join() {
  return <section className="join sprue-backdrop-strong" id="join"><div className="container join-inner"><div className="join-copy reveal"><div className="section-kicker"><span>06</span> / YOUR NEXT CHAPTER</div><h2>Got an idea? <br />Let’s give it <span>wings.</span></h2><p>No experience required. Just curiosity.</p><div className="join-actions"><a className="button button-light" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join Community <ArrowUpRight size={20} /></a></div></div><img className="join-mascot" src="/images/illustrations/wings-builders.webp" alt="" loading="lazy" /><div className="join-note">let’s make<br />something cool.<span aria-hidden="true">↙</span></div></div></section>;
}

function Footer({ onNavigate, onSectionClick }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer className="footer hc-footer" id="contact">
      <div className="footer-horizon" aria-hidden="true">
        <div className="container footer-horizon-inner">
          <pre className="footer-ascii">{`           ^_^
          (_ _)       (O)
            T          |
\\|/ ^^._  '^^ ^^ \\|/  .^ \\| ^^^ ^^`}</pre>
        </div>
      </div>

      <div className="footer-grid-zone">
        <div className="footer-rig-wrap" aria-hidden="true">
          <img
            className="footer-rig-img"
            src="/images/illustrations/footer-rig.webp"
            alt=""
            loading="lazy"
            draggable="false"
          />
        </div>

        <div className="container hc-footer-inner">
          <div className="hc-footer-columns">
            <div className="hc-footer-brand-col">
              <a
                className="hc-footer-flag hc-footer-eagle-flag"
                href="/"
                aria-label="Garuda Club home"
                onClick={e => {
                  e.preventDefault();
                  onNavigate("/");
                }}
              >
                <img
                  className="hc-footer-flag-logo"
                  src="/images/garuda-footer-logo.webp?v=41"
                  width="720"
                  height="365"
                  alt="Garuda Club"
                  draggable="false"
                />
              </a>

              <p className="hc-footer-tagline">For students, by builders.</p>
              <p className="hc-footer-subline">Open Tech Community · Notes, Roadmaps, Certifications &amp; Projects</p>

              <div className="hc-footer-socials" aria-label="Community and social links">
                <a
                  href="https://github.com/Tanmay-Tiwaricyber/GARUDA-OSC-web"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                  </svg>
                </a>
                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Community"
                  title="Join WhatsApp Community"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                    <path d="M9.5 9.5c.3 1.8 3.2 4.7 5 5l1.6-1.4c.3-.2.7-.2 1 0l1.4.9" />
                  </svg>
                </a>
                <a
                  href="/notes"
                  aria-label="Club Notes"
                  title="Club Notes"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/notes");
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                  </svg>
                </a>
                <a
                  href="/#people"
                  aria-label="Co-Founders and Flock"
                  title="Meet the Flock"
                  onClick={e => {
                    e.preventDefault();
                    onSectionClick("people");
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 8.5H3.88V19h3.06V8.5ZM5.41 3.75a1.78 1.78 0 1 0 0 3.56 1.78 1.78 0 0 0 0-3.56ZM20.12 12.48c0-2.82-1.5-4.23-3.52-4.23-1.62 0-2.35.9-2.76 1.53V8.5h-3.05V19h3.05v-5.86c0-1.54.3-3.03 2.2-3.03 1.87 0 1.9 1.75 1.9 3.13V19h3.06v-6.52h-.88Z" />
                  </svg>
                </a>
              </div>
            </div>

            <nav className="hc-footer-nav" aria-label="Garuda Club footer navigation">
              <h4>Community</h4>
              <a href="/#about" onClick={e => { e.preventDefault(); onSectionClick("about"); }}>About Garuda</a>
              <a href="/#hub" onClick={e => { e.preventDefault(); onSectionClick("hub"); }}>Student Hub</a>
              <a href="/shipyard" onClick={e => { e.preventDefault(); onNavigate("/shipyard"); }}>The Shipyard</a>
              <a href="/members" onClick={e => { e.preventDefault(); onNavigate("/members"); }}>Members Directory</a>
              <a href="/#people" onClick={e => { e.preventDefault(); onSectionClick("people"); }}>Co-Founders</a>
              <a href="/#faq" onClick={e => { e.preventDefault(); onSectionClick("faq"); }}>Good Questions</a>
            </nav>

            <nav className="hc-footer-nav" aria-label="Builder resources">
              <h4>Learn &amp; Ship</h4>
              <a href="/notes" onClick={e => { e.preventDefault(); onNavigate("/notes"); }}>Club Notes Hub</a>
              <a href="/notes/python" onClick={e => { e.preventDefault(); onNavigate("/notes/python"); }}>Python Handbook</a>
              <a href="/notes/c" onClick={e => { e.preventDefault(); onNavigate("/notes/c"); }}>C Language Handbook</a>
              <a href="/shipyard" onClick={e => { e.preventDefault(); onNavigate("/shipyard"); }}>Launch &amp; Upvote Ships</a>
              <a href="/#hub" onClick={e => { e.preventDefault(); onSectionClick("hub"); }}>Roadmaps (Coming Soon)</a>
              <a href="/certifications" onClick={e => { e.preventDefault(); onNavigate("/certifications"); }}>Skill Certifications</a>
              <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join WhatsApp Community</a>
              <button type="button" className="hc-footer-link-btn" onClick={share}>
                {copied ? "Link copied ✓" : "Share Page Link"}
              </button>
              <a
                href="#top"
                onClick={e => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Back to Top ↑
              </a>
            </nav>
          </div>

          <div className="hc-footer-meta">
            <span>© 2026 Garuda Club · Open Student Tech Community</span>
            <span>NOTES · ROADMAPS · CERTIFICATIONS · SHIPYARD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function shouldAutoOpenJoinForm() {
  const path = normalizeRoute(window.location.pathname);
  if (path !== "/members") return false;
  const hash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
  const params = new URLSearchParams(window.location.search || "");
  return hash === "join" || hash === "join-form" || hash === "membership" || params.has("join");
}

function App() {
  const [route, setRoute] = useState(() => normalizeRoute(window.location.pathname));
  const [topicAnchor, setTopicAnchor] = useState(() => window.location.hash.replace(/^#/, "") || "");
  const [laserTick, setLaserTick] = useState(0);
  const [joinFormTick, setJoinFormTick] = useState(() => (shouldAutoOpenJoinForm() ? 1 : 0));

  useEffect(() => {
    const finish = () => window.__finishGarudaLoader?.();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(finish, finish);
    } else {
      finish();
    }
  }, []);

  const navigate = useCallback((nextPath, anchor = "") => {
    const target = normalizeRoute(nextPath);
    const url = anchor ? `${target}#${anchor}` : target;
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, "", url);
      setLaserTick(t => t + 1);
    }
    setRoute(target);
    setTopicAnchor(anchor);
    if (target === "/members" && (anchor === "join" || anchor === "join-form")) {
      setJoinFormTick(t => t + 1);
    }
    if (!anchor) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  const openMembershipForm = useCallback(() => {
    const url = "/members#join";
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, "", url);
      setLaserTick(t => t + 1);
    }
    setRoute("/members");
    setTopicAnchor("join");
    setJoinFormTick(t => t + 1);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const goToHomeSection = useCallback(sectionId => {
    if (normalizeRoute(window.location.pathname) !== "/") {
      window.history.pushState({}, "", `/#${sectionId}`);
      setRoute("/");
      setTopicAnchor("");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      setRoute(normalizeRoute(window.location.pathname));
      setTopicAnchor(window.location.hash.replace(/^#/, "") || "");
      if (shouldAutoOpenJoinForm()) {
        setJoinFormTick(t => t + 1);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const titleMap = {
      "/": "Garuda Club — Open Student Tech Community (Notes, Roadmaps, Certifications & Shipyard)",
      "/notes": "Club Notes (Python & C) — Garuda Club",
      "/notes/python": "Python Notes (Basic to Advanced) — Garuda Club",
      "/notes/c": "C Language Notes (Basic to Advanced) — Garuda Club",
      "/certifications": "Skill Certifications (HackIndia Python & Claude 101) — Garuda Club",
      "/shipyard": "The Shipyard — Launch & Upvote Student Builds · Garuda Club",
      "/members": "Members Wall — Collector Passes · Garuda Club",
      "/404": "404 Off the Map — Garuda Club",
    };
    document.title = titleMap[route] || titleMap["/404"];
  }, [route]);

  useEffect(() => {
    if (route !== "/") return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  const skipTarget =
    route === "/404"
      ? "#not-found-top"
      : route === "/members"
        ? "#members-top"
        : route === "/certifications"
          ? "#certifications-top"
          : route === "/shipyard"
            ? "#shipyard-top"
            : route === "/notes"
              ? "#notes-top"
              : route.startsWith("/notes/")
                ? "#track-notes-top"
                : "#about";

  return (
    <>
      {laserTick > 0 && <div key={laserTick} className="route-laser-bar" aria-hidden="true" />}
      <a className="skip-link" href={skipTarget}>Skip to content</a>
      <Header
        currentPath={route}
        onNavigate={navigate}
        onSectionClick={goToHomeSection}
        onJoinFlock={openMembershipForm}
      />
      {route === "/404" ? (
        <NotFoundPage attemptedPath={window.location.pathname} onNavigate={navigate} />
      ) : route === "/members" ? (
        <MembersPage onNavigate={navigate} openFormSignal={joinFormTick} />
<<<<<<< HEAD
      ) : route === "/certifications" ? (
        <CertificationsPage onNavigate={navigate} />
=======
>>>>>>> cc394de5819227f3dda1a19a8e8c3d35596ac8e4
      ) : route === "/shipyard" ? (
        <ShipyardPage onNavigate={navigate} />
      ) : route === "/notes" ? (
        <NotesHubPage onNavigate={navigate} />
      ) : route === "/notes/python" ? (
        <TrackNotesPage trackKey="python" onNavigate={navigate} initialTopic={topicAnchor} />
      ) : route === "/notes/c" ? (
        <TrackNotesPage trackKey="c" onNavigate={navigate} initialTopic={topicAnchor} />
      ) : (
        <main className="home-index">
          <Hero onNavigate={navigate} />
          <SectionDivider variant="hello" note="good things start with a hello." />
          <About />
          <SectionDivider variant="build" note="learn out loud. ship together." />
          <StudentHub onNavigate={navigate} />
          <SectionDivider variant="flight" note="one more commit!" />
          <Manifesto />
          <SectionDivider variant="weird" note="weird is welcome here." compact />
          <Community />
          <SectionDivider variant="people" note="find your people." />
          <People onNavigate={navigate} />
          <SectionDivider variant="questions" note="ask the silly question." compact />
          <FAQ />
          <SectionDivider variant="launch" note="ready for takeoff?" />
          <Join />
          <SectionDivider variant="footer" compact />
        </main>
      )}
      <Footer onNavigate={navigate} onSectionClick={goToHomeSection} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
