<<<<<<< HEAD
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Anchor,
  ArrowLeft,
  ArrowUpRight,
  ChevronUp,
  Flame,
  LayoutGrid,
  List,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";
import {
  getVoterId,
  subscribeShipyard,
  submitShipToRTDB,
  toggleShipUpvote,
} from "./firebase.js";
import {
  POPULAR_TECH_STACKS,
  SHIP_HULL_THEMES,
  SHIPYARD_ICON_PRESETS,
  WORKBENCH_STICKERS,
} from "./shipyard-presets.js";

function GitHubIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function isImageIconValue(value = "") {
  const v = value.trim();
  return v.startsWith("/") || /^https?:\/\//i.test(v) || v.startsWith("data:image/");
}

function normalizeHttpUrl(raw = "") {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function formatRepoLabel(url = "") {
  try {
    const parsed = new URL(normalizeHttpUrl(url));
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0]}/${parts[1].replace(/\.git$/i, "")}`;
    }
    return "Source Repo";
  } catch {
    return "Source Repo";
  }
}

function formatDockedTime(ts) {
  if (!ts) return "docked live";
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return "just docked";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return `${days}d ago`;
  return new Date(ts).toLocaleDateString("en-IN", { month: "short", day: "numeric" });
}

function getHullTheme(themeId) {
  return SHIP_HULL_THEMES.find(t => t.id === themeId) || SHIP_HULL_THEMES[0];
}

function WorkbenchDraggableSticker({ item }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef(null);

  function onDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = { startX: e.clientX, startY: e.clientY, baseX: pos.x, baseY: pos.y };
    setDragging(true);
  }
  function onMove(e) {
    if (!dragRef.current) return;
    const nx = Math.max(-140, Math.min(140, dragRef.current.baseX + (e.clientX - dragRef.current.startX)));
    const ny = Math.max(-90, Math.min(90, dragRef.current.baseY + (e.clientY - dragRef.current.startY)));
    setPos({ x: nx, y: ny });
  }
  function onUp(e) {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setDragging(false);
  }

  return (
    <button
      type="button"
      className={`sy-wb-sticker ${dragging ? "dragging" : ""}`}
      style={{
        "--wb-x": `${pos.x}px`,
        "--wb-y": `${pos.y}px`,
        "--wb-rot": `${item.angle}deg`,
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onDoubleClick={() => setPos({ x: 0, y: 0 })}
      title="Drag me around the workbench! (double-click to reset)"
    >
      <img src={item.src} alt="" draggable="false" />
      <span>{item.label}</span>
    </button>
  );
}

export function ShipIconStamp({ icon, iconBg = "#261c28", name = "Ship" }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [icon]);

  const showImg = isImageIconValue(icon) && !imgError;

  return (
    <div
      className="sy-icon-stamp"
      style={{ "--sy-icon-bg": iconBg }}
      aria-hidden="true"
    >
      {showImg ? (
        <img
          src={icon}
          alt={`${name} icon`}
          loading="lazy"
          draggable="false"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="sy-icon-emoji">
          {!isImageIconValue(icon) && icon ? icon.slice(0, 4) : "🚀"}
        </span>
      )}
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
    </div>
  );
}

<<<<<<< HEAD
export function ShipCrateCard({ ship, index = 0, voterId, onUpvote, onStackClick }) {
  const [busy, setBusy] = useState(false);
  const hasUpvoted = Boolean(ship.upvotedBy && ship.upvotedBy[voterId]);
  const theme = getHullTheme(ship.hullTheme);
  const tiltDeg = index % 2 === 0 ? "-0.55deg" : "0.55deg";

  async function handleVote() {
    if (busy) return;
    setBusy(true);
    try {
      await onUpvote(ship.id);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article
      className={`sy-ship-card ${hasUpvoted ? "is-upvoted" : ""}`}
      style={{
        "--sy-accent": theme.accent,
        "--sy-tape": theme.tape,
        "--sy-tilt": tiltDeg,
      }}
    >
      <span className="sy-masking-tape" aria-hidden="true" />

      <div className="sy-card-top">
        <div className="sy-serial-group">
          <span className="sy-ship-serial">{ship.shipNo}</span>
          <span className="sy-dock-time">{formatDockedTime(ship.createdAt)}</span>
        </div>

        <button
          type="button"
          className={`sy-keycap-upvote ${hasUpvoted ? "upvoted" : ""}`}
          onClick={handleVote}
          disabled={busy}
          aria-pressed={hasUpvoted}
          aria-label={`${hasUpvoted ? "Remove upvote from" : "Upvote"} ${ship.name} (${ship.upvotes} upvotes)`}
        >
          <ChevronUp size={17} strokeWidth={3} />
          <strong>{ship.upvotes}</strong>
          <small>{hasUpvoted ? "BOOSTED" : "UPVOTE"}</small>
        </button>
      </div>

      <div className="sy-hero-row">
        <ShipIconStamp icon={ship.icon} iconBg={ship.iconBg} name={ship.name} />
        <div className="sy-title-col">
          <h3 className="sy-ship-title">{ship.name}</h3>
          <p className="sy-captain-line">
            <span>captained by</span> <strong>{ship.authorName || "Student Builder"}</strong>
          </p>
        </div>
      </div>

      <div className="sy-logbook-notes">
        <p>{ship.details}</p>
      </div>

      {ship.techStacks && ship.techStacks.length > 0 && (
        <div className="sy-stack-rack" aria-label="Tech stacks">
          {ship.techStacks.map(stack =>
            onStackClick ? (
              <button
                type="button"
                key={stack}
                className="sy-stack-key clickable"
                onClick={() => onStackClick(stack)}
                title={`Filter Shipyard by ${stack}`}
              >
                {stack}
              </button>
            ) : (
              <span key={stack} className="sy-stack-key">
                {stack}
              </span>
            )
          )}
        </div>
      )}

      <div className="sy-ticket-stub">
        <a
          className="sy-repo-ticket-btn"
          href={normalizeHttpUrl(ship.githubRepo)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Inspect GitHub source code for ${ship.name}`}
        >
          <span className="sy-gh-badge" aria-hidden="true">
            <GitHubIcon size={15} />
          </span>
          <span className="sy-repo-path">{formatRepoLabel(ship.githubRepo)}</span>
          <span className="sy-repo-open">
            Source <ArrowUpRight size={14} />
          </span>
        </a>
        <span className="sy-mini-barcode" aria-hidden="true" />
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
      </div>
    </article>
  );
}

<<<<<<< HEAD
export function LaunchShipModal({ isOpen, onClose, onSubmitted }) {
  const [name, setName] = useState("");
  const [selectedPreset, setSelectedPreset] = useState(SHIPYARD_ICON_PRESETS[0].id);
  const [customIcon, setCustomIcon] = useState("");
  const [hullTheme, setHullTheme] = useState(SHIP_HULL_THEMES[0].id);
  const [details, setDetails] = useState("");
  const [techStacks, setTechStacks] = useState(["React", "Firebase"]);
  const [customStackInput, setCustomStackInput] = useState("");
  const [githubRepo, setGithubRepo] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return undefined;
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
    const onKey = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
<<<<<<< HEAD
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePreset =
    SHIPYARD_ICON_PRESETS.find(item => item.id === selectedPreset) || SHIPYARD_ICON_PRESETS[0];
  const resolvedIcon = customIcon.trim() ? customIcon.trim() : activePreset.value;

  function toggleStack(stack) {
    setTechStacks(prev =>
      prev.includes(stack) ? prev.filter(item => item !== stack) : [...prev, stack]
    );
  }

  function addCustomStack() {
    const raw = customStackInput.trim();
    if (!raw) return;
    const items = raw
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    setTechStacks(prev => {
      const next = [...prev];
      for (const item of items) {
        if (!next.some(existing => existing.toLowerCase() === item.toLowerCase())) {
          next.push(item);
        }
      }
      return next;
    });
    setCustomStackInput("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanDetails = details.trim();
    const cleanRepo = normalizeHttpUrl(githubRepo);

    const finalStacks = [...techStacks];
    if (customStackInput.trim()) {
      for (const s of customStackInput.split(",").map(x => x.trim()).filter(Boolean)) {
        if (!finalStacks.some(existing => existing.toLowerCase() === s.toLowerCase())) {
          finalStacks.push(s);
        }
      }
    }

    if (!cleanName) {
      setError("Please enter your Project Name.");
      return;
    }
    if (!cleanDetails || cleanDetails.length < 10) {
      setError("Please enter Project Details describing what your ship does.");
      return;
    }
    if (finalStacks.length === 0) {
      setError("Please select or add at least one Tech Stack.");
      return;
    }
    if (!cleanRepo || !/github\.com\/[^/\s]+\/[^/\s]+/i.test(cleanRepo)) {
      setError("Please enter a valid GitHub source code repository URL (e.g. https://github.com/username/repo).");
      return;
    }

    const iconToSave = isImageIconValue(resolvedIcon)
      ? resolvedIcon.startsWith("/")
        ? resolvedIcon
        : normalizeHttpUrl(resolvedIcon)
      : resolvedIcon;

    setSubmitting(true);
    try {
      const created = await submitShipToRTDB({
        name: cleanName,
        icon: iconToSave,
        iconBg: activePreset.bg,
        hullTheme,
        details: cleanDetails,
        techStacks: finalStacks,
        githubRepo: cleanRepo,
        authorName: authorName.trim() || "Student Builder",
      });
      setName("");
      setCustomIcon("");
      setDetails("");
      setTechStacks(["React"]);
      setCustomStackInput("");
      setGithubRepo("");
      setAuthorName("");
      if (onSubmitted) onSubmitted(created);
      onClose();
    } catch {
      setError("Could not save to Firebase Realtime Database right now. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
  }

  return (
    <div
<<<<<<< HEAD
      className="members-modal-backdrop"
      role="presentation"
=======
      className="ship-modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ship-modal-heading"
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
<<<<<<< HEAD
      <div
        className="members-modal proj-submit-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="launch-ship-modal-title"
      >
        <div className="members-modal-head">
          <div>
            <span className="members-modal-kicker">GARUDA SHIPYARD MANIFEST · LIVE FIREBASE RTDB</span>
            <h2 id="launch-ship-modal-title">Dock your Ship in the Yard.</h2>
          </div>
          <button
            type="button"
            className="members-modal-close"
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

<<<<<<< HEAD
        <form className="members-modal-form" onSubmit={handleSubmit} noValidate>
          <div className="members-form-grid">
            <label className="members-field">
              <span className="members-field-label">
                Project Name <em>*</em>
              </span>
              <input
                type="text"
                placeholder="e.g. StudyPulse, TinyShell, NoteSync"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </label>

            <label className="members-field">
              <span className="members-field-label">
                Captain / Builder Name <small className="optional-pill">OPTIONAL</small>
              </span>
              <input
                type="text"
                placeholder="e.g. Aarav Mishra"
                value={authorName}
                onChange={e => setAuthorName(e.target.value)}
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
              />
            </label>
          </div>

<<<<<<< HEAD
          <div className="sy-theme-picker-row">
            <span className="members-field-label">Card Tape &amp; Hull Colorway</span>
            <div className="sy-hull-swatches" role="radiogroup" aria-label="Ship card colorway">
              {SHIP_HULL_THEMES.map(theme => (
                <button
                  type="button"
                  key={theme.id}
                  className={`sy-hull-swatch ${hullTheme === theme.id ? "active" : ""}`}
                  style={{ "--swatch-color": theme.accent }}
                  onClick={() => setHullTheme(theme.id)}
                >
                  <i aria-hidden="true" />
                  <span>{theme.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="proj-icon-picker-section">
            <div className="proj-icon-picker-top">
              <div>
                <span className="members-field-label">
                  Project Icon <em>*</em> (pick a stamp or enter custom emoji / image URL)
                </span>
                <input
                  type="text"
                  className="proj-custom-icon-input"
                  placeholder="Optional: type any emoji (🔥) or paste icon URL (https://.../logo.png)"
                  value={customIcon}
                  onChange={e => setCustomIcon(e.target.value)}
                />
              </div>
              <div className="proj-icon-live-preview">
                <ShipIconStamp
                  icon={resolvedIcon}
                  iconBg={activePreset.bg}
                  name={name || "Preview"}
                />
                <span>Stamp</span>
              </div>
            </div>

            <div className="proj-icon-preset-grid" role="group" aria-label="Preset project icons">
              {SHIPYARD_ICON_PRESETS.map(preset => (
                <button
                  type="button"
                  key={preset.id}
                  className={`proj-preset-chip ${
                    !customIcon.trim() && selectedPreset === preset.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setSelectedPreset(preset.id);
                    setCustomIcon("");
                  }}
                >
                  {isImageIconValue(preset.value) ? (
                    <img src={preset.value} alt="" draggable="false" />
                  ) : (
                    <span>{preset.value}</span>
                  )}
                  <small>{preset.label}</small>
                </button>
              ))}
            </div>
          </div>

          <label className="members-field members-field-full">
            <span className="members-field-label">
              Project Details <em>*</em>
            </span>
            <textarea
              rows={3}
              className="proj-details-textarea"
              placeholder="What did you build, why is it cool, and how does it help fellow students or developers?"
              value={details}
              onChange={e => setDetails(e.target.value)}
              required
            />
          </label>

          <div className="members-field members-field-full">
            <span className="members-field-label">
              Tech Stacks <em>*</em> (tap keycaps or add custom stacks)
            </span>
            <div className="proj-stack-selector">
              {POPULAR_TECH_STACKS.map(stack => {
                const active = techStacks.includes(stack);
                return (
                  <button
                    type="button"
                    key={stack}
                    className={`proj-selectable-stack ${active ? "active" : ""}`}
                    onClick={() => toggleStack(stack)}
                  >
                    {active ? "✓ " : "+ "}
                    {stack}
                  </button>
                );
              })}
            </div>

            <div className="proj-custom-stack-bar">
              <input
                type="text"
                placeholder="Add custom tech stack (e.g. Rust, Supabase, Docker) & press Add"
                value={customStackInput}
                onChange={e => setCustomStackInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomStack();
                  }
                }}
              />
              <button type="button" className="button button-ghost-dark" onClick={addCustomStack}>
                Add Stack
              </button>
            </div>

            {techStacks.length > 0 && (
              <div className="proj-selected-stacks-preview">
                <span className="proj-selected-label">Selected:</span>
                {techStacks.map(stack => (
                  <button
                    type="button"
                    key={stack}
                    className="proj-selected-pill"
                    onClick={() => toggleStack(stack)}
                    title="Click to remove"
                  >
                    {stack} <X size={12} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <label className="members-field members-field-full">
            <span className="members-field-label">
              GitHub Source Code Repo Link <em>*</em>
            </span>
            <input
              type="url"
              placeholder="https://github.com/your-username/your-project-repo"
              value={githubRepo}
              onChange={e => setGithubRepo(e.target.value)}
              required
            />
          </label>

          {error && (
            <p className="members-form-error" role="alert">
              {error}
            </p>
          )}

          <div className="members-modal-foot">
            <span className="members-foot-note">
              Saved directly to Firebase Realtime DB — live for every student to inspect &amp; upvote!
            </span>
            <div className="members-foot-btns">
              <button type="button" className="button button-ghost-dark" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="button button-red" disabled={submitting}>
                <Anchor size={17} />
                {submitting ? "Docking Ship..." : "Launch Ship"}
              </button>
            </div>
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
          </div>
        </form>
      </div>
    </div>
  );
}

<<<<<<< HEAD
export function HomeShipyardPreview({ onNavigate }) {
  const [ships, setShips] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const voterId = useMemo(() => getVoterId(), []);

  useEffect(() => {
    const unsub = subscribeShipyard(list => {
      setShips(list);
      setLoaded(true);
    });
    return () => unsub && unsub();
  }, []);

  const topShips = useMemo(() => {
    return [...ships]
      .sort((a, b) => b.upvotes - a.upvotes || b.createdAt - a.createdAt)
      .slice(0, 3);
  }, [ships]);

  async function handleUpvote(shipId) {
    await toggleShipUpvote(shipId, voterId);
  }

  return (
    <div className="home-projects-preview">
      <div className="home-projects-head">
        <div>
          <span className="home-projects-kicker">
            <i /> GARUDA SHIPYARD · LIVE FIREBASE RTDB
          </span>
          <h3>
            Fresh builds from <span>the Shipyard.</span>
          </h3>
        </div>
        <div className="home-projects-actions">
          <button
            type="button"
            className="button button-red"
            onClick={() => setModalOpen(true)}
          >
            <Plus size={17} />
            Launch a Ship
          </button>
          <a
            href="/shipyard"
            className="button button-light"
            onClick={e => {
              e.preventDefault();
              onNavigate("/shipyard");
            }}
          >
            Open Shipyard {loaded && ships.length > 0 ? `(${ships.length})` : ""} <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      {!loaded ? (
        <div className="sy-first-dock-ticket">
          <p className="sy-loading-line">tuning into live Shipyard frequencies...</p>
        </div>
      ) : topShips.length === 0 ? (
        <div className="sy-first-dock-ticket sy-home-scenery-ticket">
          <span className="sy-masking-tape" aria-hidden="true" />
          <div className="sy-home-scenery-thumb">
            <img
              src="/images/illustrations/shipyard-scenery.webp"
              alt="Hand-drawn nocturnal harbor scenery with Garuda eagle and ghost buddies launching paper and circuit ships under a glowing CRT lighthouse"
              loading="lazy"
              draggable="false"
            />
          </div>
          <div className="sy-first-dock-copy">
            <span className="sy-dock-badge">DRYDOCK #001 · READY FOR LAUNCH</span>
            <h4>Be the very first builder to dock a project in the Shipyard!</h4>
            <p>
              Zero fake placeholder builds — every card here is a real student repo saved live in
              Firebase. Share your project name, icon, details, tech stacks &amp; GitHub link!
            </p>
            <div className="sy-first-dock-btns">
              <button
                type="button"
                className="button button-red"
                onClick={() => setModalOpen(true)}
              >
                <Anchor size={17} />
                Christen Ship #001
              </button>
              <a
                href="/shipyard"
                className="text-link"
                onClick={e => {
                  e.preventDefault();
                  onNavigate("/shipyard");
                }}
              >
                Visit the Shipyard <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="sy-ships-grid home-sy-grid">
          {topShips.map((ship, idx) => (
            <ShipCrateCard
              key={ship.id}
              ship={ship}
              index={idx}
              voterId={voterId}
              onUpvote={handleUpvote}
            />
          ))}
        </div>
      )}

      <LaunchShipModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export function ShipyardPage({ onNavigate }) {
  const [ships, setShips] = useState([]);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStack, setSelectedStack] = useState("All");
  const [sortBy, setSortBy] = useState("upvotes");
  const [compactView, setCompactView] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [justLaunched, setJustLaunched] = useState(null);
  const voterId = useMemo(() => getVoterId(), []);

  useEffect(() => {
    const unsub = subscribeShipyard(list => {
      setShips(list);
      setIsLiveSynced(true);
    });
    return () => unsub && unsub();
  }, []);

  const stackFilters = useMemo(() => {
    const counts = new Map();
    for (const s of ships) {
      for (const stack of s.techStacks || []) {
        counts.set(stack, (counts.get(stack) || 0) + 1);
      }
    }
    const top = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 9)
      .map(([name]) => name);
    return ["All", ...top];
  }, [ships]);

  const totalUpvotes = useMemo(
    () => ships.reduce((sum, item) => sum + (item.upvotes || 0), 0),
    [ships]
  );

  const uniqueStacksCount = useMemo(() => {
    const set = new Set();
    for (const s of ships) {
      for (const st of s.techStacks || []) set.add(st.toLowerCase());
    }
    return set.size;
  }, [ships]);

  const visibleShips = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...ships]
      .filter(p => {
        if (
          selectedStack !== "All" &&
          !(p.techStacks || []).some(s => s.toLowerCase() === selectedStack.toLowerCase())
        ) {
          return false;
        }
        if (!q) return true;
        const hay = [
          p.name,
          p.shipNo,
          p.details,
          p.authorName || "",
          ...(p.techStacks || []),
          p.githubRepo || "",
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        if (sortBy === "newest") {
          return (b.createdAt || 0) - (a.createdAt || 0);
        }
        return (b.upvotes || 0) - (a.upvotes || 0) || (b.createdAt || 0) - (a.createdAt || 0);
      });
  }, [ships, searchQuery, selectedStack, sortBy]);

  async function handleUpvote(shipId) {
    await toggleShipUpvote(shipId, voterId);
  }

  return (
    <main className="shipyard-v2-page" id="shipyard-top">
      <section className="sy-hero-cinematic" aria-labelledby="shipyard-hero-title">
        <div className="sy-cinematic-atmosphere" aria-hidden="true" />

        <div className="container sy-cinematic-shell">
          <div className="sy-cinematic-topbar">
            <a
              href="/"
              className="sy-quiet-back"
              onClick={e => {
                e.preventDefault();
                onNavigate("/");
              }}
            >
              <ArrowLeft size={15} />
              <span>Home</span>
            </a>

            <span className="sy-quiet-status">
              <span className={`rtdb-dot ${isLiveSynced ? "online" : ""}`} aria-hidden="true" />
              {isLiveSynced ? "Harbor Live · Realtime DB" : "Connecting Harbor..."}
            </span>
          </div>

          <div className="sy-cinematic-grid">
            <div className="sy-editorial-col">
              <p className="sy-editorial-overline">
                <span className="sy-overline-rule" aria-hidden="true" />
                GARUDA SHIPYARD · OPEN BUILD HARBOR
              </p>

              <h1 id="shipyard-hero-title">
                Where wild code <br />
                <span>sets sail.</span>
              </h1>

              <p className="sy-editorial-lead">
                An open harbor for student-built CLIs, bots, compilers, and web experiments.
                Publish your repository, document the craft, and back fellow builders’ work.
              </p>

              <div className="sy-editorial-actions">
                <button
                  type="button"
                  className="button button-red"
                  onClick={() => setModalOpen(true)}
                >
                  <Anchor size={18} />
                  Launch Your Ship
                </button>
                <a
                  href="/members"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/members");
                  }}
                >
                  Meet the Builders <ArrowUpRight size={17} />
                </a>
              </div>

              <dl className="sy-editorial-ledger" aria-label="Harbor ledger">
                <div>
                  <dt>Ships Docked</dt>
                  <dd>{String(ships.length).padStart(2, "0")}</dd>
                </div>
                <div>
                  <dt>Peer Boosts</dt>
                  <dd>{String(totalUpvotes).padStart(2, "0")}</dd>
                </div>
                <div>
                  <dt>Tech Stacks</dt>
                  <dd>{String(uniqueStacksCount).padStart(2, "0")}</dd>
                </div>
              </dl>
            </div>

            <div className="sy-flagship-stage">
              <div className="sy-flagship-lantern-glow" aria-hidden="true" />
              <img
                className="sy-flagship-vessel"
                src="/images/illustrations/shipyard-flagship.webp"
                alt="Majestic hand-illustrated three-masted tall flagship with cream canvas sails, crimson pennant, and warm glowing lantern portholes sailing through calm night waters"
                draggable="false"
                loading="eager"
              />
              <div className="sy-flagship-caption" aria-hidden="true">
                <span className="sy-caption-line" />
                <span>VESSEL 01 // NIGHT WATCH · OPEN FLEET</span>
              </div>
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
            </div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
      <SectionDivider variant="build" note="messy v1 > perfect someday." compact />

      <section className="members-directory-section section-plum" aria-label="Shipyard builds">
        <div className="container">
          {justLaunched && (
            <div className="members-added-banner" role="status">
              <div className="members-added-text">
                <Sparkles size={18} />
                <div>
                  <strong>“{justLaunched.name}” has set sail in the Shipyard!</strong>
                  <span>
                    Saved live in Firebase Realtime Database — students can now inspect your GitHub
                    source and boost your build.
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="members-banner-dismiss"
                onClick={() => setJustLaunched(null)}
                aria-label="Dismiss notification"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {ships.length > 0 && (
            <div className="members-controls-bar">
              <div className="proj-search-sort-row">
                <div className="members-search-box proj-search-grow">
                  <Search size={17} aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search ships by name, stack (React, Python, C...), or captain..."
                    aria-label="Search Shipyard builds"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="members-search-clear"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>

                <div className="proj-sort-switch" role="group" aria-label="Sort ships">
                  <button
                    type="button"
                    className={sortBy === "upvotes" ? "active" : ""}
                    onClick={() => setSortBy("upvotes")}
                  >
                    <Flame size={15} />
                    Top Boosted
                  </button>
                  <button
                    type="button"
                    className={sortBy === "newest" ? "active" : ""}
                    onClick={() => setSortBy("newest")}
                  >
                    <Sparkles size={15} />
                    Freshly Docked
                  </button>
                </div>

                <div className="sy-view-toggle" role="group" aria-label="Grid density">
                  <button
                    type="button"
                    className={!compactView ? "active" : ""}
                    onClick={() => setCompactView(false)}
                    aria-label="Crate gallery view"
                    title="Crate gallery view"
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    type="button"
                    className={compactView ? "active" : ""}
                    onClick={() => setCompactView(true)}
                    aria-label="Compact logbook view"
                    title="Compact logbook view"
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>

              {stackFilters.length > 1 && (
                <div className="members-filter-row" role="tablist" aria-label="Filter by tech stack">
                  {stackFilters.map(stack => (
                    <button
                      type="button"
                      key={stack}
                      role="tab"
                      aria-selected={selectedStack === stack}
                      className={`members-filter-pill ${selectedStack === stack ? "active" : ""}`}
                      onClick={() => setSelectedStack(stack)}
                    >
                      {stack}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {!isLiveSynced ? (
            <div className="sy-empty-drydock">
              <p className="sy-loading-line">opening harbor gates...</p>
            </div>
          ) : ships.length === 0 ? (
            <div className="sy-empty-drydock">
              <span className="sy-masking-tape" aria-hidden="true" />
              <div className="sy-drydock-scenery">
                <img
                  src="/images/illustrations/shipyard-scenery.webp"
                  alt="Nocturnal Shipyard pier scenery with Garuda eagle and ghost buddies launching paper and circuit boats under a CRT lighthouse"
                  loading="lazy"
                  draggable="false"
                />
              </div>
              <span className="sy-dock-badge">DRYDOCK #001 · 100% REAL STUDENT REPOS</span>
              <h2>The harbor is ready for Ship #001.</h2>
              <p>
                No filler or dummy projects — every ship in this yard is built and launched by a
                real student. Drop your repo link, stamp an icon, tag your tech stack, and claim
                Dock #001!
              </p>

              <div className="sy-launch-steps">
                <div>
                  <strong>01</strong>
                  <span>Name &amp; Stamp Icon</span>
                </div>
                <div>
                  <strong>02</strong>
                  <span>Story &amp; Tech Stack</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span>GitHub Repo &amp; Upvotes</span>
                </div>
              </div>

=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
              <button
                type="button"
                className="button button-red"
                onClick={() => setModalOpen(true)}
              >
<<<<<<< HEAD
                <Anchor size={18} />
                Launch Ship #001
              </button>
              <span className="sy-hand-callout">christen the very first build! ↖</span>
            </div>
          ) : visibleShips.length === 0 ? (
            <div className="members-empty-state">
              <img src="/images/illustrations/ghost.webp" alt="" loading="lazy" />
              <h3>No ships matched that filter.</h3>
              <p>Clear your search or launch the first build with that tech stack!</p>
              <div className="members-empty-actions">
                <button
                  type="button"
                  className="button button-light"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedStack("All");
                  }}
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  className="button button-red"
                  onClick={() => setModalOpen(true)}
                >
                  <Anchor size={17} /> Launch a Ship
                </button>
              </div>
            </div>
          ) : (
            <div className={`sy-ships-grid ${compactView ? "is-compact" : ""}`}>
              {visibleShips.map((ship, idx) => (
                <ShipCrateCard
                  key={ship.id}
                  ship={ship}
                  index={idx}
                  voterId={voterId}
                  onUpvote={handleUpvote}
                  onStackClick={stack => setSelectedStack(stack)}
                />
              ))}

              <article className="member-join-slot-card sy-open-berth-card">
                <img
                  src="/images/illustrations/hello-world-tv.webp"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span className="member-slot-kicker">
                  NEXT BERTH // SHIP #{String(ships.length + 1).padStart(3, "0")}
                </span>
                <h3>
                  Dock your next <span>build here.</span>
                </h3>
                <p>
                  Weekend CLI, AI study helper, C tool, or web experiment — link the GitHub repo and
                  let peers upvote it!
                </p>
                <button
                  type="button"
                  className="button button-red"
                  onClick={() => setModalOpen(true)}
                >
                  <Anchor size={17} />
                  Launch Your Ship
                </button>
              </article>
            </div>
          )}
=======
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
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
        </div>
      </section>

      <SectionDivider variant="footer" compact />

<<<<<<< HEAD
      <LaunchShipModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmitted={created => {
          setJustLaunched(created);
          setSortBy("newest");
        }}
=======
      <ShipSubmitModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddShip={handleAddShip}
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
      />
    </main>
  );
}
