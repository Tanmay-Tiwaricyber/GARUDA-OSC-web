import "./styles.css";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Award,
  FolderGit2,
  Menu,
  Minus,
  Pause,
  Play,
  Plus,
  Users,
  X,
  Terminal,
  Sparkles,
  ChevronDown,
  MessageCircle,
  HelpCircle,
  HeartHandshake,
  Rocket,
  ShieldCheck,
  Network,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";
import { NotesHubPage, TrackNotesPage } from "./notes-pages.jsx";
import { ShipyardPage } from "./shipyard-page.jsx";
import { MembersPage } from "./members-page.jsx";
import { CertificationsPage } from "./certifications-page.jsx";
import { RoadmapsPage } from "./roadmaps-page.jsx";
import { CybersecurityPage } from "./cybersecurity-page.jsx";
import { BlogPage } from "./blog-page.jsx";
import { NotFoundPage } from "./not-found-page.jsx";
import { LinkedInGuidePage } from "./linkedin-guide-page.jsx";
import { ProjectIdeasPage } from "./project-ideas-page.jsx";
import { subscribeShipyard, subscribeMembers } from "./firebase.js";

const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/JrNrBDp5DN992d0IkJh0jP";

const communityMenuItems = [
  {
    label: "About Garuda",
    id: "about",
    desc: "Why we learn & ship in the open",
    icon: HeartHandshake,
  },
  {
    label: "Student Hub",
    id: "hub",
    desc: "Handbooks, roadmaps & live vault",
    icon: Compass,
  },
  {
    label: "What You Get",
    id: "perks",
    desc: "WhatsApp flock, Shipyard & free certs",
    icon: Rocket,
  },
  {
    label: "Team",
    id: "team",
    desc: "Tanmay, Aditya, ShadowXg & Mayank leading the flock",
    icon: Users,
  },
  {
    label: "Good Questions",
    id: "faq",
    desc: "Zero-gatekeeping club FAQ",
    icon: HelpCircle,
  },
  {
    label: "Contact & Socials",
    id: "contact",
    desc: "Community links & quick share",
    icon: MessageCircle,
  },
];

function normalizeRoute(pathname) {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  if (clean === "/" || clean === "/index.html") return "/";
  if (clean === "/notes/sql") return "/notes/sql";
  if (clean === "/notes/javascript" || clean === "/notes/js") return "/notes/javascript";
  if (clean === "/notes/css") return "/notes/css";
  if (clean === "/notes/html") return "/notes/html";
  if (clean === "/notes/python") return "/notes/python";
  if (clean === "/notes/c") return "/notes/c";
  if (clean === "/notes") return "/notes";
  if (clean === "/blog/how-to-choose-project-ideas") return "/blog/how-to-choose-project-ideas";
  if (clean === "/blog/linkedin-profile-setup") return "/blog/linkedin-profile-setup";
  if (clean === "/blog") return "/blog";
  if (clean === "/roadmaps" || clean === "/roadmap") return "/roadmaps";
  if (
    clean === "/cybersecurity" ||
    clean === "/cybersec" ||
    clean === "/cyber" ||
    clean === "/notes/linux"
  ) {
    return "/cybersecurity";
  }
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const onBlog = currentPath === "/blog";
  const onNotes = currentPath.startsWith("/notes");
  const onRoadmaps = currentPath === "/roadmaps";
  const onCyber = currentPath === "/cybersecurity";
  const onShipyard = currentPath === "/shipyard";
  const onMembers = currentPath === "/members";
  const onCerts = currentPath === "/certifications";

  useEffect(() => {
    const escape = e => {
      if (e.key === "Escape") {
        setOpen(false);
        setDropdownOpen(false);
      }
    };
    const resize = () => {
      if (window.innerWidth > 1060) setOpen(false);
    };
    const outsideClick = e => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    document.addEventListener("pointerdown", outsideClick);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerdown", outsideClick);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand onNavigate={onNavigate} />

        <nav className="desktop-nav" aria-label="Main navigation">
          <div
            className={`nav-dropdown-wrap ${dropdownOpen ? "is-open" : ""}`}
            ref={dropdownRef}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              className="nav-dropdown-trigger"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => setDropdownOpen(v => !v)}
            >
              <span>Community</span>
              <ChevronDown size={15} className="nav-chevron" aria-hidden="true" />
            </button>

            <div className="nav-dropdown-menu" role="menu" hidden={!dropdownOpen}>
              {communityMenuItems.map(item => {
                const ItemIcon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    role="menuitem"
                    className="nav-dropdown-item"
                    onClick={e => {
                      e.preventDefault();
                      setDropdownOpen(false);
                      onSectionClick(item.id);
                    }}
                  >
                    <span className="nav-dropdown-icon" aria-hidden="true">
                      <ItemIcon size={15} />
                    </span>
                    <span className="nav-dropdown-text">
                      <strong>{item.label}</strong>
                      <small>{item.desc}</small>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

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
            href="/roadmaps"
            className={`nav-notes-link ${onRoadmaps ? "active" : ""}`}
            aria-current={onRoadmaps ? "page" : undefined}
            onClick={e => {
              e.preventDefault();
              onNavigate("/roadmaps");
            }}
          >
            Roadmaps
          </a>
          <a
            href="/cybersecurity"
            className={`nav-notes-link ${onCyber ? "active" : ""}`}
            aria-current={onCyber ? "page" : undefined}
            onClick={e => {
              e.preventDefault();
              onNavigate("/cybersecurity");
            }}
          >
            CyberSec
          </a>
          <a href="/blog" className={`nav-notes-link ${onBlog ? "active" : ""}`} aria-current={onBlog ? "page" : undefined} onClick={e => { e.preventDefault(); onNavigate("/blog"); }}>Blog</a>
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
          <a
            href="/#team"
            className="nav-notes-link"
            onClick={e => {
              e.preventDefault();
              onSectionClick("team");
            }}
          >
            Team
          </a>
        </nav>

        <div className="header-actions-group">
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

          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <div className="mobile-nav-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
          <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
            <a
              href="/notes"
              className={onNotes ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/notes");
              }}
            >
              <span>Notes</span>
              <ArrowUpRight size={19} />
            </a>
            <a
              href="/roadmaps"
              className={onRoadmaps ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/roadmaps");
              }}
            >
              <span>Roadmaps <small className="mobile-notes-tag">SOON</small></span>
              <ArrowUpRight size={19} />
            </a>
            <a
              href="/cybersecurity"
              className={onCyber ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/cybersecurity");
              }}
            >
              <span>CyberSec <small className="mobile-notes-tag">LINUX</small></span>
              <ArrowUpRight size={19} />
            </a>
            <a href="/blog" className={onBlog ? "mobile-notes-active" : ""} onClick={e => { e.preventDefault(); setOpen(false); onNavigate("/blog"); }}><span>Blog</span><ArrowUpRight size={19}/></a>
            <a
              href="/certifications"
              className={onCerts ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/certifications");
              }}
            >
              <span>Certifications <small className="mobile-notes-tag">FREE</small></span>
              <ArrowUpRight size={19} />
            </a>
            <a
              href="/roadmaps"
              className={onRoadmaps ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/roadmaps");
              }}
            >
              <span>Roadmaps <small className="mobile-notes-tag">SOON</small></span>
              <ArrowUpRight size={19} />
            </a>
            <a
              href="/cybersecurity"
              className={onCyber ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/cybersecurity");
              }}
            >
              <span>CyberSec <small className="mobile-notes-tag">LINUX</small></span>
              <ArrowUpRight size={19} />
            </a>
            <a href="/blog" className={onBlog ? "mobile-notes-active" : ""} onClick={e => { e.preventDefault(); setOpen(false); onNavigate("/blog"); }}><span>Blog <small className="mobile-notes-tag">SOON</small></span><ArrowUpRight size={19}/></a>
            <a
              href="/certifications"
              className={onCerts ? "mobile-notes-active" : ""}
              onClick={e => {
                e.preventDefault();
                setOpen(false);
                onNavigate("/certifications");
              }}
            >
              <span>Certifications <small className="mobile-notes-tag">FREE</small></span>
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
            {communityMenuItems.slice(0, 4).map(item => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={e => {
                  e.preventDefault();
                  setOpen(false);
                  onSectionClick(item.id);
                }}
              >
                {item.label}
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
  { id: "vibe-prompt", name: "Magic prompt", file: "vibe-prompt-v67", className: "sticker-garuda-cpu", angle: -9 },
  { id: "vibe-cassette", name: "Code and chill", file: "vibe-cassette-v67", className: "sticker-garuda-rocket", angle: 9 },
  { id: "vibe-eagle", name: "Coding vibes", file: "vibe-cup-v67", className: "sticker-garuda-terminal", angle: 8 },
  { id: "eagle-debug", name: "Bug hunter eagle", file: "funny-eagle-debug-v68", className: "sticker-eagle-debug", angle: -7 },
  { id: "eagle-coffee", name: "Sleepy coffee eagle", file: "funny-eagle-coffee-v68", className: "sticker-eagle-coffee", angle: 7 },
  { id: "eagle-ship", name: "Rocket eagle", file: "funny-eagle-ship-v68", className: "sticker-eagle-ship", angle: -8 },
];

function DraggableSticker({ sticker, position, setPosition, resetKey }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    setDragging(false);
    drag.current = null;
  }, [resetKey]);

  function start(e) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, dx: position.x, dy: position.y };
    setDragging(true);
  }

  function move(e) {
    if (!drag.current || !ref.current) return;
    const hero = ref.current.closest(".hero");
    const rect = ref.current.getBoundingClientRect();
    const bounds = hero.getBoundingClientRect();
    let x = drag.current.dx + e.clientX - drag.current.x;
    let y = drag.current.dy + e.clientY - drag.current.y;
    const baseX = rect.left - position.x;
    const baseY = rect.top - position.y;
    x = Math.max(bounds.left + 8 - baseX, Math.min(bounds.right - rect.width - 8 - baseX, x));
    y = Math.max(bounds.top + 8 - baseY, Math.min(bounds.bottom - rect.height - 8 - baseY, y));
    setPosition({ x, y });
  }

  function end(e) {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    drag.current = null;
    setDragging(false);
  }

  function keyboard(e) {
    if (e.key === "Home") {
      e.preventDefault();
      setPosition({ x: 0, y: 0 });
      return;
    }
    const keys = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] };
    if (keys[e.key]) {
      e.preventDefault();
      const [x, y] = keys[e.key];
      setPosition(p => ({ x: p.x + x, y: p.y + y }));
    }
  }

  return (
    <button
      ref={ref}
      className={`language-sticker ${sticker.className} ${dragging ? "dragging" : ""}`}
      style={{ "--angle": `${sticker.angle}deg`, "--dx": `${position.x}px`, "--dy": `${position.y}px` }}
      aria-label={`Drag ${sticker.name} sticker; use arrow keys to move`}
      title={`${sticker.name} — drag me!`}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onKeyDown={keyboard}
      onDoubleClick={() => setPosition({ x: 0, y: 0 })}
    >
      <img src={`/images/stickers/${sticker.file}.webp`} alt="" draggable="false" />
      <span>{sticker.name}</span>
    </button>
  );
}

function Hero({ onNavigate, onJoinFlock }) {
  const [positions, setPositions] = useState({});
  const [resetKey, setResetKey] = useState(0);
  const setPosition = (id, value) =>
    setPositions(prev => ({
      ...prev,
      [id]: typeof value === "function" ? value(prev[id] || { x: 0, y: 0 }) : value,
    }));

  return (
    <section className="hero hero-v47" id="home" aria-labelledby="hero-title">
      <div className="hero-sprue-wrap" aria-hidden="true">
        <img className="hero-sprue hero-sprue-main" src="/images/illustrations/hero-sprue.webp" alt="" draggable="false" />
      </div>

      <div className="hero-collage hero-collage-fanned" aria-hidden="true">
        <figure className="hero-photo photo-left-one">
          <img src="/images/club-team.webp" alt="" />
          <figcaption>build together.</figcaption>
        </figure>
        <figure className="hero-photo photo-left-two">
          <img src="/images/club-hack.webp" alt="" />
          <figcaption>hello, builder!</figcaption>
        </figure>
        <figure className="hero-photo photo-left-three">
          <img src="/images/club-table.webp" alt="" />
          <figcaption>one more commit.</figcaption>
        </figure>

        {/* Tactile die-cut mascot & club stickers overlapping the photo fan like Hack Club */}
        <img
          className="hero-collage-pin hero-pin-left"
          src="/images/garuda-flag-logo.webp?v=40"
          alt=""
          draggable="false"
        />

        <figure className="hero-photo photo-right-one">
          <img src="/images/club-room.webp" alt="" />
          <figcaption>make cool stuff.</figcaption>
        </figure>
        <figure className="hero-photo photo-right-two">
          <img src="/images/club-hardware.webp" alt="" />
          <figcaption>your people.</figcaption>
        </figure>
        <figure className="hero-photo photo-right-three">
          <img src="/images/club-build.webp" alt="" />
          <figcaption>ship it together.</figcaption>
        </figure>

        <img
          className="hero-collage-pin hero-pin-right"
          src="/images/stickers/dev-duck.webp"
          alt=""
          draggable="false"
        />
      </div>

      <div className="hero-copy">
        <div className="hero-eyebrow"><i /> OPEN-FOR-ALL STUDENT TECH COMMUNITY</div>
        <h1 id="hero-title">Where <span>builders</span> <br />make cool stuff.</h1>
        <p className="hero-subtitle-clean">
          Notes, roadmaps, free certifications &amp; open-source student projects —{" "}
          <br className="desktop-break" />
          all in one community built for curious students everywhere.
        </p>

        {/* Hack Club-style tactile airmail postcard pass */}
        <div className="hero-airmail-card" role="region" aria-label="Join the Garuda Club community">
          <div className="airmail-top-row">
            <div className="airmail-origin">
              <strong>GARUDA CLUB HQ</strong>
              <span>OPEN BUILDER MOVEMENT · INDIA</span>
            </div>
            <div className="airmail-stamp" aria-hidden="true">
              <img src="/images/garuda-flag-logo.webp?v=40" alt="" draggable="false" />
              <small>FLOCK MAIL</small>
            </div>
          </div>

          <div className="airmail-to-lines">
            <span className="airmail-to-label">TO:</span>
            <div className="airmail-to-hand">
              <span>you, a curious builder</span>
              <span>any college, anywhere</span>
            </div>
          </div>

          <a
            href={WHATSAPP_COMMUNITY_URL}
            className="airmail-cta-pill"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Join Community</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="hero-stickers" aria-label="Draggable vibe coding stickers">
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

      <button
        className="sticker-reset"
        onClick={() => {
          setPositions({});
          setResetKey(k => k + 1);
        }}
        aria-label="Reset sticker positions"
      >
        ↺ reset
      </button>
      <a className="hero-scroll" href="#about"><span aria-hidden="true">↓</span> scroll for the good stuff</a>
    </section>
  );
}

function About({ shipCount, memberCount }) {
  return (
    <section className="about section section-plum sprue-backdrop" id="about">
      <div className="container">
        <div className="section-heading about-heading-right reveal">
          <div className="section-kicker"><span>01</span> / THE COMMUNITY</div>
          <h2>Imagine a place where <br />every student <span className="red-word">grows faster:</span></h2>
          <p>100% open for all students — learn from crisp handbooks, follow clear roadmaps, earn certifications, and ship real projects together.</p>
        </div>
        <div className="about-grid">
          <div className="about-art about-art-v47 reveal">
            <div className="about-paper about-tv-card">
              <span className="paper-kicker">CH 01 // BOOT SEQUENCE</span>
              <img
                src="/images/illustrations/hello-world-tv.webp"
                alt="Hand-drawn retro CRT television displaying hello, world! on its glowing terminal screen"
                loading="lazy"
              />
              <span className="paper-bottom">made of curiosity &amp; a little chaos.</span>
            </div>
            <div className="about-sticker about-sticker-v47">
              <span>START<br />SOMEWHERE.</span>
            </div>
            <div className="about-note about-note-v47">
              your first commit<br />is a big deal.<span aria-hidden="true">↗</span>
            </div>
          </div>
          <div className="about-copy reveal">
            <h3>We’re better <span>together.</span></h3>
            <p>We’re the students who would rather <strong>learn by building and sharing openly</strong> than gatekeep knowledge. Garuda Club brings together free study notes, structured tech roadmaps, certification guides, and a live student project showcase.</p>
            <p>Submit your GitHub repos, get upvoted by fellow builders, find collaborators across colleges, and level up step by step — no fancy résumé required.</p>
            <a className="text-link" href="#hub">Explore everything inside the hub <ArrowUpRight size={19} /></a>
            <div className="about-stats">
              <div>
                <strong>FREE</strong>
                <span>notes, certs &amp; guides.</span>
              </div>
              <div>
                <strong>{shipCount > 0 ? `${shipCount}+` : "LIVE"}</strong>
                <span>student builds docked.</span>
              </div>
              <div>
                <strong>{memberCount > 0 ? `${memberCount}+` : "OPEN"}</strong>
                <span>verified builder passes.</span>
              </div>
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
    highlight: "Python, C, HTML & CSS handbooks",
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
    highlight: "Every tech & career path",
    description:
      "mapped step-by-step for Full-Stack Web, AI, Cybersecurity, Linux, DSA, Cloud, Design, Open Source & Internships.",
    ctaLabel: "Preview All Roadmaps",
    route: "/roadmaps",
    icon: Compass,
    artwork: "/images/illustrations/roadmaps-hero-diorama-v56.webp?v=56",
    artW: 980,
    artH: 1045,
    artBg: "#1f1826",
    artContain: true,
  },
  {
    id: "cybersecurity",
    num: "04",
    badge: "LIVE · LINUX",
    badgeTone: "live",
    title: "CyberSec & Linux.",
    highlight: "Linux security field notes",
    description:
      "with copy-ready Bash commands, permissions, SUID, log hunting, SSH hardening & live browser CTF decoder labs.",
    ctaLabel: "Enter CyberSec Wing",
    route: "/cybersecurity",
    icon: ShieldCheck,
    artwork: "/images/illustrations/cyber-linux-card.webp?v=52",
    artW: 1280,
    artH: 714,
    artBg: "#111b20",
  },
  {
    id: "certifications",
    num: "05",
    badge: "LIVE · PY + CLAUDE",
    badgeTone: "live",
    title: "Free Certifications.",
    highlight: "HackIndia Python & Claude 101",
    description:
      "— earn official developer & AI fluency credentials with verified badges, PDF certificates, and GitHub proof.",
    ctaLabel: "Explore Skill Certifications",
    route: "/certifications",
    icon: Award,
    artwork: "/images/illustrations/cert-claude-101.webp?v=45",
    artW: 1040,
    artH: 637,
    artBg: "#1c171a",
  },
  {
    id: "members-wall",
    num: "06",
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
    num: "07",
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
  return (
    <section className="manifesto section-plum sprue-backdrop" id="manifesto">
      <div className="container">
        <div className="manifesto-heading reveal">
          <div>
            <div className="section-kicker"><span>03</span> / THE GARUDA WAY</div>
            <h2>A little less gatekeeping. <br />A lot more <span>making.</span></h2>
          </div>
          <img src="/images/illustrations/ghost.webp" alt="" loading="lazy" />
        </div>

        <div className="values values-v47">
          <article className="value-card-crimson reveal">
            <div className="value-card-top">
              <span className="value-number">01.</span>
              <code className="value-cmd-pill">$ git push origin v1</code>
            </div>
            <h3>Start small. <br />Ship anyway.</h3>
            <p>Real repos. Real impact. Your messy weekend prototype matters infinitely more than a perfect plan that stays in your head.</p>
          </article>

          <article className="value-card-amber reveal">
            <div className="value-card-top">
              <span className="value-number">02.</span>
              <code className="value-cmd-pill">#ask-anything</code>
            </div>
            <h3>Learn <br />out loud.</h3>
            <p>Ask the “silly” question. Share the bug that broke your build. Nobody here pretends to know everything — we figure it out together.</p>
          </article>

          <article className="value-card-teal reveal">
            <div className="value-card-top">
              <span className="value-number">03.</span>
              <code className="value-cmd-pill">2:15 AM squad</code>
            </div>
            <h3>Find your <br />kind of weird.</h3>
            <p>Squad over solo. Meet builders across colleges who’ll debug C pointers with you at midnight and hype your launch day.</p>
          </article>
        </div>

        <div className="manifesto-note">Ambitious by nature. Open by choice. <span aria-hidden="true">♥</span></div>
      </div>
    </section>
  );
}

function JoiningBentoSection({ onNavigate, onJoinFlock, shipCount, memberCount, totalUpvotes }) {
  return (
    <section className="joining-bento-section section" id="perks" aria-labelledby="perks-title">
      <div className="container">
        <div className="joining-bento-header reveal">
          <div className="section-kicker"><span>03B</span> / EVERYTHING THAT COMES WITH JOINING</div>
          <h2 id="perks-title">Not just a chat group — <br />your <span className="red-word">builder launchpad.</span></h2>
          <p>Every tool, handbook, certification track, and showcase below is 100% free and unlocked the second you hop in.</p>
        </div>

        {/* Wide Hack Club-style Community Bento Card with Floating White Stat Pills */}
        <div className="hc-bento-community reveal">
          <div className="hc-bento-photo-grid" aria-hidden="true">
            <img src="/images/club-room.webp" alt="" loading="lazy" />
            <img src="/images/club-team.webp" alt="" loading="lazy" />
            <img src="/images/club-build.webp" alt="" loading="lazy" />
            <img src="/images/club-table.webp" alt="" loading="lazy" />
          </div>

          <div className="hc-bento-community-copy">
            <div className="hc-bento-title-row">
              <span className="hc-bento-wa-icon" aria-hidden="true">
                <MessageCircle size={22} />
              </span>
              <h3>Our online community</h3>
            </div>
            <p>
              Hang out, collaborate, and build alongside curious student makers across colleges. Get unstuck when your code breaks, team up for hackathons, or drop your latest repo in discussion.
            </p>
            <p className="hc-bento-subcopy">
              Plus dedicated <strong>Garuda Updates</strong> drops for free developer certifications, open-source sprints, and peer showcases — zero spam.
            </p>
            <a
              className="button button-red hc-bento-cta"
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Join WhatsApp Community <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="hc-floating-stats" aria-label="Live Garuda Club highlights">
            <div className="hc-stat-pill">
              <span className="hc-stat-dot is-live" aria-hidden="true" />
              <strong>24/7</strong>
              <span>Active Builder Community</span>
            </div>
            <div className="hc-stat-pill">
              <span className="hc-stat-symbol" aria-hidden="true">#</span>
              <strong>{shipCount > 0 ? shipCount : "Live"}</strong>
              <span>Student Ships in Shipyard</span>
            </div>
            <div className="hc-stat-pill">
              <span className="hc-stat-symbol" aria-hidden="true">▲</span>
              <strong>{totalUpvotes > 0 ? `${totalUpvotes}+` : "Peer"}</strong>
              <span>Builder Upvotes &amp; Cheers</span>
            </div>
            <div className="hc-stat-pill">
              <span className="hc-stat-symbol" aria-hidden="true">✦</span>
              <strong>{memberCount > 0 ? `${memberCount}+` : "Open"}</strong>
              <span>Verified Member Passes</span>
            </div>
          </div>
        </div>

        {/* 2x2 Vibrant Editorial Program Cards with Custom Die-Cut Garuda Mascots */}
        <div className="hc-program-grid">
          <article className="hc-program-card theme-coral reveal">
            <div className="hc-program-body">
              <div className="hc-program-top">
                <span className="hc-program-logo-chip">⚓ THE SHIPYARD</span>
                <span className="hc-program-status-pill">
                  <i aria-hidden="true" /> LIVE · UPVOTE
                </span>
              </div>
              <h3 className="hc-program-title">Dock your GitHub builds.</h3>
              <p className="hc-program-lead">
                Ship any project, attach your source repo &amp; climb the live peer upvote board with fellow student builders.
              </p>
              <div className="hc-program-actions">
                <a
                  href="/shipyard"
                  className="hc-program-btn btn-cream"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/shipyard");
                  }}
                >
                  Launch a Ship →
                </a>
                <span className="hc-program-channel">Open to all stacks</span>
              </div>
            </div>
            <div className="hc-program-art-wrap" aria-hidden="true">
              <span className="hc-program-art-glow" />
              <img
                className="hc-program-mascot"
                src="/images/illustrations/perk-shipyard.webp?v=50"
                width="458"
                height="520"
                alt=""
                loading="lazy"
                draggable="false"
              />
            </div>
          </article>

          <article className="hc-program-card theme-paper-stamp reveal">
            <div className="hc-program-body">
              <div className="hc-program-top">
                <span className="hc-program-logo-chip chip-ink">📖 CLUB HANDBOOKS</span>
                <span className="hc-program-status-pill pill-ink">
                  <i aria-hidden="true" /> PY + C FREE
                </span>
              </div>
              <h3 className="hc-program-title">Master Python&nbsp;&amp;&nbsp;C.</h3>
              <p className="hc-program-lead">
                Go from absolute zero to memory pointers with plain-human notes, visual analogies &amp; runnable terminal labs.
              </p>
              <div className="hc-program-actions">
                <a
                  href="/notes"
                  className="hc-program-btn btn-dark"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/notes");
                  }}
                >
                  Read Handbooks →
                </a>
                <span className="hc-program-channel">2 full tracks live</span>
              </div>
            </div>
            <div className="hc-program-art-wrap" aria-hidden="true">
              <span className="hc-program-art-glow" />
              <img
                className="hc-program-mascot"
                src="/images/illustrations/perk-handbooks.webp?v=50"
                width="520"
                height="280"
                alt=""
                loading="lazy"
                draggable="false"
              />
            </div>
          </article>

          <article className="hc-program-card theme-navy reveal">
            <div className="hc-program-body">
              <div className="hc-program-top">
                <span className="hc-program-logo-chip chip-cyan">🎓 SKILL CERTIFICATIONS</span>
                <span className="hc-program-status-pill pill-cyan">
                  <i aria-hidden="true" /> 100% FREE
                </span>
              </div>
              <h3 className="hc-program-title">Earn official credentials.</h3>
              <p className="hc-program-lead">
                Complete HackIndia Python &amp; Anthropic Claude 101 tracks to unlock verified certificates &amp; LinkedIn badges.
              </p>
              <div className="hc-program-actions">
                <a
                  href="/certifications"
                  className="hc-program-btn btn-crimson"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/certifications");
                  }}
                >
                  Start Free Track →
                </a>
                <span className="hc-program-channel">2 official credentials</span>
              </div>
            </div>
            <div className="hc-program-art-wrap" aria-hidden="true">
              <span className="hc-program-art-glow" />
              <img
                className="hc-program-mascot"
                src="/images/illustrations/perk-certs.webp?v=50"
                width="520"
                height="422"
                alt=""
                loading="lazy"
                draggable="false"
              />
            </div>
          </article>

          <article className="hc-program-card theme-plum-gold reveal">
            <div className="hc-program-body">
              <div className="hc-program-top">
                <span className="hc-program-logo-chip chip-gold">🪪 COLLECTOR PASS</span>
                <span className="hc-program-status-pill pill-gold">
                  <i aria-hidden="true" /> ONGOING
                </span>
              </div>
              <h3 className="hc-program-title">Claim your builder&nbsp;ID.</h3>
              <p className="hc-program-lead">
                Mint your personalized Garuda lanyard pass with your college, course, GitHub &amp; LinkedIn on the live wall!
              </p>
              <div className="hc-program-actions">
                <a
                  href="/members#join"
                  className="hc-program-btn btn-gold"
                  onClick={e => {
                    e.preventDefault();
                    onJoinFlock();
                  }}
                >
                  Mint Your Pass →
                </a>
                <span className="hc-program-channel">Instant Firebase pass</span>
              </div>
            </div>
            <div className="hc-program-art-wrap" aria-hidden="true">
              <span className="hc-program-art-glow" />
              <img
                className="hc-program-mascot"
                src="/images/illustrations/perk-pass.webp?v=50"
                width="520"
                height="507"
                alt=""
                loading="lazy"
                draggable="false"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const teamMembers = [
  {
    id: "01",
    name: "Tanmay Tiwari",
    roleBadge: "CO-FOUNDER",
    subRole: "Co-Founder · OSS & Git",
    handle: "@Tanmay-Tiwaricyber",
    linkedin: "https://www.linkedin.com/in/tanmay-tiwari-a4a551235/",
    character: "/images/illustrations/founder-tanmay.webp?v=49",
    characterW: 271,
    characterH: 520,
    platform: "/images/illustrations/team-platform-crimson.webp?v=49",
    characterAlt: "Full-body standing cartoon illustration of Tanmay with a retro terminal monitor head, crimson hoodie, sticker-covered laptop, and Garuda eagle on his shoulder",
    about: "Co-founded Garuda Club so no student builder has to learn Git, Linux, open source, or real-world shipping alone.",
    quote: "“Ship your messy v1 — we’ll debug the rest together.”",
    tags: ["Open Source", "Git & Linux", "Community"],
    icon: Terminal,
    theme: "crimson",
  },
  {
    id: "02",
    name: "Aditya Verma",
    roleBadge: "CO-FOUNDER",
    subRole: "Co-Founder · Build Sprints",
    handle: "@Aditya-Verma",
    linkedin: "https://www.linkedin.com/in/aditya-verma-413383434/",
    character: "/images/illustrations/founder-aditya.webp?v=49",
    characterW: 361,
    characterH: 520,
    platform: "/images/illustrations/team-platform-amber.webp?v=49",
    characterAlt: "Full-body standing cartoon illustration of Aditya with an arcade screen head, GC bomber jacket, launching rocket, coffee mug, and friendly ghost buddy",
    about: "Co-founded Garuda Club to turn midnight “what ifs” into 48-hour hackathon sprints, working prototypes, and fearless builder squads.",
    quote: "“Give a small team a weekend and watch magic happen.”",
    tags: ["Hackathons", "48h Sprints", "Prototypes"],
    icon: Sparkles,
    theme: "amber",
  },
  {
    id: "03",
    name: "ShadowXg",
    roleBadge: "CYBERSECURITY LEAD",
    subRole: "Cybersecurity Lead · SecOps",
    handle: "@ShadowXg",
    linkedin: "https://www.linkedin.com/in/shadowxg/",
    character: "/images/illustrations/founder-mangal.webp?v=49",
    characterW: 316,
    characterH: 520,
    platform: "/images/illustrations/team-platform-emerald.webp?v=49",
    characterAlt: "Full-body standing cartoon illustration of ShadowXg with a dark cyber-shield monitor head, charcoal hoodie, golden microchip shield, security laptop, and cyber-goggles Garuda eagle",
    about: "Leads cybersecurity labs, CTF challenges, and ethical hacking sessions so Garuda builders ship resilient, secure-by-design projects.",
    quote: "“Think like an attacker — engineer like a defender.”",
    tags: ["Cybersecurity", "CTF & Pentest", "AppSec"],
    icon: ShieldCheck,
    theme: "emerald",
  },
  {
    id: "04",
    name: "Mayank Tiwari",
    roleBadge: "NETWORK ENGINEER",
    subRole: "Network Engineer · Infra & Routing",
    handle: "@Mayank-Tiwari",
    linkedin: "https://www.linkedin.com/in/mayank-tiwari-2b176b251/",
    character: "/images/illustrations/founder-mayank.webp?v=58",
    characterW: 314,
    characterH: 520,
    platform: "/images/illustrations/team-platform-cyan.webp?v=58",
    characterAlt: "Full-body standing cartoon illustration of Mayank Tiwari with a twin-antenna network topology monitor head, navy tech utility jacket, glowing cyan wireless router, RJ45/BGP laptop with coiled patch cables, and headset Garuda eagle",
    about: "Architects network topologies, routing & switching labs, packet-level diagnostics, and resilient infrastructure guides for Garuda builders.",
    quote: "“Every great system runs on clean packets and rock-solid links.”",
    tags: ["Networking", "TCP/IP & Routing", "Infra"],
    icon: Network,
    theme: "cyan",
  },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function TeamStandCard({ member, isActive, onSelect }) {
  const Icon = member.icon;

  return (
    <article
      className={`team-stand-card theme-${member.theme} ${isActive ? "is-active" : ""} reveal`}
      tabIndex={0}
      aria-label={`${member.name} — ${member.subRole}`}
      onClick={e => {
        if (e.target.closest("a")) return;
        onSelect(isActive ? null : member.id);
      }}
      onKeyDown={e => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("a")) return;
          e.preventDefault();
          onSelect(isActive ? null : member.id);
        }
      }}
    >
      {/* Top Floating Role Pill */}
      <div className="team-stand-top-pill">
        <span className="team-stand-num">#{member.id}</span>
        <span className="team-stand-role-badge">
          <Icon size={12} aria-hidden="true" />
          {member.roleBadge}
        </span>
      </div>

      {/* Individual Full-Body Standing Character on Hand-Drawn Stage Platform */}
      <div className="team-character-figure">
        <div className="team-character-aura" aria-hidden="true" />
        <img
          className="team-character-stand-img"
          src={member.character}
          width={member.characterW}
          height={member.characterH}
          alt={member.characterAlt}
          loading="lazy"
          draggable="false"
        />
        <img
          className="team-stage-platform-img"
          src={member.platform}
          width="456"
          height="195"
          alt=""
          aria-hidden="true"
          draggable="false"
        />
      </div>

      {/* Default Clean Plinth Nameplate (fades smoothly when hover dossier opens) */}
      <div className="team-stand-plinth">
        <h3>{member.name}<span>.</span></h3>
        <p className="team-stand-subrole">{member.subRole}</p>
        <span className="team-hover-cue" aria-hidden="true">
          ✦ Hover for details &amp; LinkedIn
        </span>
      </div>

      {/* Hover / Focus / Tap-Revealed Dossier Card */}
      <div className="team-hover-dossier" role="region" aria-label={`About ${member.name}`}>
        <span className="team-dossier-tape" aria-hidden="true" />

        <div className="team-dossier-head">
          <div>
            <h4>{member.name}<span>.</span></h4>
            <span className="team-dossier-role">{member.subRole}</span>
          </div>
          <code className="team-dossier-handle">{member.handle}</code>
        </div>

        <p className="team-dossier-bio">{member.about}</p>
        <blockquote className="team-dossier-quote">{member.quote}</blockquote>

        <div className="team-dossier-tags">
          {member.tags.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="team-dossier-foot">
          <a
            className="founder-linkedin-btn team-linkedin-cta"
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Connect with ${member.name} on LinkedIn`}
          >
            <span className="founder-in-badge" aria-hidden="true">
              <LinkedInIcon />
            </span>
            <span>Connect on LinkedIn</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

function People({ onNavigate }) {
  const [activeMemberId, setActiveMemberId] = useState(null);

  return (
    <section className="people team-lineup-section section section-plum sprue-backdrop" id="team">
      <span id="people" className="team-legacy-anchor" aria-hidden="true" />
      <div className="container">
        <div className="people-heading reveal">
          <div>
            <div className="section-kicker"><span>04</span> / THE TEAM</div>
            <h2>Meet the team <br />behind <span className="red-word">the bird.</span></h2>
          </div>
          <div className="people-handnote">hover any builder<br />to inspect!<span aria-hidden="true">↙</span></div>
        </div>

        <div className="team-stand-grid" onMouseLeave={() => setActiveMemberId(null)}>
          {teamMembers.map(member => (
            <TeamStandCard
              key={member.id}
              member={member}
              isActive={activeMemberId === member.id}
              onSelect={setActiveMemberId}
            />
          ))}
        </div>

        <div className="team-flock-strip reveal">
          <div className="team-flock-strip-left">
            <img
              className="team-flock-strip-art"
              src="/images/illustrations/flock-campfire.webp"
              alt=""
              loading="lazy"
            />
            <div>
              <h3>Your name could be <span>next on the wall.</span></h3>
              <p>Students across every college &amp; course are building together here — mint your free collector pass or hop into the community!</p>
            </div>
          </div>

          <div className="team-flock-strip-actions">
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
            <a
              className="button button-light"
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Community <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["Do I need coding experience to join?", "Nope! Curiosity is enough. Start with our beginner-friendly Python, C, HTML & CSS handbooks, ask questions freely, and learn step by step with fellow students."],
  ["Who can join Garuda Club?", "Garuda Club is 100% open for all students across any college, any course (B.Tech, BCA, MCA, B.Sc, Diploma, and beyond), and any year."],
  ["What can I find & do here?", "Free coding notes & handbooks, official HackIndia Python & Claude 101 certifications, the live Shipyard where you can dock your GitHub repo and collect peer upvotes, and collector member passes."],
  ["How do I dock a build or mint my member pass?", "Head to Shipyard to launch your build (name, stamp icon, details, tech stacks & GitHub link) live to Firebase, mint your pass on Members, and hop into our WhatsApp community!"],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq section section-berry" id="faq">
      <div className="container faq-grid">
        <div className="faq-heading reveal">
          <div className="section-kicker"><span>05</span> / GOOD QUESTIONS</div>
          <h2>Everything you <br />want to <span className="red-word">know.</span></h2>
          <p>No gatekeeping. Not even in the FAQ.</p>
          <img className="faq-doodle" src="/images/illustrations/ghost.webp" alt="" loading="lazy" />
        </div>
        <div className="faq-list reveal">
          {faqs.map(([question, answer], i) => (
            <article key={question} className={open === i ? "faq-item open" : "faq-item"}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`faq-${i}`}>
                {question}
                {open === i ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              <div id={`faq-${i}`} hidden={open !== i}>
                <p>{answer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section className="join sprue-backdrop-strong" id="join">
      <div className="container join-inner">
        <div className="join-copy reveal">
          <div className="section-kicker"><span>06</span> / YOUR NEXT CHAPTER</div>
          <h2>Got an idea? <br />Let’s give it <span>wings.</span></h2>
          <p>No experience required. Just curiosity.</p>
          <div className="join-actions">
            <a className="button button-light" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">
              Join Community <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
        <img className="join-mascot" src="/images/illustrations/wings-builders.webp" alt="" loading="lazy" />
        <div className="join-note">let’s make<br />something cool.<span aria-hidden="true">↙</span></div>
      </div>
    </section>
  );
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
                  href="/#team"
                  aria-label="Core Team and Flock"
                  title="Meet the Team"
                  onClick={e => {
                    e.preventDefault();
                    onSectionClick("team");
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
              <a href="/#perks" onClick={e => { e.preventDefault(); onSectionClick("perks"); }}>What You Get</a>
              <a href="/shipyard" onClick={e => { e.preventDefault(); onNavigate("/shipyard"); }}>The Shipyard</a>
              <a href="/members" onClick={e => { e.preventDefault(); onNavigate("/members"); }}>Members Directory</a>
              <a href="/#team" onClick={e => { e.preventDefault(); onSectionClick("team"); }}>Team</a>
              <a href="/#faq" onClick={e => { e.preventDefault(); onSectionClick("faq"); }}>Good Questions</a>
            </nav>

            <nav className="hc-footer-nav" aria-label="Builder resources">
              <h4>Learn &amp; Ship</h4>
              <a href="/notes" onClick={e => { e.preventDefault(); onNavigate("/notes"); }}>Club Notes Hub</a>
              <a href="/blog" onClick={e => { e.preventDefault(); onNavigate("/blog"); }}>Garuda Blog</a>
              <a href="/roadmaps" onClick={e => { e.preventDefault(); onNavigate("/roadmaps"); }}>Tech Roadmaps</a>
              <a href="/cybersecurity" onClick={e => { e.preventDefault(); onNavigate("/cybersecurity"); }}>CyberSec &amp; Linux Notes</a>
              <a href="/notes/sql" onClick={e => { e.preventDefault(); onNavigate("/notes/sql"); }}>SQL Handbook</a>
              <a href="/notes/javascript" onClick={e => { e.preventDefault(); onNavigate("/notes/javascript"); }}>JavaScript Handbook</a>
              <a href="/notes/css" onClick={e => { e.preventDefault(); onNavigate("/notes/css"); }}>CSS Handbook</a>
              <a href="/notes/html" onClick={e => { e.preventDefault(); onNavigate("/notes/html"); }}>HTML Handbook</a>
              <a href="/notes/python" onClick={e => { e.preventDefault(); onNavigate("/notes/python"); }}>Python Handbook</a>
              <a href="/notes/c" onClick={e => { e.preventDefault(); onNavigate("/notes/c"); }}>C Language Handbook</a>
              <a href="/shipyard" onClick={e => { e.preventDefault(); onNavigate("/shipyard"); }}>Launch &amp; Upvote Ships</a>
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
  const [liveStats, setLiveStats] = useState({ ships: 0, members: 0, interactions: 0 });

  useEffect(() => {
    document.documentElement.removeAttribute("data-theme");
    try {
      window.localStorage.removeItem("garuda-theme-v1");
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    let shipsArr = [];
    let membersArr = [];
    const recompute = () => {
      const shipVotes = shipsArr.reduce((acc, s) => acc + (Number(s.upvotes) || 0), 0);
      const memberCheers = membersArr.reduce((acc, m) => acc + (Number(m.cheers) || 0), 0);
      setLiveStats({
        ships: shipsArr.length,
        members: membersArr.length,
        interactions: shipVotes + memberCheers,
      });
    };
    const unsubShips = subscribeShipyard(
      list => {
        shipsArr = Array.isArray(list) ? list : [];
        recompute();
      },
      () => {}
    );
    const unsubMembers = subscribeMembers(
      list => {
        membersArr = Array.isArray(list) ? list : [];
        recompute();
      },
      () => {}
    );
    return () => {
      if (typeof unsubShips === "function") unsubShips();
      if (typeof unsubMembers === "function") unsubMembers();
    };
  }, []);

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
      "/": "Garuda Club — Open Student Tech Community (Notes, Roadmaps, CyberSec, Certifications & Shipyard)",
      "/notes": "Club Notes (Python, C, HTML, CSS, JavaScript & SQL) — Garuda Club",
      "/notes/sql": "SQL Notes: Beginner to Advanced — Garuda Club",
      "/notes/javascript": "JavaScript Notes: Beginner to Advanced — Garuda Club",
      "/notes/css": "CSS Notes: Basic to Advanced — Garuda Club",
      "/notes/html": "HTML Notes: Basic to Advanced — Garuda Club",
      "/notes/python": "Python Notes (Basic to Advanced) — Garuda Club",
      "/notes/c": "C Language Notes (Basic to Advanced) — Garuda Club",
      "/blog": "The Garuda Blog — Garuda Club",
      "/roadmaps": "Tech & Career Roadmaps (Coming Soon) — Garuda Club",
      "/cybersecurity": "Cybersecurity & Linux Notes Hub — Garuda Club",
      "/certifications": "Skill Certifications (HackIndia Python & Claude 101) — Garuda Club",
      "/shipyard": "The Shipyard — Launch & Upvote Student Builds · Garuda Club",
      "/members": "Members Wall — Collector Passes · Garuda Club",
      "/blog/how-to-choose-project-ideas": "How to Choose Project Ideas — Garuda Club",
      "/blog/linkedin-profile-setup": "LinkedIn Profile Setup for Students — Garuda Club",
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
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  const skipTarget =
    route === "/blog/how-to-choose-project-ideas"
      ? "#project-guide-top"
      : route === "/blog/linkedin-profile-setup"
      ? "#linkedin-guide-top"
      : route === "/blog"
      ? "#blog-top"
      : route === "/404"
      ? "#not-found-top"
      : route === "/members"
        ? "#members-top"
        : route === "/roadmaps"
          ? "#roadmaps-top"
          : route === "/cybersecurity"
            ? "#cybersecurity-top"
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
      {route === "/blog/how-to-choose-project-ideas" ? (
        <ProjectIdeasPage onNavigate={navigate} />
      ) : route === "/blog/linkedin-profile-setup" ? (
        <LinkedInGuidePage onNavigate={navigate} />
      ) : route === "/blog" ? (
        <BlogPage onNavigate={navigate} />
      ) : route === "/404" ? (
        <NotFoundPage attemptedPath={window.location.pathname} onNavigate={navigate} />
      ) : route === "/members" ? (
        <MembersPage onNavigate={navigate} openFormSignal={joinFormTick} />
      ) : route === "/roadmaps" ? (
        <RoadmapsPage onNavigate={navigate} />
      ) : route === "/cybersecurity" ? (
        <CybersecurityPage onNavigate={navigate} />
      ) : route === "/certifications" ? (
        <CertificationsPage onNavigate={navigate} />
      ) : route === "/shipyard" ? (
        <ShipyardPage onNavigate={navigate} />
      ) : route === "/notes" ? (
        <NotesHubPage onNavigate={navigate} />
      ) : route === "/notes/sql" ? (
        <TrackNotesPage trackKey="sql" onNavigate={navigate} initialTopic={topicAnchor} />
      ) : route === "/notes/javascript" ? (
        <TrackNotesPage trackKey="javascript" onNavigate={navigate} initialTopic={topicAnchor} />
      ) : route === "/notes/css" ? (
        <TrackNotesPage trackKey="css" onNavigate={navigate} initialTopic={topicAnchor} />
      ) : route === "/notes/html" ? (
        <TrackNotesPage trackKey="html" onNavigate={navigate} initialTopic={topicAnchor} />
      ) : route === "/notes/python" ? (
        <TrackNotesPage trackKey="python" onNavigate={navigate} initialTopic={topicAnchor} />
      ) : route === "/notes/c" ? (
        <TrackNotesPage trackKey="c" onNavigate={navigate} initialTopic={topicAnchor} />
      ) : (
        <main className="home-index">
          <Hero onNavigate={navigate} onJoinFlock={openMembershipForm} />
          <SectionDivider variant="hello" note="good things start with a hello." />
          <About shipCount={liveStats.ships} memberCount={liveStats.members} />
          <StudentHub onNavigate={navigate} />
          <SectionDivider variant="flight" note="one more commit!" />
          <Manifesto />
          <JoiningBentoSection
            onNavigate={navigate}
            onJoinFlock={openMembershipForm}
            shipCount={liveStats.ships}
            memberCount={liveStats.members}
            totalUpvotes={liveStats.interactions}
          />
          <SectionDivider variant="people" note="find your people." />
          <People onNavigate={navigate} />
          <FAQ />
          <SectionDivider variant="launch" note="ready for takeoff?" />
          <Join />
          <SectionDivider variant="footer" compact />
        </main>
      )}
      <Footer onNavigate={navigate} onSectionClick={goToHomeSection} />
      <Analytics />
      <SpeedInsights />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
