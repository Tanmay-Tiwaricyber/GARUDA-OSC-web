import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  GraduationCap,
  HeartHandshake,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";
import {
  canUserEditRecord,
  getOwnedMemberIds,
  getVoterId,
  subscribeMembers,
  submitMemberToRTDB,
  toggleMemberCheer,
  updateMemberInRTDB,
} from "./firebase.js";
import {
  COURSE_SUGGESTIONS,
  MEMBER_AVATAR_PRESETS,
  MEMBER_CARD_THEMES,
  MEMBER_TRACKS,
} from "./members-data.js";

const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/JrNrBDp5DN992d0IkJh0jP";

const TRACK_STICKER_MAP = {
  "Open Source": "/images/stickers/git.webp",
  "Student Builders": "/images/stickers/react.webp",
  "AI & Python": "/images/stickers/python.webp",
  "Systems & C": "/images/stickers/c.webp",
  "Web & Design": "/images/stickers/javascript.webp",
};

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.88V19h3.06V8.5ZM5.41 3.75a1.78 1.78 0 1 0 0 3.56 1.78 1.78 0 0 0 0-3.56ZM20.12 12.48c0-2.82-1.5-4.23-3.52-4.23-1.62 0-2.35.9-2.76 1.53V8.5h-3.05V19h3.05v-5.86c0-1.54.3-3.03 2.2-3.03 1.87 0 1.9 1.75 1.9 3.13V19h3.06v-6.52h-.88Z" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "GC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function normalizeUrl(raw) {
  const trimmed = (raw || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function extractGithubHandle(url) {
  if (!url) return "";
  try {
    const parsed = new URL(normalizeUrl(url));
    const seg = parsed.pathname.split("/").filter(Boolean)[0];
    return seg ? `@${seg}` : "GitHub";
  } catch {
    return "GitHub";
  }
}

function getCardTheme(themeId) {
  return MEMBER_CARD_THEMES.find(t => t.id === themeId) || MEMBER_CARD_THEMES[0];
}

function CreativeMemberCard({ member, index = 0, voterId, isOwner = false, onCheer, onEdit }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const hasGithub = Boolean(member.github && member.github.trim());
  const githubHandle = hasGithub ? extractGithubHandle(member.github) : "";
  const theme = getCardTheme(member.cardTheme);
  const hasCheered = Boolean(member.cheeredBy && member.cheeredBy[voterId]);
  const cardTilt = index % 2 === 0 ? "-0.5deg" : "0.5deg";

  useEffect(() => {
    setImgFailed(false);
  }, [member.avatar]);

  async function handleCheerClick() {
    if (busy) return;
    setBusy(true);
    try {
      await onCheer(member.id);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article
      className={`mc-collector-card ${isOwner ? "is-owner-card" : ""}`}
      style={{
        "--mc-accent": theme.accent,
        "--mc-ribbon": theme.ribbon,
        "--mc-tilt": cardTilt,
      }}
    >
      <div className="mc-ribbon-strip" aria-hidden="true" />

      <div className="mc-lanyard-head">
        <div className="mc-head-left">
          <span className="mc-serial-tag">{member.flockNo}</span>
          {isOwner && (
            <button
              type="button"
              className="card-owner-edit-btn"
              onClick={() => onEdit && onEdit(member)}
              aria-label={`Edit your member pass (${member.name})`}
              title="Only you can see this — edit your Member Pass"
            >
              <Pencil size={11.5} />
              <span>Edit Pass</span>
            </button>
          )}
        </div>
        {!isOwner && <span className="mc-lanyard-slot" aria-hidden="true" />}
        <span className="mc-track-pill">{member.wing}</span>
      </div>

      <div className="mc-stage-row">
        <figure
          className="mc-polaroid-avatar"
          style={{ "--mc-avatar-bg": member.avatarBg || "#261c28" }}
        >
          <div className="mc-polaroid-well">
            {member.avatar && !imgFailed ? (
              <img
                src={member.avatar}
                alt={`${member.name} profile`}
                loading="lazy"
                draggable="false"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span className="mc-avatar-monogram" aria-hidden="true">
                {getInitials(member.name)}
              </span>
            )}
          </div>
          <figcaption>builder</figcaption>
          {member.techSticker && (
            <span className="mc-enamel-pin" aria-hidden="true">
              <img src={member.techSticker} alt="" loading="lazy" draggable="false" />
            </span>
          )}
        </figure>

        <div className="mc-title-block">
          <div className="mc-name-top">
            <h3 className="mc-member-name">{member.name}</h3>
            <button
              type="button"
              className={`mc-wave-btn ${hasCheered ? "active" : ""}`}
              onClick={handleCheerClick}
              disabled={busy}
              aria-pressed={hasCheered}
              title={hasCheered ? "You waved hello!" : "Wave hello to this builder"}
            >
              <span aria-hidden="true">👋</span>
              <span>{member.cheers || 0}</span>
            </button>
          </div>
          <p className="mc-member-role">{member.role}</p>
        </div>
      </div>

      <blockquote className="mc-bio-note">
        <p>{member.profileBio}</p>
      </blockquote>

      <div className="mc-boarding-perforation" aria-hidden="true" />

      <dl className="mc-academic-stub" aria-label={`${member.name} academic info`}>
        <div className="mc-stub-cell">
          <dt>
            <GraduationCap size={13} aria-hidden="true" />
            <span>COURSE</span>
          </dt>
          <dd>{member.course}</dd>
        </div>
        <div className="mc-stub-cell">
          <dt>
            <Building2 size={13} aria-hidden="true" />
            <span>COLLEGE</span>
          </dt>
          <dd>{member.college}</dd>
        </div>
      </dl>

      <div className="mc-social-dock">
        <a
          className="mc-social-key mc-linkedin-key"
          href={normalizeUrl(member.linkedin)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} LinkedIn profile`}
        >
          <span className="mc-in-badge" aria-hidden="true">
            <LinkedInMark />
          </span>
          <span>LinkedIn</span>
          <ArrowUpRight size={14} />
        </a>

        {hasGithub ? (
          <a
            className="mc-social-key mc-github-key"
            href={normalizeUrl(member.github)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} GitHub (${githubHandle})`}
            title={githubHandle}
          >
            <GitHubMark />
            <span className="mc-gh-text">{githubHandle}</span>
            <ArrowUpRight size={14} />
          </a>
        ) : (
          <span className="mc-optional-gh-stamp" title="GitHub account is optional">
            repo #1 brewing ✦
          </span>
        )}
      </div>
    </article>
  );
}

function JoinMembersModal({ isOpen, onClose, onAdded, onUpdated, editingMember = null, nextNumber }) {
  const isEditing = Boolean(editingMember && editingMember.id);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [college, setCollege] = useState("");
  const [wing, setWing] = useState("Open Source");
  const [cardTheme, setCardTheme] = useState(MEMBER_CARD_THEMES[0].id);
  const [role, setRole] = useState("");
  const [profileBio, setProfileBio] = useState("");
  const [avatarPreset, setAvatarPreset] = useState(MEMBER_AVATAR_PRESETS[0].id);
  const [customPhotoUrl, setCustomPhotoUrl] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [mintedMember, setMintedMember] = useState(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setMintedMember(null);
      setError("");
      return undefined;
    }
    if (editingMember && editingMember.id) {
      setName(editingMember.name || "");
      setCourse(editingMember.course || "");
      setCollege(editingMember.college || "");
      setWing(editingMember.wing || "Open Source");
      setCardTheme(editingMember.cardTheme || MEMBER_CARD_THEMES[0].id);
      setRole(editingMember.role || "");
      setProfileBio(editingMember.profileBio || "");
      setLinkedin(editingMember.linkedin || "");
      setGithub(editingMember.github || "");
      const matchedPreset = MEMBER_AVATAR_PRESETS.find(p => p.src === editingMember.avatar);
      if (matchedPreset) {
        setAvatarPreset(matchedPreset.id);
        setCustomPhotoUrl("");
      } else {
        setAvatarPreset(MEMBER_AVATAR_PRESETS[0].id);
        setCustomPhotoUrl(editingMember.avatar || "");
      }
    } else {
      setName("");
      setCourse("");
      setCollege("");
      setWing("Open Source");
      setCardTheme(MEMBER_CARD_THEMES[0].id);
      setRole("");
      setProfileBio("");
      setAvatarPreset(MEMBER_AVATAR_PRESETS[0].id);
      setCustomPhotoUrl("");
      setLinkedin("");
      setGithub("");
    }
    const focusTimer = setTimeout(() => {
      if (nameInputRef.current) nameInputRef.current.focus();
    }, 60);
    const onKey = e => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, editingMember, onClose]);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanCourse = course.trim();
    const cleanCollege = college.trim();
    const cleanBio = profileBio.trim();
    const cleanLinkedin = normalizeUrl(linkedin);
    const cleanGithub = normalizeUrl(github);

    if (!cleanName || !cleanCourse || !cleanCollege || !cleanBio || !cleanLinkedin) {
      setError("Please fill in Name, Profile bio, Course, College Name, and LinkedIn URL.");
      return;
    }

    if (!/linkedin\.com/i.test(cleanLinkedin)) {
      setError("Please enter a valid LinkedIn profile link (e.g. linkedin.com/in/your-name).");
      return;
    }

    if (cleanGithub && !/github\.com/i.test(cleanGithub)) {
      setError("GitHub URL is optional, or use a valid github.com/username link.");
      return;
    }

    const chosenPreset =
      MEMBER_AVATAR_PRESETS.find(item => item.id === avatarPreset) || MEMBER_AVATAR_PRESETS[0];
    const cleanPhoto = normalizeUrl(customPhotoUrl);

    const payload = {
      name: cleanName,
      role: role.trim() || `${wing} Builder`,
      wing,
      cardTheme,
      course: cleanCourse,
      college: cleanCollege,
      profileBio: cleanBio,
      avatar: cleanPhoto || chosenPreset.src,
      avatarBg: chosenPreset.bg,
      techSticker: TRACK_STICKER_MAP[wing] || "/images/stickers/git.webp",
      linkedin: cleanLinkedin,
      github: cleanGithub || "",
    };

    setSubmitting(true);
    try {
      if (isEditing) {
        const updated = await updateMemberInRTDB(editingMember.id, payload, getVoterId());
        if (onUpdated) onUpdated(updated);
        onClose();
        return;
      }

      const created = await submitMemberToRTDB({
        flockNo: `PASS #${String(nextNumber).padStart(3, "0")}`,
        ...payload,
      });
      setName("");
      setCourse("");
      setCollege("");
      setRole("");
      setProfileBio("");
      setCustomPhotoUrl("");
      setLinkedin("");
      setGithub("");
      if (onAdded) onAdded(created);
      setMintedMember(created);
    } catch (err) {
      setError(
        err?.message ||
          "Could not save to Firebase right now. Please check your connection and try again."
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
        className="members-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="join-members-modal-title"
      >
        {mintedMember ? (
          <div className="mc-mint-success-stage">
            <div className="members-modal-head">
              <div>
                <span className="members-modal-kicker">
                  {mintedMember.flockNo} · SAVED LIVE TO FIREBASE RTDB
                </span>
                <h2 id="join-members-modal-title">
                  Your Pass is <span>Live!</span>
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

            <div className="mc-mint-success-body">
              <div
                className="mc-mint-polaroid-preview"
                style={{ "--mc-avatar-bg": mintedMember.avatarBg || "#261c28" }}
              >
                <div className="mc-polaroid-well">
                  <img src={mintedMember.avatar} alt="" draggable="false" />
                </div>
                <span>{mintedMember.flockNo}</span>
              </div>

              <div className="mc-mint-success-copy">
                <span className="sy-dock-badge">NEXT STEP · HOP INTO THE FLOCK</span>
                <h3>Welcome aboard, {mintedMember.name}!</h3>
                <p>
                  Your collector member card ({mintedMember.course} · {mintedMember.college}) is
                  now pinned on the community wall. Join our official WhatsApp community to get
                  notes, updates, build-night invites, and meet fellow students!
                </p>

                <div className="mc-mint-success-actions">
                  <a
                    className="button button-red mc-join-community-cta"
                    href={WHATSAPP_COMMUNITY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="community-live-dot" aria-hidden="true" />
                    Join Community
                    <ArrowUpRight size={18} />
                  </a>
                  <button
                    type="button"
                    className="button button-light"
                    onClick={onClose}
                  >
                    View My Pass on Wall
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
        <div className="members-modal-head">
          <div>
            <span className="members-modal-kicker">
              {isEditing
                ? `${editingMember.flockNo || "YOUR PASS"} · EDIT YOUR COLLECTOR PASS`
                : "COLLECTOR BUILDER PASS · LIVE FIREBASE RTDB"}
            </span>
            <h2 id="join-members-modal-title">
              {isEditing ? (
                <>
                  Edit your <span>Member Pass.</span>
                </>
              ) : (
                <>
                  Mint your <span>Member Pass.</span>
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
          <div className="members-avatar-picker">
            <span className="members-field-label">1. Pick your Polaroid Avatar (or paste photo URL below)</span>
            <div className="members-preset-grid">
              {MEMBER_AVATAR_PRESETS.map(preset => (
                <button
                  type="button"
                  key={preset.id}
                  className={`members-preset-btn ${avatarPreset === preset.id ? "active" : ""}`}
                  onClick={() => setAvatarPreset(preset.id)}
                >
                  <img src={preset.src} alt="" draggable="false" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sy-theme-picker-row">
            <span className="members-field-label">2. Choose your Pass Colorway</span>
            <div className="sy-hull-swatches" role="radiogroup" aria-label="Member card colorway">
              {MEMBER_CARD_THEMES.map(theme => (
                <button
                  type="button"
                  key={theme.id}
                  className={`sy-hull-swatch ${cardTheme === theme.id ? "active" : ""}`}
                  style={{ "--swatch-color": theme.accent }}
                  onClick={() => setCardTheme(theme.id)}
                >
                  <i aria-hidden="true" />
                  <span>{theme.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="members-form-grid">
            <label className="members-field">
              <span className="members-field-label">
                Full Name <em>*</em>
              </span>
              <input
                ref={nameInputRef}
                type="text"
                placeholder="e.g. Aarav Mishra"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </label>

            <label className="members-field">
              <span className="members-field-label">Primary Interest</span>
              <select value={wing} onChange={e => setWing(e.target.value)}>
                {MEMBER_TRACKS.filter(w => w !== "All").map(w => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </label>

            <div className="members-field">
              <label htmlFor="member-course-input" className="members-field-label">
                Course / Branch <em>*</em>
              </label>
              <input
                id="member-course-input"
                type="text"
                placeholder="e.g. B.Tech CSE, BCA, MCA, B.Sc CS"
                value={course}
                onChange={e => setCourse(e.target.value)}
                required
              />
              <div className="members-course-chips" aria-label="Quick course suggestions">
                {COURSE_SUGGESTIONS.map(item => (
                  <button
                    type="button"
                    key={item}
                    className={course === item ? "active" : ""}
                    onClick={() => setCourse(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <label className="members-field">
              <span className="members-field-label">
                College Name <em>*</em>
              </span>
              <input
                type="text"
                placeholder="e.g. NIT Calicut, IET Lucknow, VIT..."
                value={college}
                onChange={e => setCollege(e.target.value)}
                required
              />
            </label>

            <label className="members-field members-field-full">
              <span className="members-field-label">
                Profile Bio / What you’re building or learning <em>*</em>
              </span>
              <input
                type="text"
                maxLength={160}
                placeholder="e.g. Exploring Python, shipping weekend web apps, and learning with the community!"
                value={profileBio}
                onChange={e => setProfileBio(e.target.value)}
                required
              />
            </label>

            <label className="members-field">
              <span className="members-field-label">
                LinkedIn Profile URL <em>*</em>
              </span>
              <input
                type="url"
                placeholder="https://www.linkedin.com/in/your-handle"
                value={linkedin}
                onChange={e => setLinkedin(e.target.value)}
                required
              />
            </label>

            <label className="members-field">
              <span className="members-field-label">
                GitHub Account URL <small className="optional-pill">OPTIONAL</small>
              </span>
              <input
                type="url"
                placeholder="https://github.com/your-username (optional)"
                value={github}
                onChange={e => setGithub(e.target.value)}
              />
            </label>

            <label className="members-field">
              <span className="members-field-label">
                Builder Title <small className="optional-pill">OPTIONAL</small>
              </span>
              <input
                type="text"
                placeholder="e.g. Frontend Tinkerer · 2nd Year"
                value={role}
                onChange={e => setRole(e.target.value)}
              />
            </label>

            <label className="members-field">
              <span className="members-field-label">
                Custom Profile Photo URL <small className="optional-pill">OPTIONAL</small>
              </span>
              <input
                type="url"
                placeholder="https://... (leave blank to use Polaroid sticker)"
                value={customPhotoUrl}
                onChange={e => setCustomPhotoUrl(e.target.value)}
              />
            </label>
          </div>

          {error && (
            <p className="members-form-error" role="alert">
              {error}
            </p>
          )}

          <div className="members-modal-foot">
            <span className="members-foot-note">
              {isEditing
                ? "Changes update your live pass immediately while keeping your cheers & pass number intact!"
                : "Saved live to Firebase Realtime Database so the whole community can connect with you!"}
            </span>
            <div className="members-foot-btns">
              <button type="button" className="button button-ghost-dark" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="button button-red" disabled={submitting}>
                {isEditing ? <Check size={17} /> : <Plus size={17} />}
                {submitting
                  ? isEditing
                    ? "Saving Changes..."
                    : "Minting Pass..."
                  : isEditing
                    ? "Save Changes"
                    : "Mint Member Pass"}
              </button>
            </div>
          </div>
        </form>
          </>
        )}
      </div>
    </div>
  );
}

export function MembersPage({ onNavigate, openFormSignal = 0 }) {
  const [members, setMembers] = useState([]);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTrack, setActiveTrack] = useState("All");
  const [onlyWithGithub, setOnlyWithGithub] = useState(false);
  const [modalOpen, setModalOpen] = useState(() => {
    if (openFormSignal > 0) return true;
    const hash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    const params = new URLSearchParams(window.location.search || "");
    return hash === "join" || hash === "join-form" || hash === "membership" || params.has("join");
  });
  const [justAdded, setJustAdded] = useState(null);
  const [justUpdated, setJustUpdated] = useState(null);
  const [editingMember, setEditingMember] = useState(null);
  const [ownedMemberIds, setOwnedMemberIds] = useState(() => getOwnedMemberIds());
  const voterId = useMemo(() => getVoterId(), []);

  useEffect(() => {
    if (openFormSignal > 0) {
      setEditingMember(null);
      setModalOpen(true);
    }
  }, [openFormSignal]);

  function openCreateModal() {
    setEditingMember(null);
    setModalOpen(true);
  }

  function openEditModal(member) {
    setEditingMember(member);
    setModalOpen(true);
  }

  function handleCloseModal() {
    setModalOpen(false);
    setEditingMember(null);
    const hash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    const params = new URLSearchParams(window.location.search || "");
    if (hash === "join" || hash === "join-form" || hash === "membership" || params.has("join")) {
      window.history.replaceState({}, "", "/members");
    }
  }

  useEffect(() => {
    const unsub = subscribeMembers(list => {
      setMembers(list);
      setIsLiveSynced(true);
    });
    return () => unsub && unsub();
  }, []);

  const distinctColleges = useMemo(() => {
    const set = new Set(members.map(m => m.college.trim().toLowerCase()).filter(Boolean));
    return set.size;
  }, [members]);

  const distinctCourses = useMemo(() => {
    const set = new Set(
      members.map(m => m.course.split("·")[0].trim().toLowerCase()).filter(Boolean)
    );
    return set.size;
  }, [members]);

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return members.filter(member => {
      if (activeTrack !== "All" && member.wing !== activeTrack) {
        return false;
      }
      if (onlyWithGithub && !(member.github && member.github.trim())) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        member.name,
        member.role,
        member.wing,
        member.course,
        member.college,
        member.profileBio,
        member.github || "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [members, activeTrack, onlyWithGithub, searchQuery]);

  async function handleCheer(memberId) {
    await toggleMemberCheer(memberId, voterId);
  }

  return (
    <main className="members-page" id="members-top">
      <section className="members-hero sprue-backdrop">
        <div className="container">
          <div className="members-topbar">
            <a
              href="/"
              className="notes-back-link"
              onClick={e => {
                e.preventDefault();
                onNavigate("/");
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </a>
            <span className="members-directory-stamp">
              <span className={`rtdb-dot ${isLiveSynced ? "online" : ""}`} aria-hidden="true" />
              <Users size={14} />
              {isLiveSynced ? "FLOCK WALL LIVE · FIREBASE RTDB" : "CONNECTING FLOCK..."}
            </span>
          </div>

          <div className="members-hero-grid">
            <div className="members-hero-copy">
              <div className="hero-eyebrow">
                <i /> OPEN STUDENT TECH COMMUNITY · ALL COLLEGES &amp; COURSES
              </div>
              <h1>
                Collector passes <br />
                of <span>the flock.</span>
              </h1>
              <p className="members-hero-lead">
                Zero dummy profiles — every collector pass on this wall belongs to a real student
                builder. Mint your custom lanyard card with your course, college, LinkedIn &amp;
                optional GitHub!
              </p>

              <div className="members-hero-actions">
                <button
                  type="button"
                  className="button button-red"
                  onClick={openCreateModal}
                >
                  <Plus size={18} />
                  Mint Your Member Pass
                </button>
                <a
                  className="button button-light"
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join WhatsApp Community <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            <aside className="members-hero-card members-hero-illustrated" aria-label="Community snapshot">
              <span className="founder-tape" aria-hidden="true" />
              <div className="members-hero-art-frame">
                <img
                  src="/images/illustrations/members-flock-eagle.webp?v=36"
                  width="1280"
                  height="714"
                  alt="Hand-drawn cartoon Garuda eagle in a red scarf and ID pass welcoming student builders and ghost buddies at a cozy Polaroid check-in booth hung with collector passes and warm string lights"
                  draggable="false"
                  loading="eager"
                />
                <span className="members-hero-art-stamp">FLOCK BOOTH · POLAROID CHECK-IN</span>
                <span className="members-hero-art-doodle">every student welcome! 📸</span>
              </div>

              <div className="members-snapshot-head">
                <img
                  className="members-roster-flag-logo"
                  src="/images/garuda-flag-logo.webp?v=40"
                  width="680"
                  height="303"
                  alt=""
                  draggable="false"
                />
                <div>
                  <strong>LIVE BUILDER ROSTER</strong>
                  <span>100% real Firebase passes</span>
                </div>
              </div>
              <div className="members-stats-grid">
                <div>
                  <strong>{String(members.length).padStart(2, "0")}</strong>
                  <span>passes minted</span>
                </div>
                <div>
                  <strong>{String(distinctColleges).padStart(2, "0")}</strong>
                  <span>campuses</span>
                </div>
                <div>
                  <strong>{String(distinctCourses).padStart(2, "0")}</strong>
                  <span>courses</span>
                </div>
                <div>
                  <strong>OPEN</strong>
                  <span>for all students</span>
                </div>
              </div>
              <p className="members-snapshot-note">
                Don’t have a GitHub account yet? No worries — GitHub is completely optional!
              </p>
            </aside>
          </div>
        </div>
      </section>

      <SectionDivider variant="people" note="every builder starts somewhere." compact />

      <section className="members-directory-section section-plum" aria-label="Community members">
        <div className="container">
          {justUpdated && (
            <div className="members-added-banner" role="status">
              <div className="members-added-text">
                <Check size={18} />
                <div>
                  <strong>Your Member Pass ({justUpdated.name}) has been updated!</strong>
                  <span>
                    Saved live in Firebase Realtime Database — your updated profile is live on the
                    wall.
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="members-banner-dismiss"
                onClick={() => setJustUpdated(null)}
                aria-label="Dismiss update notification"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {justAdded && (
            <div className="members-added-banner" role="status">
              <div className="members-added-text">
                <Sparkles size={18} />
                <div>
                  <strong>Welcome to the Flock Wall, {justAdded.name}!</strong>
                  <span>
                    Your collector pass is live on the wall — hop into the official WhatsApp
                    community to connect with fellow student builders!
                  </span>
                </div>
              </div>
              <div className="members-added-actions">
                <a
                  className="button button-red members-banner-btn"
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="community-live-dot" aria-hidden="true" />
                  <span>Join Community</span>
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="members-banner-dismiss"
                  onClick={() => setJustAdded(null)}
                  aria-label="Dismiss welcome banner"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          {members.length > 0 && (
            <div className="members-controls-bar">
              <div className="members-search-box">
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search by name, course (BCA, B.Tech...), college, or interest..."
                  aria-label="Search community members"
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

              <div className="members-filter-row" role="tablist" aria-label="Filter members by interest">
                {MEMBER_TRACKS.map(track => (
                  <button
                    type="button"
                    key={track}
                    role="tab"
                    aria-selected={activeTrack === track}
                    className={`members-filter-pill ${activeTrack === track ? "active" : ""}`}
                    onClick={() => setActiveTrack(track)}
                  >
                    {track}
                  </button>
                ))}
                <button
                  type="button"
                  className={`members-filter-pill github-toggle-pill ${
                    onlyWithGithub ? "active" : ""
                  }`}
                  onClick={() => setOnlyWithGithub(v => !v)}
                  aria-pressed={onlyWithGithub}
                >
                  <GitHubMark />
                  <span>Has GitHub</span>
                </button>
              </div>
            </div>
          )}

          {!isLiveSynced ? (
            <div className="sy-empty-drydock">
              <p className="sy-loading-line">fetching live collector passes...</p>
            </div>
          ) : members.length === 0 ? (
            <div className="sy-empty-drydock mc-empty-campfire">
              <span className="sy-masking-tape" aria-hidden="true" />
              <img
                className="sy-drydock-art"
                src="/images/illustrations/flock-campfire.webp"
                alt="Hand-drawn Garuda and coding friends gathered around a glowing laptop"
                loading="lazy"
                draggable="false"
              />
              <span className="sy-dock-badge">PASS #001 · 100% REAL COMMUNITY WALL</span>
              <h2>
                Claim <span>Collector Pass #001.</span>
              </h2>
              <p>
                No fake filler cards — every pass on this wall is minted live by a real student in
                the community. Pick a Polaroid avatar &amp; colorway, add your course, college, and
                LinkedIn (GitHub is optional!), and start the wall!
              </p>

              <div className="sy-launch-steps">
                <div>
                  <strong>01</strong>
                  <span>Polaroid &amp; Colorway</span>
                </div>
                <div>
                  <strong>02</strong>
                  <span>Course &amp; College</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span>LinkedIn &amp; Optional GitHub</span>
                </div>
              </div>

              <button
                type="button"
                className="button button-red"
                onClick={openCreateModal}
              >
                <HeartHandshake size={18} />
                Mint Pass #001
              </button>
              <span className="sy-hand-callout">pull up the first chair! ↖</span>
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="members-empty-state">
              <img src="/images/illustrations/ghost.webp" alt="" loading="lazy" />
              <h3>No builders matched that filter yet.</h3>
              <p>Clear your search — or be the first student from your college &amp; course!</p>
              <div className="members-empty-actions">
                <button
                  type="button"
                  className="button button-light"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTrack("All");
                    setOnlyWithGithub(false);
                  }}
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  className="button button-red"
                  onClick={openCreateModal}
                >
                  <Plus size={17} /> Mint Your Member Pass
                </button>
              </div>
            </div>
          ) : (
            <div className="mc-cards-grid">
              {filteredMembers.map((member, idx) => (
                <CreativeMemberCard
                  key={member.id}
                  member={member}
                  index={idx}
                  voterId={voterId}
                  isOwner={canUserEditRecord(member, voterId, ownedMemberIds)}
                  onCheer={handleCheer}
                  onEdit={openEditModal}
                />
              ))}

              <article className="member-join-slot-card">
                <img
                  src="/images/illustrations/flock-campfire.webp"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span className="member-slot-kicker">
                  NEXT LANYARD // PASS #{String(members.length + 1).padStart(3, "0")}
                </span>
                <h3>
                  Your pass belongs <span>right here.</span>
                </h3>
                <p>
                  Any college. Any course. Whether you have 50 GitHub repos or haven’t pushed your
                  first commit yet — pull up a chair!
                </p>
                <button
                  type="button"
                  className="button button-red"
                  onClick={openCreateModal}
                >
                  <Plus size={17} />
                  Mint Your Pass
                </button>
              </article>
            </div>
          )}
        </div>
      </section>

      <SectionDivider variant="footer" compact />

      <JoinMembersModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        editingMember={editingMember}
        onAdded={created => {
          setOwnedMemberIds(getOwnedMemberIds());
          setJustAdded(created);
        }}
        onUpdated={updated => {
          setOwnedMemberIds(getOwnedMemberIds());
          setJustUpdated(updated);
        }}
        nextNumber={members.length + 1}
      />
    </main>
  );
}
