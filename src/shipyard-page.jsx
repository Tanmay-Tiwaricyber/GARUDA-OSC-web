import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Flame,
  GitBranch,
  Layers,
  Plus,
  Rocket,
  Search,
  Sparkles,
  Trash2,
  User,
  X,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";
import { StickerBreakZone } from "./notes-pages.jsx";
import {
  SHIPYARD_CATEGORIES,
  SHIPYARD_PROJECTS,
  SHIPYARD_STICKERS,
} from "./shipyard-data.js";

const REPO_URL = "https://github.com/Tanmay-Tiwaricyber/GARUDA-OSC-web";
const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/JrNrBDp5DN992d0IkJh0jP";
const HYPE_STORAGE_KEY = "garuda-shipyard-hyped-v1";
const CUSTOM_SHIPS_KEY = "garuda-shipyard-custom-v1";

const STICKER_BY_CAT = {
  Web: "/images/stickers/react.webp",
  Python: "/images/stickers/python.webp",
  AI: "/images/stickers/python.webp",
  Hardware: "/images/stickers/c.webp",
  "CLI & Bots": "/images/stickers/dev-duck.webp",
};

const TONE_BY_CAT = {
  Web: "cobalt",
  Python: "emerald",
  AI: "amber",
  Hardware: "crimson",
  "CLI & Bots": "emerald",
};

function readStorageArray(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function CassetteTapeDeck({ project, isHyped }) {
  const tone = project.cassetteTone || TONE_BY_CAT[project.tags?.[0]] || "amber";
  return (
    <div className={`cassette-shell tone-${tone} ${isHyped ? "is-spinning" : ""}`}>
      <span className="cassette-screw sc-tl" aria-hidden="true" />
      <span className="cassette-screw sc-tr" aria-hidden="true" />
      <span className="cassette-screw sc-bl" aria-hidden="true" />
      <span className="cassette-screw sc-br" aria-hidden="true" />

      <div className="cassette-label">
        <div className="cassette-label-top">
          <span className="cassette-side">{project.sideLabel || `SIDE A // ${project.shipNo}`}</span>
          <span className="cassette-counter">{project.duration || "C-90"}</span>
        </div>

        <div className="cassette-hand-strip">
          <img
            src={project.sticker || "/images/stickers/git.webp"}
            alt=""
            className="cassette-mini-sticker"
            draggable="false"
          />
          <span className="cassette-hand-note">“{project.tapeNote}”</span>
        </div>

        <div className="cassette-window" aria-hidden="true">
          <div className="cassette-reel">
            <i />
            <i />
            <i />
          </div>
          <div className="cassette-tape-bridge">
            <span className="cassette-tape-left" />
            <span className="cassette-tape-right" />
          </div>
          <div className="cassette-reel">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>

      <div className="cassette-chin">
        <span>{project.shipNo}</span>
        <span className="cassette-status-dot">● {project.status}</span>
      </div>
    </div>
  );
}

function PolaroidSnapshot({ project }) {
  const bg = project.polaroidBg || "crimson";
  return (
    <div className="polaroid-frame">
      <div className={`polaroid-window polaroid-bg-${bg}`}>
        <span className="polaroid-ship-pill">{project.shipNo}</span>
        <span className="polaroid-status-badge">{project.status}</span>

        {project.polaroidCode ? (
          <pre className="polaroid-terminal-preview">
            <code>{project.polaroidCode}</code>
          </pre>
        ) : (
          <img
            src={project.polaroidImg || "/images/illustrations/terminal.webp"}
            alt=""
            className={`polaroid-main-art ${bg === "Photo" ? "is-photo" : ""}`}
            draggable="false"
          />
        )}

        <img
          src={project.sticker || "/images/stickers/react.webp"}
          alt=""
          className="polaroid-corner-sticker"
          draggable="false"
        />
      </div>
      <div className="polaroid-caption">
        <span>{project.tapeNote}</span>
      </div>
    </div>
  );
}

function ShipProjectCard({
  project,
  index,
  isHyped,
  onToggleHype,
  onNavigate,
  onDeleteCustom,
}) {
  const hypeTotal = (project.baseHype || 1) + (isHyped ? 1 : 0);
  const tilt = index % 2 === 0 ? "-0.7deg" : "0.7deg";

  return (
    <article
      className={`ship-card ship-${project.cardStyle} ${isHyped ? "is-hyped" : ""}`}
      style={{ "--ship-tilt": tilt }}
    >
      {project.cardStyle === "polaroid" && <span className="founder-tape" aria-hidden="true" />}

      {project.cardStyle === "cassette" ? (
        <CassetteTapeDeck project={project} isHyped={isHyped} />
      ) : (
        <PolaroidSnapshot project={project} />
      )}

      <div className="ship-card-body">
        <div className="ship-tag-row">
          {project.tags.map(tag => (
            <span key={tag} className={`ship-cat-chip cat-${tag.toLowerCase().replace(/[^a-z]/g, "")}`}>
              {tag}
            </span>
          ))}
          {project.isCustom && (
            <button
              type="button"
              className="ship-delete-custom"
              onClick={() => onDeleteCustom(project.id)}
              title="Remove your local preview card"
              aria-label={`Remove ${project.title}`}
            >
              <Trash2 size={13} /> Remove
            </button>
          )}
        </div>

        <h3 className="ship-card-title">{project.title}</h3>

        <p className="ship-builder-line">
          <User size={13} aria-hidden="true" />
          <span>{project.builder}</span>
        </p>

        <p className="ship-card-summary">{project.summary}</p>

        <div className="ship-stack-list" aria-label="Tech stack">
          {project.stack.map(item => (
            <span key={item} className="ship-stack-pill">
              {item}
            </span>
          ))}
        </div>

        <div className="ship-card-footer">
          <button
            type="button"
            className={`ship-hype-btn ${isHyped ? "active" : ""}`}
            onClick={() => onToggleHype(project.id)}
            aria-pressed={isHyped}
            aria-label={`Hype ${project.title}, currently ${hypeTotal} hype`}
          >
            <Flame size={16} className="ship-flame-icon" />
            <strong>{hypeTotal}</strong>
            <span>{isHyped ? "Hyped!" : "Hype"}</span>
          </button>

          <div className="ship-links-group">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ship-action-link"
              >
                <GitBranch size={14} /> Repo
              </a>
            )}
            {project.demoUrl &&
              (project.internalDemo ? (
                <a
                  href={project.demoUrl}
                  className="ship-action-link ship-action-primary"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(project.demoUrl);
                  }}
                >
                  Live <ArrowUpRight size={14} />
                </a>
              ) : (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ship-action-link ship-action-primary"
                >
                  Demo <ExternalLink size={13} />
                </a>
              ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function ShipSubmitModal({ open, onClose, onAddShip }) {
  const [title, setTitle] = useState("");
  const [builder, setBuilder] = useState("");
  const [category, setCategory] = useState("Web");
  const [cardStyle, setCardStyle] = useState("polaroid");
  const [summary, setSummary] = useState("");
  const [stackInput, setStackInput] = useState("");
  const [tapeNote, setTapeNote] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [demoUrl, setDemoUrl] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !builder.trim() || !summary.trim()) return;

    const stack = stackInput
      .split(",")
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, 5);

    const cleanTitle = title.trim();
    const newShip = {
      id: `custom-${Date.now()}`,
      shipNo: "YOUR SHIP",
      title: cleanTitle,
      builder: builder.trim(),
      cardStyle,
      cassetteTone: TONE_BY_CAT[category] || "amber",
      sideLabel: `SIDE A // ${category.toUpperCase()}`,
      duration: "NEW!",
      tags: [category],
      status: "FRESH SHIP ✨",
      tapeNote: tapeNote.trim() || "shipped with Garuda Club at MIPS! 🚀",
      summary: summary.trim(),
      stack: stack.length > 0 ? stack : [category, "Open Source"],
      sticker: STICKER_BY_CAT[category] || "/images/stickers/dev-machine.webp",
      polaroidCode:
        cardStyle === "polaroid"
          ? `$ git push origin main\n✓ deployed "${cleanTitle}"\n✓ status: live on Garuda Shipyard!`
          : undefined,
      polaroidBg: "terminal",
      baseHype: 1,
      repoUrl: repoUrl.trim() || REPO_URL,
      demoUrl: demoUrl.trim(),
      isCustom: true,
    };

    onAddShip(newShip);
    setTitle("");
    setBuilder("");
    setSummary("");
    setStackInput("");
    setTapeNote("");
    setRepoUrl("");
    setDemoUrl("");
    onClose();
  }

  return (
    <div
      className="ship-modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ship-modal-heading"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ship-modal-card">
        <div className="ship-modal-head">
          <div>
            <span className="note-track-badge">
              <Rocket size={13} /> GARUDA SHIPYARD · ADD YOUR BUILD
            </span>
            <h2 id="ship-modal-heading">
              Ship Your <span>Project.</span>
            </h2>
          </div>
          <button
            type="button"
            className="ship-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <p className="ship-modal-sub">
          Half-baked script, weekend bot, or hackathon winner — slap it onto the Ship Wall right
          now, then copy the PR snippet to make it permanent for everyone!
        </p>

        <form className="ship-modal-form" onSubmit={handleSubmit}>
          <div className="ship-form-grid">
            <label>
              <span>Project Name *</span>
              <input
                type="text"
                required
                maxLength={55}
                placeholder="e.g. HostelSplit or AutoNotes CLI"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
            </label>

            <label>
              <span>Builder(s) &amp; Year *</span>
              <input
                type="text"
                required
                maxLength={50}
                placeholder="e.g. Aman & Priya · CSE 2nd Yr"
                value={builder}
                onChange={e => setBuilder(e.target.value)}
              />
            </label>
          </div>

          <div className="ship-form-grid">
            <label>
              <span>Primary Wing / Tag</span>
              <select value={category} onChange={e => setCategory(e.target.value)}>
                {SHIPYARD_CATEGORIES.slice(1).map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="ship-style-picker" role="group" aria-label="Choose card style">
              <span className="ship-label-text">Card Vibe</span>
              <div className="ship-style-btns">
                <button
                  type="button"
                  className={cardStyle === "polaroid" ? "active" : ""}
                  onClick={() => setCardStyle("polaroid")}
                >
                  📸 Polaroid
                </button>
                <button
                  type="button"
                  className={cardStyle === "cassette" ? "active" : ""}
                  onClick={() => setCardStyle("cassette")}
                >
                  📼 Cassette
                </button>
              </div>
            </div>
          </div>

          <label>
            <span>What does it do? (1–2 lines) *</span>
            <textarea
              required
              rows={2}
              maxLength={200}
              placeholder="Splits midnight maggi & chai bills across hostel roommates with 1-tap UPI links..."
              value={summary}
              onChange={e => setSummary(e.target.value)}
            />
          </label>

          <div className="ship-form-grid">
            <label>
              <span>Tech Stack (comma separated)</span>
              <input
                type="text"
                placeholder="Python, Flask, React, ESP32..."
                value={stackInput}
                onChange={e => setStackInput(e.target.value)}
              />
            </label>

            <label>
              <span>Handwritten Tape Note</span>
              <input
                type="text"
                maxLength={48}
                placeholder="shipped at 2:30 AM before lab viva!"
                value={tapeNote}
                onChange={e => setTapeNote(e.target.value)}
              />
            </label>
          </div>

          <div className="ship-form-grid">
            <label>
              <span>GitHub Repo URL</span>
              <input
                type="url"
                placeholder="https://github.com/username/project"
                value={repoUrl}
                onChange={e => setRepoUrl(e.target.value)}
              />
            </label>

            <label>
              <span>Live Demo URL (optional)</span>
              <input
                type="url"
                placeholder="https://my-build.vercel.app"
                value={demoUrl}
                onChange={e => setDemoUrl(e.target.value)}
              />
            </label>
          </div>

          <div className="ship-modal-actions">
            <button type="button" className="ship-cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button button-red">
              Pin to Ship Wall 🚀
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ShipyardPage({ onNavigate }) {
  const [activeTag, setActiveTag] = useState("All");
  const [sortBy, setSortBy] = useState("hype");
  const [query, setQuery] = useState("");
  const [hypedIds, setHypedIds] = useState(() => readStorageArray(HYPE_STORAGE_KEY));
  const [customShips, setCustomShips] = useState(() => readStorageArray(CUSTOM_SHIPS_KEY));
  const [modalOpen, setModalOpen] = useState(false);
  const [justShipped, setJustShipped] = useState(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const [stickerPos, setStickerPosState] = useState({});

  function updateStickerPos(id, val) {
    setStickerPosState(prev => ({
      ...prev,
      [id]: typeof val === "function" ? val(prev[id] || { x: 0, y: 0 }) : val,
    }));
  }

  const hasMovedStickers = Object.values(stickerPos).some(p => p && (p.x !== 0 || p.y !== 0));

  function toggleHype(id) {
    setHypedIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem(HYPE_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function handleAddShip(newShip) {
    setCustomShips(prev => {
      const next = [newShip, ...prev];
      try {
        localStorage.setItem(CUSTOM_SHIPS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    setHypedIds(prev => {
      const next = prev.includes(newShip.id) ? prev : [...prev, newShip.id];
      try {
        localStorage.setItem(HYPE_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    setActiveTag("All");
    setSortBy("newest");
    setJustShipped(newShip);
  }

  function handleDeleteCustom(id) {
    setCustomShips(prev => {
      const next = prev.filter(item => item.id !== id);
      try {
        localStorage.setItem(CUSTOM_SHIPS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    if (justShipped?.id === id) setJustShipped(null);
  }

  async function copyPrSnippet(ship) {
    const clean = {
      id: ship.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: ship.title,
      builder: ship.builder,
      cardStyle: ship.cardStyle,
      tags: ship.tags,
      tapeNote: ship.tapeNote,
      summary: ship.summary,
      stack: ship.stack,
      repoUrl: ship.repoUrl,
      demoUrl: ship.demoUrl || "",
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(clean, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2200);
    } catch {}
  }

  const allProjects = useMemo(() => [...customShips, ...SHIPYARD_PROJECTS], [customShips]);

  const tagCounts = useMemo(() => {
    const counts = { All: allProjects.length };
    for (const cat of SHIPYARD_CATEGORIES.slice(1)) {
      counts[cat.id] = allProjects.filter(p => p.tags.includes(cat.id)).length;
    }
    return counts;
  }, [allProjects]);

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = allProjects.filter(proj => {
      const tagOk = activeTag === "All" || proj.tags.includes(activeTag);
      if (!tagOk) return false;
      if (!q) return true;
      const hay = [
        proj.title,
        proj.builder,
        proj.summary,
        proj.tapeNote,
        ...(proj.tags || []),
        ...(proj.stack || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (sortBy === "newest") {
      return filtered;
    }
    return [...filtered].sort((a, b) => {
      if (a.isCustom && !b.isCustom) return -1;
      if (!a.isCustom && b.isCustom) return 1;
      const hypeA = (a.baseHype || 0) + (hypedIds.includes(a.id) ? 1 : 0);
      const hypeB = (b.baseHype || 0) + (hypedIds.includes(b.id) ? 1 : 0);
      return hypeB - hypeA;
    });
  }, [allProjects, activeTag, query, sortBy, hypedIds]);

  const totalHype = useMemo(
    () =>
      allProjects.reduce(
        (sum, p) => sum + (p.baseHype || 0) + (hypedIds.includes(p.id) ? 1 : 0),
        0
      ),
    [allProjects, hypedIds]
  );

  return (
    <main className="shipyard-page" id="shipyard-top">
      {hasMovedStickers && (
        <button
          type="button"
          className="floating-sticker-reset"
          onClick={() => setStickerPosState({})}
        >
          ↺ Reset dragged stickers
        </button>
      )}

      <section className="shipyard-hero sprue-backdrop">
        <div className="container shipyard-hero-inner">
          <div className="shipyard-top-nav">
            <button
              type="button"
              className="notes-back-pill"
              onClick={() => onNavigate("/")}
            >
              <ArrowLeft size={15} /> Back to Garuda Home
            </button>

            <a
              href="/notes"
              className="py-switch-track-pill"
              onClick={e => {
                e.preventDefault();
                onNavigate("/notes");
              }}
            >
              <img src="/images/stickers/python.webp" alt="" />
              Explore Python &amp; C Notes →
            </a>
          </div>

          <div className="hero-eyebrow">
            <i /> GARUDA SHIPYARD · POLAROIDS, MIXTAPES &amp; STUDENT BUILDS
          </div>

          <h1>
            What the flock <br />
            <span>shipped.</span>
          </h1>

          <p className="shipyard-hero-lead">
            Weekend bots, 600-line C shells, ESP32 hardware rigs, and 3 AM hackathon winners built
            by Garuda Club members at MIPS Kanpur. Hype your favorites — or slap your own project
            onto the wall!
          </p>

          <div className="shipyard-hero-actions">
            <button
              type="button"
              className="button button-red"
              onClick={() => setModalOpen(true)}
            >
              <Plus size={19} /> Ship Your Build
            </button>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-light"
            >
              <GitBranch size={17} /> Open Source Repo <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="shipyard-metrics-strip" aria-label="Shipyard community stats">
            <div className="ship-stat-pill">
              <Rocket size={15} />
              <strong>{allProjects.length}</strong> Shipped Builds
            </div>
            <div className="ship-stat-pill">
              <Flame size={15} />
              <strong>{totalHype}</strong> Community Hypes
            </div>
            <div className="ship-stat-pill">
              <Layers size={15} />
              <strong>Polaroid + C-90</strong> Wall
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="build" note="ship messy v1. iterate with friends." compact />

      <section className="shipyard-wall-section section section-plum sprue-backdrop" aria-labelledby="wall-heading">
        <div className="container">
          <div className="notes-section-head">
            <div>
              <div className="section-kicker">
                <span>01</span> / LIVE BUILDER WALL
              </div>
              <h2 id="wall-heading">
                The <span className="red-word">Ship Wall.</span>
              </h2>
            </div>
            <button
              type="button"
              className="ship-inline-submit-btn"
              onClick={() => setModalOpen(true)}
            >
              <Sparkles size={15} /> + Add Your Project
            </button>
          </div>

          <StickerBreakZone
            note="drag & slap a dev sticker onto your favorite project card! ↙"
            stickers={SHIPYARD_STICKERS}
            positions={stickerPos}
            setStickerPos={updateStickerPos}
            onResetAll={() => setStickerPosState({})}
            hasMovedAny={hasMovedStickers}
            boundarySelector=".shipyard-page"
          />

          {justShipped && (
            <div className="ship-celebrate-banner" role="status">
              <div className="ship-celebrate-copy">
                <strong>🎉 “{justShipped.title}” is live on your Ship Wall!</strong>
                <span>
                  Want every visitor at MIPS to see it permanently? Copy the JSON entry and open a
                  quick PR on GitHub or drop it in the club WhatsApp!
                </span>
              </div>
              <div className="ship-celebrate-actions">
                <button
                  type="button"
                  className="py-copy-btn"
                  onClick={() => copyPrSnippet(justShipped)}
                >
                  {copiedJson ? <Check size={14} /> : <Copy size={14} />}
                  {copiedJson ? "Copied PR JSON!" : "Copy PR JSON"}
                </button>
                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ship-wa-share-btn"
                >
                  Share in Flock ↗
                </a>
              </div>
            </div>
          )}

          <div className="shipyard-controls-deck">
            <div className="shipyard-filter-tabs" role="tablist" aria-label="Filter projects by tag">
              {SHIPYARD_CATEGORIES.map(cat => {
                const active = activeTag === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`ship-filter-tab ${active ? "active" : ""}`}
                    onClick={() => setActiveTag(cat.id)}
                  >
                    <span>{cat.label}</span>
                    <small>{tagCounts[cat.id] ?? 0}</small>
                  </button>
                );
              })}
            </div>

            <div className="shipyard-search-sort-row">
              <div className="shipyard-search-input">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search builds, stacks, or builders (e.g. ESP32, Python, AI, shell)..."
                  aria-label="Search shipped projects"
                />
                {query && (
                  <button type="button" className="notes-clear-btn" onClick={() => setQuery("")}>
                    Clear
                  </button>
                )}
              </div>

              <div className="shipyard-sort-switch" role="group" aria-label="Sort projects">
                <button
                  type="button"
                  className={sortBy === "hype" ? "active" : ""}
                  onClick={() => setSortBy("hype")}
                >
                  🔥 Most Hyped
                </button>
                <button
                  type="button"
                  className={sortBy === "newest" ? "active" : ""}
                  onClick={() => setSortBy("newest")}
                >
                  ✨ Newest
                </button>
              </div>
            </div>
          </div>

          {visibleProjects.length === 0 ? (
            <div className="notes-empty-state" style={{ marginTop: 28 }}>
              <h3>No ships matched that filter yet.</h3>
              <p>Try clearing your search — or be the first builder to ship one in this category!</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="button button-light"
                  onClick={() => {
                    setActiveTag("All");
                    setQuery("");
                  }}
                >
                  Show All Ships
                </button>
                <button
                  type="button"
                  className="button button-red"
                  onClick={() => setModalOpen(true)}
                >
                  + Ship Your Build
                </button>
              </div>
            </div>
          ) : (
            <div className="shipyard-cards-grid">
              {visibleProjects.map((proj, idx) => (
                <ShipProjectCard
                  key={proj.id}
                  project={proj}
                  index={idx}
                  isHyped={hypedIds.includes(proj.id)}
                  onToggleHype={toggleHype}
                  onNavigate={onNavigate}
                  onDeleteCustom={handleDeleteCustom}
                />
              ))}
            </div>
          )}

          <aside className="note-contribute-banner shipyard-bottom-cta">
            <div className="note-contribute-copy">
              <span className="note-track-badge">
                <Code2 size={13} /> NO GATEKEEPING · EVERY COMMIT COUNTS
              </span>
              <h3>
                Built a tiny script or <span>weekend bot?</span>
              </h3>
              <p>
                You don’t need a startup to be on the Ship Wall. Whether it’s your first Python CLI
                calculator after reading Club Notes or an ESP32 breadboard rig — pin it here!
              </p>
            </div>
            <div className="shipyard-cta-buttons">
              <button
                type="button"
                className="button button-red"
                onClick={() => setModalOpen(true)}
              >
                <Plus size={18} /> Ship Your Build
              </button>
              <a
                href="/notes"
                className="button button-light"
                onClick={e => {
                  e.preventDefault();
                  onNavigate("/notes");
                }}
              >
                Learn in Notes <ArrowUpRight size={17} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <SectionDivider variant="footer" compact />

      <ShipSubmitModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddShip={handleAddShip}
      />
    </main>
  );
}
