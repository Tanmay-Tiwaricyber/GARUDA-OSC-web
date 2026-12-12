import "./styles.css";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, ArrowUpRight, ArrowUp, Check, Copy, Download, Menu, Minus, Plus, X, GitBranch, Zap, Globe2, MapPin, Terminal, Sparkles } from "lucide-react";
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

function Header({ onJoin }) {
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
        <button className="button button-light header-join" onClick={onJoin}>Join the flock <ArrowUpRight size={17} /></button>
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
            <button onClick={() => { setOpen(false); onJoin(); }}>
              Get Flight Pass <ArrowUpRight size={19} />
            </button>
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
  return <section className="about section section-plum sprue-backdrop" id="about"><div className="container"><div className="section-heading about-heading-right reveal"><div className="section-kicker"><span>01</span> / THE CLUB</div><h2>Imagine a world where <br />you can <span className="red-word">build anything:</span></h2><p>Every sprint, lab, and open-source jam is student-run at MIPS Kanpur — open to every curious builder.</p></div><div className="about-grid"><div className="about-art reveal"><div className="about-paper"><span>hello, world!</span><img src="/images/illustrations/garuda-fly.webp" alt="Hand-drawn Garuda eagle riding a skateboard with a little coding buddy" loading="lazy" /><span className="paper-bottom">made of curiosity & a little chaos.</span></div><div className="about-sticker"><span>START<br />SOMEWHERE.</span></div><div className="about-note">your first commit<br />is a big deal.<span aria-hidden="true">↗</span></div></div><div className="about-copy reveal"><h3>We’re better <span>together.</span></h3><p>We’re the people who would rather <strong>ship than sit through another slide deck.</strong> Garuda Club is a student-run collective at MIPS Kanpur, turning curiosity into code and ideas into impact.</p><p>From your first pull request to your next hackathon, we learn out loud, build together, and take each other higher. No fancy résumé required.</p><a className="text-link" href="#people">Meet the humans behind the bird <ArrowUpRight size={19} /></a><div className="about-stats"><div><strong>02</strong><span>wings. one mission.</span></div><div><strong>03+</strong><span>global programs.</span></div><div><strong>100%</strong><span>student-run.</span></div></div></div></div></div></section>;
}

const wings = [
  { id: "source", title: "Open source", label: "MAKE YOUR FIRST PR.", image: "club-build", description: "Good code doesn’t live in a folder. Find your people and build something that outlives a semester.", points: ["Weekly open-source labs & merge days", "Git & GitHub bootcamps for beginners", "GSoC, GSSoC & Hacktoberfest mentorship", "First-PR issues & senior-led code reviews"], note: "small commits. big impact.", wing: "Open source", icon: GitBranch },
  { id: "hack", title: "Hackathons", label: "IDEA TO DEMO. LET’S GO.", image: "club-table", description: "Big ideas. Small deadlines. Turn a “what if” into a working demo with a squad that builds under pressure.", points: ["24 & 48-hour internal hack nights", "Team formation & idea validation sprints", "Pitch practice, demos & mock judging", "National squad prep, including SIH"], note: "sleep is optional. curiosity isn’t.", wing: "Hackathons", icon: Zap },
];

function Wings({ onJoin }) {
  const [open, setOpen] = useState({ source: false, hack: false });
  return <section className="wings section section-dark" id="wings"><div className="container"><div className="wings-top-row reveal"><div className="section-heading"><div className="section-kicker"><span>02</span> / PICK YOUR ALTITUDE</div><h2>Two wings. <br />One big <span className="red-word">adventure.</span></h2><p>Pick your wing. Or fly both. There’s more than one way to make an impact.</p></div><figure className="wings-illustration"><img src="/images/illustrations/wings-builders.webp" alt="Hand-drawn Garuda eagle high-fiving a coding ghost buddy beside a laptop, rocket, and soldering iron" loading="lazy" /><figcaption>ship hardware, code & wild ideas ↗</figcaption></figure></div><div className="wing-grid">{wings.map((wing, i) => <article className="wing-card reveal" key={wing.id}><div className="wing-photo"><img src={`/images/${wing.image}.webp`} alt={wing.id === "source" ? "Students collaborating around laptops" : "Students working together at a coding table"} loading="lazy" /><span className="wing-index">0{i + 1} /</span><span className="wing-photo-label"><wing.icon size={17} />{wing.label}</span></div><div className="wing-body"><h3>{wing.title}<span>.</span></h3><p className="wing-description">{wing.description}</p><button className="wing-toggle" onClick={() => setOpen({ ...open, [wing.id]: !open[wing.id] })} aria-expanded={open[wing.id]} aria-controls={`wing-${wing.id}`}>What we get up to {open[wing.id] ? <Minus size={20} /> : <Plus size={20} />}</button><div id={`wing-${wing.id}`} hidden={!open[wing.id]}><ul className="wing-points">{wing.points.map(point => <li key={point}><Check size={17} />{point}</li>)}</ul></div><div className="wing-bottom"><button className="text-link" onClick={() => onJoin(wing.wing)}>Join this wing <ArrowUpRight size={19} /></button><span>{wing.note}</span></div></div></article>)}</div><div className="program-chips"><span><GitBranch size={17} /> First PRs</span><span><Zap size={17} /> 24 & 48-hour build nights</span><span><Globe2 size={17} /> GSoC / GSSoC / Hacktoberfest</span></div></div></section>;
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
    name: "Tanmay Tiwari",
    role: "CO-FOUNDER · MIPS KANPUR",
    art: "/images/illustrations/terminal.webp",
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
    name: "Aditya Verma",
    role: "CO-FOUNDER · MIPS KANPUR",
    art: "/images/illustrations/garuda-fly.webp",
    bio: "Turns wild midnight “what ifs” into 48-hour hackathon sprints, working prototypes, and fearless builder squads.",
    quote: "“Give a small team a weekend and watch magic happen.”",
    tags: ["Hackathons", "Build Sprints", "Ship Fast"],
    stamp: "flock #002",
    icon: Sparkles,
    className: "founder-card-two",
  },
];

function People({ onJoin }) {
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
                <div className="founder-badge-row">
                  <div className="founder-art-chip" aria-hidden="true">
                    <img src={founder.art} alt="" loading="lazy" />
                  </div>
                  <div className="founder-title-wrap">
                    <h3>{founder.name}<span>.</span></h3>
                    <span className="founder-role">{founder.role}</span>
                  </div>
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
            <button className="button button-light" onClick={onJoin}>Get Flight Pass <ArrowUpRight size={19} /></button>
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
  ["How do I join?", "Hop into our WhatsApp community in one click, or create a personal flight pass here and meet us at MIPS Kanpur. This website preview saves your pass on your device; it does not submit an application."],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return <section className="faq section section-berry" id="faq"><div className="container faq-grid"><div className="faq-heading reveal"><div className="section-kicker"><span>05</span> / GOOD QUESTIONS</div><h2>Everything you <br />want to <span className="red-word">know.</span></h2><p>No gatekeeping. Not even in the FAQ.</p><img className="faq-doodle" src="/images/illustrations/ghost.webp" alt="" loading="lazy" /></div><div className="faq-list reveal">{faqs.map(([question, answer], i) => <article key={question} className={open === i ? "faq-item open" : "faq-item"}><button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`faq-${i}`}>{question}{open === i ? <Minus size={20} /> : <Plus size={20} />}</button><div id={`faq-${i}`} hidden={open !== i}><p>{answer}</p></div></article>)}</div></div></section>;
}

function Join({ onJoin }) {
  return <section className="join sprue-backdrop-strong" id="join"><div className="container join-inner"><div className="join-copy reveal"><div className="section-kicker"><span>06</span> / YOUR NEXT CHAPTER</div><h2>Got an idea? <br />Let’s give it <span>wings.</span></h2><p>No experience required. Just curiosity.</p><div className="join-actions"><a className="button button-light" href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">Join Community <ArrowUpRight size={20} /></a><button className="button button-outline-light" onClick={onJoin}>Get Flight Pass <ArrowUpRight size={19} /></button></div></div><img className="join-mascot" src="/images/illustrations/wings-builders.webp" alt="" loading="lazy" /><div className="join-note">let’s make<br />something cool.<span aria-hidden="true">↙</span></div></div></section>;
}

function Footer({ onJoin }) {
  const [copied, setCopied] = useState(false);
  async function share() { try { await navigator.clipboard.writeText(window.location.origin + window.location.pathname); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); } }
  return <footer className="footer" id="contact"><div className="container"><div className="footer-art-banner reveal"><div className="footer-art-copy"><span className="footer-art-kicker">LATE NIGHTS AT MIPS KANPUR</span><h3>Built with curiosity, warm chai, and <span>open source.</span></h3><p>Whether it’s your very first Git commit or a 48-hour hackathon prototype, you don’t have to build alone.</p><button className="button button-red" onClick={onJoin}>Grab your flight pass <ArrowUpRight size={18} /></button></div><figure className="footer-art-scene"><img src="/images/illustrations/footer-scene.webp" alt="Hand-drawn Garuda eagle in a red scarf coding late at night on a retro CRT computer with a little ghost buddy" loading="lazy" /><figcaption>still shipping at 2:00 AM ↝</figcaption></figure></div><div className="footer-top"><div className="footer-intro"><Brand footer /><p>Built in Kanpur. Open to the world.<br />For a more open tomorrow.</p><button className="footer-share" onClick={share}>{copied ? <Check size={17} /> : <Copy size={17} />}{copied ? "Link copied!" : "Share the flock"}</button></div><div className="footer-links"><span>EXPLORE</span>{navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}<ArrowUpRight size={15} /></a>)}<a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer">WhatsApp Community <ArrowUpRight size={15} /></a></div><div className="footer-links"><span>GO FURTHER</span><a href="https://summerofcode.withgoogle.com/" target="_blank" rel="noreferrer">Google Summer of Code <ArrowUpRight size={15} /></a><a href="https://gssoc.girlscript.tech/" target="_blank" rel="noreferrer">GirlScript Summer of Code <ArrowUpRight size={15} /></a><a href="https://hacktoberfest.com/" target="_blank" rel="noreferrer">Hacktoberfest <ArrowUpRight size={15} /></a></div><div className="footer-location"><span><MapPin size={17} /> FIND US</span><strong>MIPS Kanpur</strong><p>Maharana Institute of<br />Professional Studies<br />Kanpur, Uttar Pradesh, India.</p></div></div><div className="footer-big" aria-hidden="true">garuda<span>club.</span><img className="footer-crest" src="/images/garuda-logo.webp" alt="" loading="lazy" /></div><div className="footer-bottom"><span>© 2026 Garuda Club. All wings welcome.</span><span>RISE. FLY. CONTRIBUTE. COMPETE.</span><a href="#home">Back to top <ArrowUp size={16} /></a></div></div></footer>;
}

function downloadPass(data) {
  const safe = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="620" viewBox="0 0 1000 620"><rect width="1000" height="620" fill="#17171d"/><rect x="25" y="25" width="950" height="570" rx="20" fill="none" stroke="#ec3750" stroke-width="4" stroke-dasharray="8 8"/><path d="M52 60h160v75H52z" fill="#ec3750"/><text x="70" y="106" fill="#fffaf0" font-family="Georgia,serif" font-weight="bold" font-size="28">garuda club.</text><text x="65" y="230" fill="#fffaf0" font-family="Georgia,serif" font-weight="bold" font-size="68">Ready for takeoff.</text><text x="70" y="320" fill="#ec3750" font-family="Arial,sans-serif" font-weight="700" font-size="39">${safe(data.name)}</text><text x="70" y="375" fill="#fffaf0" font-family="Arial,sans-serif" font-size="23">${safe(data.wing)} / ${safe(data.year)}</text><text x="70" y="485" fill="#fffaf0" font-family="Arial,sans-serif" font-size="20">MIPS KANPUR — OPEN SOURCE. HACKATHONS. NO GATEKEEPING.</text><text x="70" y="535" fill="#b8b1ba" font-family="Arial,sans-serif" font-size="15">PERSONAL FLIGHT PASS — LOCAL PREVIEW, NOT AN OFFICIAL MEMBERSHIP.</text><path d="m824 100 17 52 53-18-36 41 34 31-53-5-7 54-24-46-50 24 28-47-39-34 54 2 23-54Z" fill="#ec3750" stroke="#fffaf0" stroke-width="4"/></svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })); const a = document.createElement("a"); a.href = url; a.download = "garuda-flight-pass.svg"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function JoinModal({ onClose, initialWing, initialEmail }) {
  const [form, setForm] = useState(() => { const base = { name: "", email: initialEmail || "", year: "", wing: initialWing || "Both wings" }; try { const stored = JSON.parse(localStorage.getItem("garuda-flight-pass") || "null"); if (stored && typeof stored === "object") return { ...base, ...stored, email: initialEmail || stored.email || base.email, wing: initialWing && initialWing !== "Both wings" ? initialWing : stored.wing || base.wing }; } catch {} return base; });
  const [done, setDone] = useState(false); const [saved, setSaved] = useState(false); const dialog = useRef(null); const first = useRef(null);
  useEffect(() => { const prev = document.activeElement; document.body.style.overflow = "hidden"; first.current?.focus(); const key = e => { if (e.key === "Escape") onClose(); if (e.key === "Tab") { const items = dialog.current?.querySelectorAll("button,input,select,a[href]"); if (!items?.length) return; if (e.shiftKey && document.activeElement === items[0]) { e.preventDefault(); items[items.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === items[items.length - 1]) { e.preventDefault(); items[0].focus(); } } }; document.addEventListener("keydown", key); return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", key); prev?.focus(); }; }, [onClose]);
  useEffect(() => { if (done) dialog.current?.querySelector(".form-submit")?.focus(); else first.current?.focus(); }, [done]);
  function submit(e) { e.preventDefault(); try { localStorage.setItem("garuda-flight-pass", JSON.stringify(form)); setSaved(true); } catch { setSaved(false); } setDone(true); }
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><div className="join-modal" role="dialog" aria-modal="true" aria-labelledby="join-title" ref={dialog}><button className="modal-close" onClick={onClose} aria-label="Close join form"><X size={22} /></button><img className="modal-crest" src="/images/garuda-logo.webp" alt="" />{!done ? <><div className="section-kicker"><span>HELLO!</span> / YOUR NEXT CHAPTER</div><h2 id="join-title">Find your <span>flock.</span></h2><p className="modal-intro">Create a personal flight pass. Meet us at MIPS Kanpur to complete your membership.</p><form onSubmit={submit}><div className="form-row"><label>Your name<input ref={first} name="name" autoComplete="name" placeholder="e.g. Aditi Sharma" value={form.name} onChange={update} maxLength={60} required /></label><label>Email address<input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={update} maxLength={120} required /></label></div><div className="form-row"><label>Year of study<select name="year" aria-label="Year of study" value={form.year} onChange={update} required><option value="">Select your year</option><option>First year</option><option>Second year</option><option>Third year</option><option>Fourth year</option><option>Other</option></select></label><label>Pick your wing<select name="wing" aria-label="Pick your wing" value={form.wing} onChange={update}><option>Both wings</option><option>Open source</option><option>Hackathons</option></select></label></div><button className="button button-red form-submit" type="submit">Create my flight pass <ArrowUpRight size={19} /></button><p className="form-note">This preview stays on your device. No application is sent.</p></form></> : <><div className="section-kicker"><span>FLIGHT PASS</span> / READY</div><h2 id="join-title">You’re in <span>good company.</span></h2><div className="flight-pass"><div><img className="pass-crest" src="/images/garuda-logo.webp" alt="" /><span>GARUDA CLUB<br /><small>MIPS KANPUR</small></span></div><strong>{form.name}</strong><span>{form.wing} / {form.year}</span><p>OPEN SOURCE. HACKATHONS. NO GATEKEEPING.</p></div><p className="modal-intro">{saved ? "Your flight pass is saved on this device." : "Your flight pass is ready to download."} Bring it to the club at MIPS Kanpur to meet the flock.</p><button className="button button-red form-submit" onClick={() => downloadPass(form)}>Download flight pass <Download size={19} /></button><button className="text-link edit-pass" onClick={() => setDone(false)}>Edit my details <ArrowRight size={17} /></button></>}</div></div>;
}

function App() {
  const [join, setJoin] = useState(null); const openJoin = (wing = "Both wings", email = "") => setJoin({ wing, email }); const closeJoin = useCallback(() => setJoin(null), []);
  useEffect(() => { if (!("IntersectionObserver" in window)) return; const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } }), { threshold: 0.12 }); document.querySelectorAll(".reveal").forEach(el => observer.observe(el)); return () => observer.disconnect(); }, []);
  return <><a className="skip-link" href="#about">Skip to content</a><Header onJoin={() => openJoin()} /><main><Hero /><SectionDivider variant="hello" note="good things start with a hello." /><About /><SectionDivider variant="build" note="small commits. big impact." /><Wings onJoin={openJoin} /><SectionDivider variant="flight" note="one more commit!" /><Manifesto /><SectionDivider variant="weird" note="weird is welcome here." compact /><Community /><SectionDivider variant="people" note="find your people." /><People onJoin={() => openJoin()} /><SectionDivider variant="questions" note="ask the silly question." compact /><FAQ /><SectionDivider variant="launch" note="ready for takeoff?" /><Join onJoin={() => openJoin()} /><SectionDivider variant="footer" compact /></main><Footer onJoin={() => openJoin()} />{join !== null && <JoinModal initialWing={join.wing} initialEmail={join.email} onClose={closeJoin} />}</>;
}

createRoot(document.getElementById("root")).render(<App />);
