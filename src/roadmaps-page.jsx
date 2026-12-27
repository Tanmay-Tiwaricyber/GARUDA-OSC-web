import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Code2,
  Cpu,
  ShieldCheck,
  Terminal,
  Cloud,
  Smartphone,
  GitBranch,
  Palette,
  Briefcase,
  Sparkles,
  Clock,
  BookOpen,
  Award,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";

const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/JrNrBDp5DN992d0IkJh0jP";

const ROADMAP_CATEGORIES = [
  { id: "all", label: "All Paths (10)" },
  { id: "software", label: "Web, App & DSA" },
  { id: "ai", label: "AI, Python & Data" },
  { id: "cyber", label: "Cyber, Linux & Cloud" },
  { id: "other", label: "Design, OSS & Career" },
];

const ROADMAP_TRACKS = [
  {
    id: "fullstack-web",
    code: "PATH // 01",
    category: "software",
    accent: "crimson",
    icon: Code2,
    title: "Full-Stack Web Engineering",
    subtitle: "Frontend Craft · Backend APIs · Databases · Deployment",
    summary:
      "Go from blank HTML file to shipping full-stack React, Node/Express, PostgreSQL, authentication, and live production web apps.",
    milestones: ["HTML/CSS & Modern JS", "React & State", "REST APIs & SQL", "Auth & Cloud Deploy"],
    companionLabel: null,
    companionRoute: null,
  },
  {
    id: "ai-ml-genai",
    code: "PATH // 02",
    category: "ai",
    accent: "amber",
    icon: Sparkles,
    title: "Python, AI/ML & GenAI Agents",
    subtitle: "Python Core · Data Stack · Deep Learning · LLMs & RAG",
    summary:
      "Master Python foundations, NumPy/Pandas, machine learning intuition, prompt engineering, RAG pipelines, and AI tool building.",
    milestones: ["Python Fluency", "Data & ML Basics", "LLMs & Prompt Craft", "RAG & AI Agents"],
    companionLabel: "Python Notes Live →",
    companionRoute: "/notes/python",
  },
  {
    id: "cybersecurity",
    code: "PATH // 03",
    category: "cyber",
    accent: "emerald",
    icon: ShieldCheck,
    title: "Cybersecurity, Pentesting & SecOps",
    subtitle: "Linux Shell · Networking · Web AppSec · CTF & Defense",
    summary:
      "Build real defender & ethical-hacker fundamentals: Linux command line, TCP/IP, OWASP Top 10, recon workflows, and system hardening.",
    milestones: ["Linux & Bash Mastery", "TCP/IP & Recon", "OWASP Web Security", "CTF Labs & Hardening"],
    companionLabel: "Linux Cyber Notes Live →",
    companionRoute: "/cybersecurity",
  },
  {
    id: "dsa-cp",
    code: "PATH // 04",
    category: "software",
    accent: "violet",
    icon: Cpu,
    title: "DSA & Problem-Solving Mastery",
    subtitle: "Big-O Intuition · Core Patterns · Graphs & DP · Interviews",
    summary:
      "Stop memorizing 500 random problems — learn pattern recognition across sliding windows, trees, graphs, recursion, and dynamic programming.",
    milestones: ["Arrays & Hashing", "Trees, Heaps & Tries", "Graphs & Shortest Path", "Dynamic Programming"],
    companionLabel: "C & Python Handbooks →",
    companionRoute: "/notes",
  },
  {
    id: "systems-c-linux",
    code: "PATH // 05",
    category: "cyber",
    accent: "cyan",
    icon: Terminal,
    title: "Systems Programming, C & OS Internals",
    subtitle: "Memory Layout · Pointers · Processes · Compilers & Kernel",
    summary:
      "Understand what happens beneath high-level frameworks: stack vs heap, pointers, structs, system calls, threads, and Linux internals.",
    milestones: ["C Syntax & Memory", "Pointers & Structs", "Processes & Threads", "Sockets & Syscalls"],
    companionLabel: "C Handbook Live →",
    companionRoute: "/notes/c",
  },
  {
    id: "cloud-devops",
    code: "PATH // 06",
    category: "cyber",
    accent: "amber",
    icon: Cloud,
    title: "Cloud, Docker & DevOps Pipelines",
    subtitle: "Linux Servers · Containers · GitHub Actions · AWS/Cloud",
    summary:
      "Package, automate, monitor, and scale real applications using Docker containers, CI/CD workflows, Nginx reverse proxies, and cloud infra.",
    milestones: ["Linux & Networking", "Docker & Compose", "CI/CD Automation", "Cloud & Monitoring"],
    companionLabel: null,
    companionRoute: null,
  },
  {
    id: "mobile-apps",
    code: "PATH // 07",
    category: "software",
    accent: "crimson",
    icon: Smartphone,
    title: "Mobile & Cross-Platform App Dev",
    subtitle: "React Native · Flutter · Offline Storage · Play/App Store",
    summary:
      "Design smooth touch-first mobile experiences, integrate native device APIs, push notifications, and publish real apps.",
    milestones: ["Mobile UI & Nav", "State & APIs", "Native Device Hooks", "Release & Store Polish"],
    companionLabel: null,
    companionRoute: null,
  },
  {
    id: "open-source-gsoc",
    code: "PATH // 08",
    category: "other",
    accent: "emerald",
    icon: GitBranch,
    title: "Open Source, Git & GSoC / LFX Prep",
    subtitle: "Git Workflows · Good First Issues · Proposals · Maintainers",
    summary:
      "Navigate large codebases confidently, submit clean pull requests, communicate with maintainers, and prepare for global OSS fellowships.",
    milestones: ["Git & Branching", "Reading Big Repos", "Clean PRs & Reviews", "GSoC / LFX Proposals"],
    companionLabel: "Browse Shipyard Repos →",
    companionRoute: "/shipyard",
  },
  {
    id: "ui-ux-product",
    code: "PATH // 09",
    category: "other",
    accent: "violet",
    icon: Palette,
    title: "UI/UX Design, Figma & Product Craft",
    subtitle: "Visual Hierarchy · Design Systems · Prototyping · Case Studies",
    summary:
      "For designers & developer-designers: typography, color contrast, component systems, interactive Figma prototypes, and portfolio storytelling.",
    milestones: ["Layout & Typography", "Figma Auto-Layout", "Design Systems", "UX Case Studies"],
    companionLabel: null,
    companionRoute: null,
  },
  {
    id: "career-hackathons",
    code: "PATH // 10",
    category: "other",
    accent: "cyan",
    icon: Briefcase,
    title: "Internships, Resume & Hackathon Playbook",
    subtitle: "Proof-of-Work · Cold Outreach · 48h Sprints · Tech Interviews",
    summary:
      "Everything beyond syntax: building a recruiter-ready GitHub, winning 48-hour hackathons, writing crisp resumes, and landing internships.",
    milestones: ["Proof-of-Work GitHub", "48h Hackathon Strategy", "Resume & LinkedIn", "Cold Emails & Interviews"],
    companionLabel: "Free Certifications →",
    companionRoute: "/certifications",
  },
];

export function RoadmapsPage({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleTracks =
    activeCategory === "all"
      ? ROADMAP_TRACKS
      : ROADMAP_TRACKS.filter(track => track.category === activeCategory);

  return (
    <main className="rm-page" id="roadmaps-top">
      {/* ================= SCENIC CROSSROADS HERO ================= */}
      <section className="rm-hero sprue-backdrop">
        <div className="container">
          <div className="cert-hero-topbar">
            <a
              href="/"
              className="cert-back-pill"
              onClick={e => {
                e.preventDefault();
                onNavigate("/");
              }}
            >
              <ArrowLeft size={15} />
              <span>Back to Garuda Club Home</span>
            </a>
            <div className="rm-soon-top-pill">
              <Clock size={13} aria-hidden="true" />
              <span>INTERACTIVE NODE MAPS · COMING SOON</span>
            </div>
          </div>

          <div className="rm-hero-grid">
            <div className="rm-hero-copy">
              <div className="cert-eyebrow">
                <span className="cert-eyebrow-line" aria-hidden="true" />
                <span>GARUDA CLUB · ALL-IN-ONE ROADMAP COMPASS</span>
              </div>

              <h1>
                Too many directions? <br />
                Every path, <span className="red-word">starts here.</span>
              </h1>

              <p className="rm-hero-sub">
                Start learning with our <strong>30-day Data Science roadmap</strong>, or preview upcoming
                paths in <strong>Web, AI, Cybersecurity, Linux, DSA, Cloud, Design</strong> and more.
                Our interactive checkpoint maps are still being crafted.
              </p>

              <div className="rm-coming-soon-banner" role="status">
                <div className="rm-cs-badge">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>COMING SOON</span>
                </div>
                <p>
                  Our 30-day Data Science path is live! Full interactive checkpoint trees for the other tracks are under active build. Preview all{" "}
                  <strong>10 upcoming tracks</strong> below — or start our live handbooks right away!
                </p>
              </div>

              <div className="rm-hero-actions">
                <a
                  href="#roadmap-catalog"
                  className="button button-red"
                  onClick={e => {
                    e.preventDefault();
                    document.getElementById("roadmap-catalog")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span>Preview All 10 Roadmaps</span>
                  <Compass size={17} />
                </a>

                <a
                  href="/cybersecurity"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/cybersecurity");
                  }}
                >
                  <span>Explore Cyber &amp; Linux Notes</span>
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            {/* Creative Floating Sky-Island Crossroads Diorama */}
            <figure className="rm-hero-diorama-stage">
              <div className="rm-diorama-aura" aria-hidden="true" />

              <div className="rm-float-chip rm-chip-top" aria-hidden="true">
                <Sparkles size={13} />
                <span>10 TRACKS · COMING SOON</span>
              </div>

              <img
                className="rm-hero-diorama-img"
                src="/images/illustrations/roadmaps-hero-diorama-v56.webp?v=56"
                width="980"
                height="1045"
                alt="Floating twilight sky-island crossroads showing the cartoon Garuda eagle in a red scarf and backpack reading a glowing treasure map beside a wooden signpost for Web, AI, Cyber, Linux, DSA, and Cloud while a ghost buddy looks through a brass telescope toward a glowing lighthouse"
                draggable="false"
              />

              <div className="rm-float-chip rm-chip-bottom" aria-hidden="true">
                <Compass size={14} />
                <span>Zero-Fluff Step-by-Step Trees</span>
              </div>

              <figcaption className="rm-diorama-handnote">
                “wait… web, ai, cyber or dsa first?!” — mapping every step! ↗
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="ds-feature section" aria-label="Available roadmap">
        <div className="container">
          <div className="ds-feature-intro"><div className="section-kicker"><span>✦</span> / READY TO EXPLORE</div><h2>Pick a path and <span className="red-word">get started.</span></h2><p>Our first learning path is ready for you. More roadmaps are on the way!</p></div>
          <article className="note-track-card note-track-featured ds-roadmap-card">
            <span className="founder-tape" aria-hidden="true" />
            <div className="note-editorial-topline"><span>GARUDA CLUB / LEARNING ROADMAP</span><span>✦ &nbsp; VOL. 01</span></div>
            <div className="note-card-header"><span className="note-track-badge"><Sparkles size={13} /> LIVE ROADMAP</span><span className="note-level-pill">BEGINNER FRIENDLY</span></div>
            <a className="ds-card-cover" href="/roadmaps/data-science" onClick={e => { e.preventDefault(); onNavigate("/roadmaps/data-science"); }} aria-label="Open 30 Days of Data Science roadmap"><span className="ds-card-cover-label">YOUR 30-DAY FIELD GUIDE <br/><strong>DATA<br/>SCIENCE<span>.</span></strong><small>LEARN · PRACTICE · BUILD</small></span><img src="/images/illustrations/data-science-hero-v104.webp" alt="Cartoon Garuda exploring data science" /></a>
            <div className="ds-card-title"><span>✦ 30-DAY LEARNING PATH</span><h3>30 Days of Data Science<span>.</span></h3><p>From Python basics to your first data project—learn at your own pace, one day at a time.</p></div>
            <div className="ds-card-chips"><span>30 CHAPTERS</span><span>PYTHON FIRST</span><span>FINAL PROJECT</span></div>
            <a href="/roadmaps/data-science" className="button button-red ds-card-button" onClick={e => { e.preventDefault(); onNavigate("/roadmaps/data-science"); }}>Explore roadmap <ArrowUpRight size={17} /></a>
          </article>
        </div>
      </section>

      <SectionDivider variant="roadmap-trail" note="one milestone at a time!" />

      {/* ================= ROADMAP CATALOG PREVIEW ================= */}
      <section className="rm-catalog-section section section-dark" id="roadmap-catalog">
        <div className="container">
          <div className="rm-catalog-head rm-catalog-head-doodle">
            <div className="rm-catalog-head-left">
              <div className="section-kicker"><span>01</span> / TECH &amp; BEYOND DIRECTORY</div>
              <h2>Every domain on our <span className="red-word">radar.</span></h2>
              <p>
                From core coding &amp; cybersecurity to design, open-source fellowships, and career prep —
                preview the exact milestone stages arriving in each roadmap.
              </p>

              <div className="rm-filter-pills" role="tablist" aria-label="Filter roadmap domains">
                {ROADMAP_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat.id}
                    className={`rm-filter-btn ${activeCategory === cat.id ? "is-active" : ""}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <figure className="rm-doodle-vignette" aria-hidden="true">
              <img
                src="/images/illustrations/doodle-rm-signpost.webp?v=53"
                width="520"
                height="611"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <figcaption>pick one track &amp; go deep ↙</figcaption>
            </figure>
          </div>

          <div className="rm-tracks-grid">
            {visibleTracks.map(track => {
              const TrackIcon = track.icon;
              return (
                <article key={track.id} className={`rm-track-card accent-${track.accent}`}>
                  <div className="rm-track-top">
                    <span className="rm-track-code">
                      <TrackIcon size={13} aria-hidden="true" />
                      {track.code}
                    </span>
                    <span className="rm-track-soon-pill">
                      <i aria-hidden="true" /> COMING SOON
                    </span>
                  </div>

                  <h3>{track.title}</h3>
                  <span className="rm-track-sub">{track.subtitle}</span>
                  <p>{track.summary}</p>

                  <div className="rm-milestone-trail" aria-label="Planned roadmap stages">
                    {track.milestones.map((step, i) => (
                      <span key={step} className="rm-milestone-chip">
                        <b>0{i + 1}</b> {step}
                      </span>
                    ))}
                  </div>

                  <div className="rm-track-foot">
                    {track.companionRoute ? (
                      <a
                        href={track.companionRoute}
                        className="rm-companion-link"
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(track.companionRoute);
                        }}
                      >
                        <span>{track.companionLabel}</span>
                      </a>
                    ) : (
                      <span className="rm-curating-note">Blueprint in review · Dropping soon</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Live Resources Callout Strip with Paper-Plane Roadmap Doodle */}
          <div className="rm-live-now-callout rm-callout-with-doodle">
            <img
              className="rm-callout-doodle-art"
              src="/images/illustrations/doodle-rm-rocket.webp?v=53"
              width="560"
              height="403"
              alt=""
              aria-hidden="true"
              loading="lazy"
              draggable="false"
            />
            <div className="rm-callout-body">
              <div className="rm-live-now-copy">
                <span className="rm-live-kicker">DON’T WAIT TO START BUILDING</span>
                <h3>While interactive roadmaps cook, start with our <span>live handbooks &amp; certs!</span></h3>
                <p>
                  Jump straight into Python, C, Linux for Cybersecurity, or earn official free credentials today.
                </p>
              </div>
              <div className="rm-live-now-actions">
                <a
                  href="/notes"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/notes");
                  }}
                >
                  <BookOpen size={17} /> Club Notes
                </a>
                <a
                  href="/cybersecurity"
                  className="button button-red"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/cybersecurity");
                  }}
                >
                  <ShieldCheck size={17} /> Cyber &amp; Linux Hub
                </a>
                <a
                  href="/certifications"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/certifications");
                  }}
                >
                  <Award size={17} /> Free Certifications
                </a>
                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-light"
                >
                  Suggest a Roadmap <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
