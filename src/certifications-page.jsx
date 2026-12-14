import React from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  ExternalLink,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";

const HACKINDIA_PYTHON_URL = "https://hackindia.org/skills/write-a-runnable-python-tool";
const HACKINDIA_LESSON_1_URL = "https://hackindia.org/skills/write-a-runnable-python-tool/1";

const CLAUDE_101_URL = "https://academy.claude.com/courses/claude-101";
const CLAUDE_101_LESSON_1_URL = "https://academy.claude.com/courses/claude-101/what-is-claude";

const UPCOMING_CERT_TRACKS = [
  {
    id: "git-github",
    code: "CERT // 03",
    title: "Git & Recruiter-Ready GitHub",
    provider: "Curated Guide · Coming Soon",
    summary:
      "Clean commit history, branching workflows, pull requests, and README craft that recruiters can scan in seconds.",
    sticker: "/images/stickers/git.webp",
  },
  {
    id: "c-systems",
    code: "CERT // 04",
    title: "C Programming & Memory Foundations",
    provider: "Curated Guide · Coming Soon",
    summary:
      "Pointers, structs, stack vs heap, and terminal debugging challenges paired with our C Language Handbook.",
    sticker: "/images/stickers/c.webp",
  },
  {
    id: "fullstack-web",
    code: "CERT // 05",
    title: "REST APIs & Full-Stack Web Craft",
    provider: "Curated Guide · Coming Soon",
    summary:
      "API design, authentication, structured JSON payloads, and deploying production-ready student web projects.",
    sticker: "/images/stickers/dev-machine.webp",
  },
];

export function CertificationsPage({ onNavigate }) {
  const scrollToLiveCerts = e => {
    e.preventDefault();
    const el = document.getElementById("live-certifications");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="cert-page" id="certifications-top">
      {/* ================= HERO ================= */}
      <section className="cert-hero sprue-backdrop">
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
            <div className="cert-live-pill">
              <i aria-hidden="true" />
              <span>SKILL CREDENTIALS · 100% FREE &amp; VERIFIED</span>
            </div>
          </div>

          <div className="cert-hero-grid">
            <div className="cert-hero-copy">
              <div className="cert-eyebrow">
                <span className="cert-eyebrow-line" aria-hidden="true" />
                <span>GARUDA CLUB · SKILL CERTIFICATION VAULT</span>
              </div>

              <h1>
                Learn it. Build it. <br />
                <span>Get certified.</span>
              </h1>

              <p className="cert-hero-lead">
                Zero paywalled participation PDFs. Earn official, industry-recognized credentials in
                Python &amp; AI — from HackIndia’s repo-verified Python CLI certification to
                Anthropic’s official Claude 101 badge on Claude Academy.
              </p>

              <div className="cert-hero-actions">
                <a
                  href="#live-certifications"
                  className="button button-red cert-primary-cta"
                  onClick={scrollToLiveCerts}
                >
                  <Award size={19} />
                  <span>Explore Live Certifications</span>
                </a>
                <a
                  href="/notes"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/notes");
                  }}
                >
                  <BookOpen size={17} />
                  <span>Prep with Club Notes</span>
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="cert-hero-metrics" aria-label="Skill certification highlights">
                <div>
                  <strong>02</strong>
                  <span>LIVE OFFICIAL TRACKS</span>
                </div>
                <div>
                  <strong>₹0</strong>
                  <span>100% FREE CREDENTIALS</span>
                </div>
                <div>
                  <strong>PY + AI</strong>
                  <span>HACKINDIA &amp; CLAUDE</span>
                </div>
                <div>
                  <strong>PROVED</strong>
                  <span>VERIFIED BADGES &amp; LINKS</span>
                </div>
              </div>
            </div>

            <div className="cert-hero-stage">
              <figure className="cert-hero-figure">
                <img
                  src="/images/illustrations/cert-hero-eagle.webp?v=43"
                  width="960"
                  height="669"
                  alt="Cartoon Garuda eagle in graduation cap holding a verified skill certificate beside a friendly Python snake and cheering ghost buddies"
                  draggable="false"
                />
                <figcaption className="cert-hero-handnote">
                  real skills → real projects → verified credentials! <span>✦</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="build" note="skip the fluff — earn real proof." compact />

      {/* ================= 01: LIVE OFFICIAL CERTIFICATIONS ================= */}
      <section className="cert-featured-section section-dark" id="live-certifications">
        <div className="container">
          <div className="cert-section-head">
            <div className="section-kicker">
              <span>01</span> / LIVE OFFICIAL CREDENTIALS
            </div>
            <h2>
              Verified certifications <span>open right now.</span>
            </h2>
            <p>
              Handpicked free credentials from <strong>HackIndia</strong> and{" "}
              <strong>Claude Academy (Anthropic)</strong> — complete practical lessons, pass the
              skill quiz, and showcase verified proof on your LinkedIn &amp; GitHub profile.
            </p>
          </div>

          <div className="cert-tickets-stack">
            {/* ---------- CREDENTIAL 01: HACKINDIA PYTHON ---------- */}
            <article className="cert-flagship-ticket" id="hackindia-python">
              <div className="cert-ticket-ribbon">
                <div className="cert-ticket-ribbon-left">
                  <span className="cert-partner-chip">01 · HACKINDIA OFFICIAL SKILL</span>
                  <span className="cert-meta-chip">FOUNDATION LEVEL</span>
                  <span className="cert-meta-chip">8 LESSONS · ~35 MIN</span>
                </div>
                <span className="cert-free-stamp">100% FREE · +180 XP</span>
              </div>

              <div className="cert-ticket-body">
                <div className="cert-ticket-visual-col">
                  <div className="cert-art-frame">
                    <img
                      src="/images/illustrations/cert-hackindia-python.webp?v=43"
                      width="1040"
                      height="647"
                      alt="Cartoon Garuda eagle in round glasses coding a Python CLI tool at a desk with a Python snake holding a Verified Skill medal"
                      loading="lazy"
                      draggable="false"
                    />
                    <div className="cert-art-floating-tag">
                      <Terminal size={14} />
                      <span>python3 cli_tool.py --verify</span>
                    </div>
                  </div>
                </div>

                <div className="cert-ticket-info-col">
                  <div className="cert-track-code">
                    <Code2 size={16} />
                    <span>HACKINDIA // PYTHON SKILL CERTIFICATION</span>
                  </div>

                  <h3>
                    Write a runnable Python tool <span>from scratch.</span>
                  </h3>

                  <p className="cert-track-desc">
                    Build a practical Python command-line tool for AI-adjacent workflows — handling
                    structured data, virtual environments, JSON files, live APIs, and clean
                    packaging so anyone can clone and run your code from GitHub to unlock your
                    official certificate and verified badge.
                  </p>

                  <div className="cert-skill-tags-wrap" aria-label="Python skills covered">
                    <span>Python 3 Data Structures</span>
                    <span>Comprehensions</span>
                    <span>Functions &amp; Modules</span>
                    <span>venv &amp; Packaging</span>
                    <span>File I/O &amp; JSON</span>
                    <span>HTTP &amp; REST APIs</span>
                    <span>CLI Arguments</span>
                    <span>Public GitHub Repo</span>
                  </div>

                  <div className="cert-ticket-cta-box">
                    <div className="cert-cta-buttons">
                      <a
                        href={HACKINDIA_PYTHON_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button-red cert-launch-btn"
                      >
                        <span>Start Python Certification on HackIndia</span>
                        <ExternalLink size={17} />
                      </a>
                      <a
                        href={HACKINDIA_LESSON_1_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button-light"
                      >
                        <span>Jump to Lesson 01</span>
                        <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* ---------- CREDENTIAL 02: CLAUDE 101 BY CLAUDE ACADEMY ---------- */}
            <article className="cert-flagship-ticket cert-ticket-claude" id="claude-101">
              <div className="cert-ticket-ribbon cert-ribbon-claude">
                <div className="cert-ticket-ribbon-left">
                  <span className="cert-partner-chip cert-chip-claude">
                    02 · CLAUDE ACADEMY OFFICIAL
                  </span>
                  <span className="cert-meta-chip">13 LESSONS · ~2.5 HR</span>
                  <span className="cert-meta-chip">1 QUIZ · COMPLETION BADGE</span>
                </div>
                <span className="cert-free-stamp">100% FREE · LINKEDIN VERIFIED</span>
              </div>

              <div className="cert-ticket-body">
                <div className="cert-ticket-visual-col">
                  <div className="cert-art-frame">
                    <img
                      src="/images/illustrations/cert-claude-101.webp?v=45"
                      width="1040"
                      height="637"
                      alt="Cartoon Garuda eagle in glasses collaborating with Claude on interactive artifacts and projects with a Claude 101 Completion Badge"
                      loading="lazy"
                      draggable="false"
                    />
                    <div className="cert-art-floating-tag cert-tag-claude">
                      <Sparkles size={14} />
                      <span>academy.claude.com // claude-101</span>
                    </div>
                  </div>
                </div>

                <div className="cert-ticket-info-col">
                  <div className="cert-track-code cert-code-claude">
                    <Layers size={16} />
                    <span>CLAUDE ACADEMY // CLAUDE 101 CERTIFICATION</span>
                  </div>

                  <h3>
                    Claude 101: Prompting, Projects &amp; <span>AI Fluency.</span>
                  </h3>

                  <p className="cert-track-desc">
                    Anthropic’s official foundational course on <strong>Claude Academy</strong>. Go
                    from your first prompt and the AI Fluency framework to reusable Projects,
                    shareable Artifacts (UI designs, code, decks &amp; docs), Skills, Connectors,
                    Research, and a guided tour of <strong>Claude Code</strong> to earn your
                    verified completion badge.
                  </p>

                  <div className="cert-skill-tags-wrap" aria-label="Claude 101 topics covered">
                    <span>Effective Prompting</span>
                    <span>AI Fluency Framework</span>
                    <span>Claude Projects</span>
                    <span>Interactive Artifacts</span>
                    <span>Reusable Skills</span>
                    <span>Connectors &amp; Research</span>
                    <span>Claude Code Tour</span>
                    <span>LinkedIn Credential</span>
                  </div>

                  <div className="cert-ticket-cta-box">
                    <div className="cert-cta-buttons">
                      <a
                        href={CLAUDE_101_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button-red cert-launch-btn cert-btn-claude"
                      >
                        <span>Start Claude 101 on Claude Academy</span>
                        <ExternalLink size={17} />
                      </a>
                      <a
                        href={CLAUDE_101_LESSON_1_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button-light"
                      >
                        <span>Start Lesson 01</span>
                        <ArrowUpRight size={17} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* ---------- DOUBLE BUILDER WIN (FOR ALL PROJECTS) ---------- */}
          <div className="cert-combo-callout cert-all-projects-callout">
            <div className="cert-combo-left">
              <span className="cert-combo-badge">
                <Trophy size={15} /> DOUBLE BUILDER WIN · ALL PROJECTS WELCOME
              </span>
              <h3>Turn what you learn into any real build — and dock it in Garuda Shipyard!</h3>
              <p>
                Whether you ship a Python CLI utility, a Claude-powered AI app, a full-stack web
                project, a C systems tool, or any open-source experiment — publish your repository on
                GitHub and showcase it in <strong>The Shipyard</strong> to earn live peer boosts from
                builders across colleges!
              </p>
            </div>
            <div className="cert-combo-actions">
              <a
                href="/shipyard"
                className="button button-light"
                onClick={e => {
                  e.preventDefault();
                  onNavigate("/shipyard");
                }}
              >
                <Rocket size={17} />
                <span>Dock Your Project in Shipyard</span>
                <ArrowUpRight size={17} />
              </a>
              <a
                href="/members"
                className="button button-outline-light"
                onClick={e => {
                  e.preventDefault();
                  onNavigate("/members");
                }}
              >
                <Users size={16} />
                <span>Meet the Builder Flock</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="flight" note="more verified tracks landing soon." compact />

      {/* ================= 02: UPCOMING CERTIFICATIONS VAULT ================= */}
      <section className="cert-upcoming-section section-plum sprue-backdrop">
        <div className="container">
          <div className="cert-section-head">
            <div className="section-kicker">
              <span>02</span> / NEXT ON THE RADAR
            </div>
            <h2>
              More free tracks <span>coming soon.</span>
            </h2>
            <p>
              We only list free, practical developer credentials that respect your time and prove
              real engineering skill.
            </p>
          </div>

          <div className="cert-upcoming-grid">
            {UPCOMING_CERT_TRACKS.map(track => (
              <article className="cert-upcoming-card" key={track.id}>
                <div className="cert-upcoming-top">
                  <span className="cert-upcoming-code">{track.code}</span>
                  <span className="cert-coming-soon-pill">COMING SOON</span>
                </div>
                <div className="cert-upcoming-icon-row">
                  <span className="cert-upcoming-shield">
                    <ShieldCheck size={20} />
                  </span>
                  <img src={track.sticker} alt="" loading="lazy" draggable="false" />
                </div>
                <h3>
                  {track.title}
                  <span>.</span>
                </h3>
                <p>{track.summary}</p>
                <div className="cert-upcoming-foot">
                  <span>{track.provider} ✦</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider variant="footer" compact />
    </main>
  );
}
