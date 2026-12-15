import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Anchor,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronUp,
  Flame,
  LayoutGrid,
  List,
  Pencil,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";
import {
  canUserEditRecord,
  getOwnedShipIds,
  getVoterId,
  subscribeShipyard,
  submitShipToRTDB,
  toggleShipUpvote,
  updateShipInRTDB,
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
    </div>
  );
}

export function ShipCrateCard({
  ship,
  index = 0,
  voterId,
  isOwner = false,
  onUpvote,
  onStackClick,
  onEdit,
}) {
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
      className={`sy-ship-card ${hasUpvoted ? "is-upvoted" : ""} ${isOwner ? "is-owner-card" : ""}`}
      style={{
        "--sy-accent": theme.accent,
        "--sy-tape": theme.tape,
        "--sy-tilt": tiltDeg,
      }}
    >
      <span className="sy-masking-tape" aria-hidden="true" />

      <div className="sy-card-top">
        <div className="sy-serial-group">
          <div className="sy-serial-row">
            <span className="sy-ship-serial">{ship.shipNo}</span>
            {isOwner && (
              <button
                type="button"
                className="card-owner-edit-btn"
                onClick={() => onEdit && onEdit(ship)}
                aria-label={`Edit your project (${ship.name})`}
                title="Only you can see this — edit your Project Card"
              >
                <Pencil size={11.5} />
                <span>Edit Project</span>
              </button>
            )}
          </div>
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
      </div>
    </article>
  );
}

export function LaunchShipModal({
  isOpen,
  onClose,
  onSubmitted,
  onUpdated,
  editingShip = null,
}) {
  const isEditing = Boolean(editingShip && editingShip.id);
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
    if (!isOpen) {
      setError("");
      return undefined;
    }
    if (editingShip && editingShip.id) {
      setName(editingShip.name || "");
      setHullTheme(editingShip.hullTheme || SHIP_HULL_THEMES[0].id);
      setDetails(editingShip.details || "");
      setTechStacks(
        Array.isArray(editingShip.techStacks) && editingShip.techStacks.length > 0
          ? [...editingShip.techStacks]
          : ["React"]
      );
      setCustomStackInput("");
      setGithubRepo(editingShip.githubRepo || "");
      setAuthorName(editingShip.authorName || "");
      const matchedPreset = SHIPYARD_ICON_PRESETS.find(p => p.value === editingShip.icon);
      if (matchedPreset) {
        setSelectedPreset(matchedPreset.id);
        setCustomIcon("");
      } else {
        setSelectedPreset(SHIPYARD_ICON_PRESETS[0].id);
        setCustomIcon(editingShip.icon || "");
      }
    } else {
      setName("");
      setSelectedPreset(SHIPYARD_ICON_PRESETS[0].id);
      setCustomIcon("");
      setHullTheme(SHIP_HULL_THEMES[0].id);
      setDetails("");
      setTechStacks(["React", "Firebase"]);
      setCustomStackInput("");
      setGithubRepo("");
      setAuthorName("");
    }
    const onKey = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, editingShip, onClose]);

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
      const shipPayload = {
        name: cleanName,
        icon: iconToSave,
        iconBg: activePreset.bg,
        hullTheme,
        details: cleanDetails,
        techStacks: finalStacks,
        githubRepo: cleanRepo,
        authorName: authorName.trim() || "Student Builder",
      };

      if (isEditing) {
        const updated = await updateShipInRTDB(editingShip.id, shipPayload, getVoterId());
        if (onUpdated) onUpdated(updated);
        onClose();
        return;
      }

      const created = await submitShipToRTDB(shipPayload);
      setName("");
      setCustomIcon("");
      setDetails("");
      setTechStacks(["React"]);
      setCustomStackInput("");
      setGithubRepo("");
      setAuthorName("");
      if (onSubmitted) onSubmitted(created);
      onClose();
    } catch (err) {
      setError(
        err?.message ||
          "Could not save to Firebase Realtime Database right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="members-modal-backdrop"
      role="presentation"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="members-modal proj-submit-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="launch-ship-modal-title"
      >
        <div className="members-modal-head">
          <div>
            <span className="members-modal-kicker">
              {isEditing
                ? `${editingShip.shipNo || "YOUR SHIP"} · EDIT YOUR PROJECT CARD`
                : "GARUDA SHIPYARD MANIFEST · LIVE FIREBASE RTDB"}
            </span>
            <h2 id="launch-ship-modal-title">
              {isEditing ? (
                <>
                  Edit your <span>Project Card.</span>
                </>
              ) : (
                <>
                  Dock your <span>Ship in the Yard.</span>
                </>
              )}
            </h2>
          </div>
          <button
            type="button"
            className="members-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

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
              />
            </label>
          </div>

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
              {isEditing
                ? "Updates your live project card immediately while keeping your upvotes & ship number intact!"
                : "Saved directly to Firebase Realtime DB — live for every student to inspect & upvote!"}
            </span>
            <div className="members-foot-btns">
              <button type="button" className="button button-ghost-dark" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="button button-red" disabled={submitting}>
                {isEditing ? <Check size={17} /> : <Anchor size={17} />}
                {submitting
                  ? isEditing
                    ? "Saving Changes..."
                    : "Docking Ship..."
                  : isEditing
                    ? "Save Changes"
                    : "Launch Ship"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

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
  const [editingShip, setEditingShip] = useState(null);
  const [justLaunched, setJustLaunched] = useState(null);
  const [justUpdatedShip, setJustUpdatedShip] = useState(null);
  const [ownedShipIds, setOwnedShipIds] = useState(() => getOwnedShipIds());
  const voterId = useMemo(() => getVoterId(), []);

  function openCreateModal() {
    setEditingShip(null);
    setModalOpen(true);
  }

  function openEditModal(ship) {
    setEditingShip(ship);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingShip(null);
  }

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
                  onClick={openCreateModal}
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
                src="/images/illustrations/shipyard-pirate-eagle.webp?v=36"
                width="1360"
                height="760"
                alt="Hand-drawn cartoon Garuda eagle pirate captain in a tricorn hat and red scarf steering a wooden three-masted pirate galleon with a brass spyglass alongside a lantern-holding ghost first-mate"
                draggable="false"
                loading="eager"
              />
              <div className="sy-flagship-caption" aria-hidden="true">
                <span className="sy-caption-line" />
                <span>CAPTAIN GARUDA // PIRATE FLAGSHIP · OPEN FLEET</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="build" note="messy v1 > perfect someday." compact />

      <section className="members-directory-section section-plum" aria-label="Shipyard builds">
        <div className="container">
          {justUpdatedShip && (
            <div className="members-added-banner" role="status">
              <div className="members-added-text">
                <Check size={18} />
                <div>
                  <strong>“{justUpdatedShip.name}” has been updated live!</strong>
                  <span>
                    Saved to Firebase Realtime Database — your updated project details are now live
                    in the Shipyard.
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="members-banner-dismiss"
                onClick={() => setJustUpdatedShip(null)}
                aria-label="Dismiss update notification"
              >
                <X size={16} />
              </button>
            </div>
          )}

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
              <h2>
                The harbor is ready for <span>Ship #001.</span>
              </h2>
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

              <button
                type="button"
                className="button button-red"
                onClick={openCreateModal}
              >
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
                  onClick={openCreateModal}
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
                  isOwner={canUserEditRecord(ship, voterId, ownedShipIds)}
                  onUpvote={handleUpvote}
                  onStackClick={stack => setSelectedStack(stack)}
                  onEdit={openEditModal}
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
                  onClick={openCreateModal}
                >
                  <Anchor size={17} />
                  Launch Your Ship
                </button>
              </article>
            </div>
          )}
        </div>
      </section>

      <SectionDivider variant="footer" compact />

      <LaunchShipModal
        isOpen={modalOpen}
        onClose={closeModal}
        editingShip={editingShip}
        onSubmitted={created => {
          setOwnedShipIds(getOwnedShipIds());
          setJustLaunched(created);
          setSortBy("newest");
        }}
        onUpdated={updated => {
          setOwnedShipIds(getOwnedShipIds());
          setJustUpdatedShip(updated);
        }}
      />
    </main>
  );
}
