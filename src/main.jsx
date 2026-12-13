import "./styles.css";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Check, Menu, Minus, Plus, X, GitBranch, Zap, Globe2, Terminal, Sparkles } from "lucide-react";
import SectionDivider from "./section-divider.jsx";

const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/JrNrBDp5DN992d0IkJh0jP";
const navigation = [["About", "about"], ["Our wings", "wings"], ["The flock", "people"], ["Contact", "contact"]];

function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? "footer-brand" : ""}`} href="#home" aria-label="Garuda Club home">
      <span className="brand-crest">
        <img src="/images/garuda-logo.webp" alt="" draggable="false" />
      </span>
      <span className="brand-wordmark">
        <strong>garuda</strong>
        <small>CLUB</small>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const escape = e => { if (e.key === "Escape") setOpen(false); };
    const resize = () => { if (window.innerWidth > 760) setOpen(false); };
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
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </nav>
        <a className="button button-light header-join" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join the flock <ArrowUpRight size={17} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <>
          <div className="mobile-nav-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
          <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
                <ArrowUpRight size={19} />
              </a>
            ))}
            <a className="mobile-whatsapp-link" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              Join Community <ArrowUpRight size={19} />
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

function Hero() {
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
        <div className="hero-eyebrow"><i /> MIPS KANPUR / OPEN SOURCE & HACKATHONS</div>
        <h1 id="hero-title">Where <span>builders</span> <br />make cool stuff.</h1>
        <p>Garuda Club is a student-run community at MIPS Kanpur.<br className="desktop-break" /> For people who love building things together.</p>
        <div className="hero-cta-wrap">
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
        </div>
        <span className="hero-note">All years. All branches. <strong>No experience required.</strong></span>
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
          <div className="section-kicker"><span>01</span> / THE CLUB</div>
          <h2>Imagine a world where <br />you can <span className="red-word">build anything:</span></h2>
          <p>Every sprint, lab, and open-source jam is student-run at MIPS Kanpur — open to every curious builder.</p>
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
            <p>We’re the people who would rather <strong>ship than sit through another slide deck.</strong> Garuda Club is a student-run collective at MIPS Kanpur, turning curiosity into code and ideas into impact.</p>
            <p>From your first pull request to your next hackathon, we learn out loud, build together, and take each other higher. No fancy résumé required.</p>
            <a className="text-link" href="#people">Meet the humans behind the bird <ArrowUpRight size={19} /></a>
            <div className="about-stats">
              <div><strong>02</strong><span>wings. one mission.</span></div>
              <div><strong>03+</strong><span>global programs.</span></div>
              <div><strong>100%</strong><span>student-run.</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const wings = [
  { id: "source", title: "Open source", label: "MAKE YOUR FIRST PR.", image: "club-build", description: "Good code doesn’t live in a folder. Find your people and build something that outlives a semester.", points: ["Weekly open-source labs & merge days", "Git & GitHub bootcamps for beginners", "GSoC, GSSoC & Hacktoberfest mentorship", "First-PR issues & senior-led code reviews"], note: "small commits. big impact.", wing: "Open source", icon: GitBranch },
  { id: "hack", title: "Hackathons", label: "IDEA TO DEMO. LET’S GO.", image: "club-table", description: "Big ideas. Small deadlines. Turn a “what if” into a working demo with a squad that builds under pressure.", points: ["24 & 48-hour internal hack nights", "Team formation & idea validation sprints", "Pitch practice, demos & mock judging", "National squad prep, including SIH"], note: "sleep is optional. curiosity isn’t.", wing: "Hackathons", icon: Zap },
];

function Wings() {
  const [open, setOpen] = useState({ source: false, hack: false });
  return <section className="wings section section-dark" id="wings"><div className="container"><div className="wings-top-row reveal"><div className="section-heading"><div className="section-kicker"><span>02</span> / PICK YOUR ALTITUDE</div><h2>Two wings. <br />One big <span className="red-word">adventure.</span></h2><p>Pick your wing. Or fly both. There’s more than one way to make an impact.</p></div><figure className="wings-illustration"><img src="/images/illustrations/wings-builders.webp" alt="Hand-drawn Garuda eagle high-fiving a coding ghost buddy beside a laptop, rocket, and soldering iron" loading="lazy" /><figcaption>ship hardware, code & wild ideas ↗</figcaption></figure></div><div className="wing-grid">{wings.map((wing, i) => <article className="wing-card reveal" key={wing.id}><div className="wing-photo"><img src={`/images/${wing.image}.webp`} alt={wing.id === "source" ? "Students collaborating around laptops" : "Students working together at a coding table"} loading="lazy" /><span className="wing-index">0{i + 1} /</span><span className="wing-photo-label"><wing.icon size={17} />{wing.label}</span></div><div className="wing-body"><h3>{wing.title}<span>.</span></h3><p className="wing-description">{wing.description}</p><button className="wing-toggle" onClick={() => setOpen({ ...open, [wing.id]: !open[wing.id] })} aria-expanded={open[wing.id]} aria-controls={`wing-${wing.id}`}>What we get up to {open[wing.id] ? <Minus size={20} /> : <Plus size={20} />}</button><div id={`wing-${wing.id}`} hidden={!open[wing.id]}><ul className="wing-points">{wing.points.map(point => <li key={point}><Check size={17} />{point}</li>)}</ul></div><div className="wing-bottom"><a className="text-link" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join this wing <ArrowUpRight size={19} /></a><span>{wing.note}</span></div></div></article>)}</div><div className="program-chips"><span><GitBranch size={17} /> First PRs</span><span><Zap size={17} /> 24 & 48-hour build nights</span><span><Globe2 size={17} /> GSoC / GSSoC / Hacktoberfest</span></div></div></section>;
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
    name: "Tanmay Tiwari",
    role: "CO-FOUNDER · MIPS KANPUR",
    character: "/images/illustrations/tv-founder.webp",
    characterAlt: "Hand-drawn illustration of a boy standing with arms crossed and a retro CRT TV head",
    bio: "Started Garuda Club so nobody at MIPS has to learn Git, open source, or real-world shipping alone.",
    quote: "“Ship your messy v1 — we’ll debug the rest together.”",
    tags: ["Open Source", "First PR Labs", "Community"],
    stamp: "flock #001",
    icon: Terminal,
    className: "founder-card-one",
  },
  {
    id: "02",
    initials: "AV",
    channel: "CH 02 · HACK NIGHTS",
    name: "Aditya Verma",
    role: "CO-FOUNDER · MIPS KANPUR",
    character: "/images/illustrations/tv-founder-alt.webp",
    characterAlt: "Hand-drawn illustration of a co-founder character standing with arms crossed and a retro CRT TV head",
    bio: "Turns wild midnight “what ifs” into 48-hour hackathon sprints, working prototypes, and fearless builder squads.",
    quote: "“Give a small team a weekend and watch magic happen.”",
    tags: ["Hackathons", "Build Sprints", "Ship Fast"],
    stamp: "flock #002",
    icon: Sparkles,
    className: "founder-card-two",
  },
];

function People() {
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
          {founders.map(founder => {
            const Icon = founder.icon;
            return (
              <article className={`founder-card ${founder.className} reveal`} key={founder.id}>
                <span className="founder-tape" aria-hidden="true" />
                <div className="founder-card-top">
                  <span className="founder-pass-id">
                    <Icon size={14} /> FOUNDER PASS // {founder.id}
                  </span>
                  <span className="founder-monogram" aria-hidden="true">{founder.initials}</span>
                </div>
                <div className="founder-character-stage">
                  <span className="founder-channel-pill">{founder.channel}</span>
                  <img
                    className="founder-character-img"
                    src={founder.character}
                    alt={founder.characterAlt}
                    loading="lazy"
                  />
                </div>
                <div className="founder-title-wrap">
                  <h3>{founder.name}<span>.</span></h3>
                  <span className="founder-role">{founder.role}</span>
                </div>
                <p className="founder-bio">{founder.bio}</p>
                <blockquote className="founder-quote">{founder.quote}</blockquote>
                <div className="founder-divider" aria-hidden="true" />
                <div className="founder-card-bottom">
                  <div className="founder-tags">
                    {founder.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                  <span className="founder-stamp">{founder.stamp}</span>
                </div>
              </article>
            );
          })}
          <div className="people-invite reveal">
            <img className="invite-illustration" src="/images/illustrations/flock-campfire.webp" alt="Hand-drawn Garuda and coding buddies gathered around a glowing red laptop with coffee mugs" loading="lazy" />
            <h3>Your name <br />could be <span>next.</span></h3>
            <p>Every flock starts with a few curious people. Pull up a chair at our next 2 AM build night.</p>
            <a className="button button-light" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join Community <ArrowUpRight size={19} /></a>
            <span className="invite-note">yes, you. <span aria-hidden="true">↖</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["Do I need coding experience?", "Nope. Curiosity is enough. We’ll help you start with Git, GitHub and your first pull request. All skill levels are welcome."],
  ["Who can join Garuda Club?", "Students from all years and all branches at MIPS Kanpur are welcome. Open source, hackathons, or both — pick what excites you."],
  ["What do we actually do?", "Open-source labs, merge days, Git bootcamps, 24 and 48-hour hack nights, team formation, pitch practice and mentorship for GSoC, GSSoC and Hacktoberfest."],
  ["How do I join?", "Hop into our WhatsApp community in one click and meet us at MIPS Kanpur. All years and all branches are welcome — no application needed."],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return <section className="faq section section-berry" id="faq"><div className="container faq-grid"><div className="faq-heading reveal"><div className="section-kicker"><span>05</span> / GOOD QUESTIONS</div><h2>Everything you <br />want to <span className="red-word">know.</span></h2><p>No gatekeeping. Not even in the FAQ.</p><img className="faq-doodle" src="/images/illustrations/ghost.webp" alt="" loading="lazy" /></div><div className="faq-list reveal">{faqs.map(([question, answer], i) => <article key={question} className={open === i ? "faq-item open" : "faq-item"}><button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`faq-${i}`}>{question}{open === i ? <Minus size={20} /> : <Plus size={20} />}</button><div id={`faq-${i}`} hidden={open !== i}><p>{answer}</p></div></article>)}</div></div></section>;
}

function Join() {
  return <section className="join sprue-backdrop-strong" id="join"><div className="container join-inner"><div className="join-copy reveal"><div className="section-kicker"><span>06</span> / YOUR NEXT CHAPTER</div><h2>Got an idea? <br />Let’s give it <span>wings.</span></h2><p>No experience required. Just curiosity.</p><div className="join-actions"><a className="button button-light" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join Community <ArrowUpRight size={20} /></a></div></div><img className="join-mascot" src="/images/illustrations/wings-builders.webp" alt="" loading="lazy" /><div className="join-note">let’s make<br />something cool.<span aria-hidden="true">↙</span></div></div></section>;
}

function Footer() {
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
              <a className="hc-footer-flag" href="#home" aria-label="Garuda Club home">
                <img className="hc-footer-crest" src="/images/garuda-logo.webp" alt="" draggable="false" />
                <span className="hc-flag-ribbon">GARUDA CLUB</span>
              </a>

              <p className="hc-footer-tagline">For builders, by builders.</p>
              <p className="hc-footer-subline">MIPS Kanpur · Open Source &amp; Hackathons</p>

              <div className="hc-footer-socials" aria-label="Community and social links">
                <a
                  href="https://github.com"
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
                <a href="#wings" aria-label="Hackathons and Programs" title="Our Wings">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
                    <rect x="3" y="5" width="18" height="14" rx="4" />
                  </svg>
                </a>
                <a href="#people" aria-label="Co-Founders and Flock" title="Meet the Flock">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 8.5H3.88V19h3.06V8.5ZM5.41 3.75a1.78 1.78 0 1 0 0 3.56 1.78 1.78 0 0 0 0-3.56ZM20.12 12.48c0-2.82-1.5-4.23-3.52-4.23-1.62 0-2.35.9-2.76 1.53V8.5h-3.05V19h3.05v-5.86c0-1.54.3-3.03 2.2-3.03 1.87 0 1.9 1.75 1.9 3.13V19h3.06v-6.52h-.88Z" />
                  </svg>
                </a>
              </div>
            </div>

            <nav className="hc-footer-nav" aria-label="Garuda Club footer navigation">
              <h4>Garuda Club</h4>
              <a href="#manifesto">Philosophy</a>
              <a href="#people">Our Team &amp; Flock</a>
              <a href="#about">The Club</a>
              <a href="#wings">Both Wings</a>
              <a href="#faq">Good Questions</a>
              <a href="#join">MIPS Kanpur</a>
            </nav>

            <nav className="hc-footer-nav" aria-label="Builder resources">
              <h4>Resources</h4>
              <a href="#wings">Programs</a>
              <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Community Events</a>
              <a href="#wings">Hackathons</a>
              <a href="#wings">Open Source Labs</a>
              <a href="https://summerofcode.withgoogle.com/" target="_blank" rel="noreferrer">Google Summer of Code</a>
              <a href="https://gssoc.girlscript.tech/" target="_blank" rel="noreferrer">GirlScript Summer of Code</a>
              <a href="https://hacktoberfest.com/" target="_blank" rel="noreferrer">Hacktoberfest</a>
              <button type="button" className="hc-footer-link-btn" onClick={share}>
                {copied ? "Link copied ✓" : "Share Club Link"}
              </button>
              <a href="#home">Back to Top ↑</a>
            </nav>
          </div>

          <div className="hc-footer-meta">
            <span>© 2026 Garuda Club · Maharana Institute of Professional Studies, Kanpur</span>
            <span>OPEN SOURCE · HACKATHONS · NO GATEKEEPING</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => { if (!("IntersectionObserver" in window)) return; const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } }), { threshold: 0.12 }); document.querySelectorAll(".reveal").forEach(el => observer.observe(el)); return () => observer.disconnect(); }, []);
  return <><a className="skip-link" href="#about">Skip to content</a><Header /><main><Hero /><SectionDivider variant="hello" note="good things start with a hello." /><About /><SectionDivider variant="build" note="small commits. big impact." /><Wings /><SectionDivider variant="flight" note="one more commit!" /><Manifesto /><SectionDivider variant="weird" note="weird is welcome here." compact /><Community /><SectionDivider variant="people" note="find your people." /><People /><SectionDivider variant="questions" note="ask the silly question." compact /><FAQ /><SectionDivider variant="launch" note="ready for takeoff?" /><Join /><SectionDivider variant="footer" compact /></main><Footer /></>;
}

createRoot(document.getElementById("root")).render(<App />);
