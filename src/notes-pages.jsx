import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Eye,
  EyeOff,
  GitBranch,
  Lightbulb,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Terminal,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";
import {
  PYTHON_CHEATSHEET,
  PYTHON_LEVELS,
  PYTHON_MODULES,
  PYTHON_QUIZ,
} from "./notes-python-data.js";
import { C_CHEATSHEET, C_LEVELS, C_MODULES, C_QUIZ } from "./notes-c-data.js";

const REPO_URL = "https://github.com/Tanmay-Tiwaricyber/GARUDA-OSC-web";

const HUB_STICKERS = [
  {
    id: "hub-duck",
    kind: "mascot",
    img: "/images/stickers/dev-duck.webp",
    caption: "rubber duck CEO",
    angle: -7,
  },
  {
    id: "hub-commit",
    kind: "badge",
    theme: "terminal",
    kicker: "GIT LOG // 2:47 AM",
    text: "git commit -m 'fixed fr'",
    angle: 4,
  },
  {
    id: "hub-cat",
    kind: "mascot",
    img: "/images/stickers/dev-cat.webp",
    caption: "senior copy-paster",
    angle: -4,
  },
  {
    id: "hub-chai",
    kind: "badge",
    theme: "gold",
    kicker: "FUEL STATUS",
    text: "powered by chai & Ctrl+Z ☕",
    angle: 6,
  },
  {
    id: "hub-machine",
    kind: "mascot",
    img: "/images/stickers/dev-machine.webp",
    caption: "works on my machine!",
    angle: -6,
  },
];

const PYTHON_STICKER_BREAKS = {
  "py-variables": {
    note: "psst... drag these stickers anywhere on the notes! ↙",
    stickers: [
      {
        id: "py-st-duck",
        kind: "mascot",
        img: "/images/stickers/dev-duck.webp",
        caption: "explain your bug to me",
        angle: -8,
      },
      {
        id: "py-st-print",
        kind: "badge",
        theme: "crimson",
        kicker: "REAL DEBUGGER",
        text: 'print("HERE 1") // classic 😂',
        angle: 4,
      },
      {
        id: "py-st-spaces",
        kind: "badge",
        theme: "gold",
        kicker: "PEP-8 PEACE TREATY",
        text: "4 spaces > tabs",
        angle: -5,
      },
    ],
  },
  "py-conditionals": {
    note: "brain break! grab & stick a badge ↘",
    stickers: [
      {
        id: "py-st-machine",
        kind: "mascot",
        img: "/images/stickers/dev-machine.webp",
        caption: "works on my laptop!",
        angle: 6,
      },
      {
        id: "py-st-indent",
        kind: "badge",
        theme: "terminal",
        kicker: "ACHIEVEMENT UNLOCKED",
        text: "IndentationError survivor 🏆",
        angle: -4,
      },
      {
        id: "py-st-chai",
        kind: "badge",
        theme: "emerald",
        kicker: "INFINITE LOOP",
        text: "while awake: ship_code()",
        angle: 5,
      },
    ],
  },
  "py-lists-tuples": {
    note: "halfway to pro! drag your favorite sticker ↙",
    stickers: [
      {
        id: "py-st-cat",
        kind: "mascot",
        img: "/images/stickers/dev-cat.webp",
        caption: "Ctrl+C · Ctrl+V certified",
        angle: -5,
      },
      {
        id: "py-st-dict",
        kind: "badge",
        theme: "cobalt",
        kicker: "BIG-O FLEX",
        text: "dict lookup go brrr O(1) ⚡",
        angle: 5,
      },
      {
        id: "py-st-zero",
        kind: "badge",
        theme: "crimson",
        kicker: "ARRAY LAW #0",
        text: "counting starts at 0!",
        angle: -6,
      },
    ],
  },
  "py-comprehensions-decorators": {
    note: "advanced zone unlocked — decorate your notes! ↘",
    stickers: [
      {
        id: "py-st-bug",
        kind: "mascot",
        img: "/images/stickers/dev-bug.webp",
        caption: "not a bug, a feature™",
        angle: 7,
      },
      {
        id: "py-st-anti",
        kind: "badge",
        theme: "emerald",
        kicker: "PYTHON EASTER EGG",
        text: "import antigravity 🚀",
        angle: -5,
      },
      {
        id: "py-st-ship",
        kind: "badge",
        theme: "gold",
        kicker: "HACKATHON RULE",
        text: "done > perfect at 3 AM",
        angle: 4,
      },
    ],
  },
};

const C_STICKER_BREAKS = {
  "c-variables-types": {
    note: "psst... ye stickers draggable hain — kahi bhi chipkao! ↙",
    stickers: [
      {
        id: "c-st-duck",
        kind: "mascot",
        img: "/images/stickers/dev-duck.webp",
        caption: "did you forget ';'?",
        angle: -7,
      },
      {
        id: "c-st-semi",
        kind: "badge",
        theme: "gold",
        kicker: "LINE 42 PANIC",
        text: "expected ';' before '}' 😅",
        angle: 5,
      },
      {
        id: "c-st-wall",
        kind: "badge",
        theme: "emerald",
        kicker: "PRO MOVE",
        text: "gcc -Wall saved my viva",
        angle: -4,
      },
    ],
  },
  "c-loops": {
    note: "loop break! drag a dev sticker onto your fav chapter ↘",
    stickers: [
      {
        id: "c-st-machine",
        kind: "mascot",
        img: "/images/stickers/dev-machine.webp",
        caption: "compiled on 1st try!!",
        angle: 6,
      },
      {
        id: "c-st-segfault",
        kind: "badge",
        theme: "terminal",
        kicker: "CLASSIC C MOMENT",
        text: "Segmentation fault (core dumped) 💀",
        angle: -3,
      },
      {
        id: "c-st-scanf",
        kind: "badge",
        theme: "crimson",
        kicker: "NEVER FORGET",
        text: "scanf needs &address!",
        angle: 5,
      },
    ],
  },
  "c-pointers": {
    note: "you survived Pointers!! grab a trophy sticker ↙",
    stickers: [
      {
        id: "c-st-cat",
        kind: "mascot",
        img: "/images/stickers/dev-cat.webp",
        caption: "pointer wizard",
        angle: -5,
      },
      {
        id: "c-st-ptr",
        kind: "badge",
        theme: "cobalt",
        kicker: "GALAXY BRAIN",
        text: "int ***ptr // trust me bro 🧠",
        angle: 4,
      },
      {
        id: "c-st-decay",
        kind: "badge",
        theme: "gold",
        kicker: "C SECRET",
        text: "arr[i] == *(arr + i) 🤯",
        angle: -6,
      },
    ],
  },
  "c-dynamic-memory": {
    note: "heap master zone — drag & customize! ↘",
    stickers: [
      {
        id: "c-st-bug",
        kind: "mascot",
        img: "/images/stickers/dev-bug.webp",
        caption: "undocumented feature™",
        angle: 7,
      },
      {
        id: "c-st-free",
        kind: "badge",
        theme: "crimson",
        kicker: "HEAP HYGIENE",
        text: "every malloc() deserves free() 🧹",
        angle: -4,
      },
      {
        id: "c-st-zero-warn",
        kind: "badge",
        theme: "emerald",
        kicker: "PURE DOPAMINE",
        text: "0 errors, 0 warnings ✨",
        angle: 5,
      },
    ],
  },
};

function DraggableDevSticker({ sticker, position, setPosition, boundarySelector }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      startX: e.clientX,
      startY: e.clientY,
      dx: position.x,
      dy: position.y,
    };
    setDragging(true);
  }

  function onPointerMove(e) {
    if (!drag.current || !ref.current) return;
    const host = ref.current.closest(boundarySelector) || document.body;
    const rect = ref.current.getBoundingClientRect();
    const bounds = host.getBoundingClientRect();

    let x = drag.current.dx + (e.clientX - drag.current.startX);
    let y = drag.current.dy + (e.clientY - drag.current.startY);

    const baseX = rect.left - position.x;
    const baseY = rect.top - position.y;

    const minX = bounds.left + 6 - baseX;
    const maxX = bounds.right - rect.width - 6 - baseX;
    const minY = bounds.top + 6 - baseY;
    const maxY = bounds.bottom - rect.height - 6 - baseY;

    x = Math.max(minX, Math.min(maxX, x));
    y = Math.max(minY, Math.min(maxY, y));
    setPosition({ x, y });
  }

  function onPointerUp(e) {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    drag.current = null;
    setDragging(false);
  }

  function onKeyDown(e) {
    if (e.key === "Home" || e.key === "Escape") {
      e.preventDefault();
      setPosition({ x: 0, y: 0 });
      return;
    }
    const delta = {
      ArrowLeft: [-14, 0],
      ArrowRight: [14, 0],
      ArrowUp: [0, -14],
      ArrowDown: [0, 14],
    }[e.key];
    if (delta) {
      e.preventDefault();
      setPosition(prev => ({ x: prev.x + delta[0], y: prev.y + delta[1] }));
    }
  }

  const moved = position.x !== 0 || position.y !== 0;

  return (
    <button
      ref={ref}
      type="button"
      className={`dev-drag-sticker ${
        sticker.kind === "mascot" ? "dev-sticker-mascot" : `dev-sticker-badge badge-${sticker.theme}`
      } ${dragging ? "is-dragging" : ""} ${moved ? "is-moved" : ""}`}
      style={{
        "--st-angle": `${sticker.angle || 0}deg`,
        "--st-dx": `${position.x}px`,
        "--st-dy": `${position.y}px`,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      onDoubleClick={() => setPosition({ x: 0, y: 0 })}
      title="Drag me anywhere! (Double-click to snap back)"
      aria-label={`Draggable developer sticker: ${
        sticker.caption || sticker.text
      }. Use mouse, touch, or arrow keys to move; double-click to reset.`}
    >
      {sticker.kind === "mascot" ? (
        <>
          <img src={sticker.img} alt="" draggable="false" />
          <span className="dev-mascot-caption">{sticker.caption}</span>
        </>
      ) : (
        <span className="dev-badge-inner">
          <small>{sticker.kicker}</small>
          <strong>{sticker.text}</strong>
        </span>
      )}
    </button>
  );
}

export function StickerBreakZone({ note, stickers, positions, setStickerPos, onResetAll, hasMovedAny, boundarySelector }) {
  return (
    <div className="notes-sticker-zone" aria-label="Interactive draggable developer stickers">
      <div className="notes-sticker-zone-top">
        <span className="notes-sticker-hint">{note}</span>
        {hasMovedAny && (
          <button type="button" className="notes-sticker-reset" onClick={onResetAll}>
            ↺ reset stickers
          </button>
        )}
      </div>
      <div className="notes-sticker-tray">
        {stickers.map(st => (
          <DraggableDevSticker
            key={st.id}
            sticker={st}
            position={positions[st.id] || { x: 0, y: 0 }}
            setPosition={val => setStickerPos(st.id, val)}
            boundarySelector={boundarySelector}
          />
        ))}
      </div>
    </div>
  );
}

const TRACK_CONFIGS = {
  python: {
    key: "python",
    route: "/notes/python",
    storageKey: "garuda-python-notes-done-v2",
    trackBadge: "TRACK 01 // ZERO TO ADVANCED",
    levelBadge: "Zero Experience → Advanced",
    sticker: "/images/stickers/python.webp",
    stickerAlt: "Python logo sticker",
    title: "Python Notes",
    subtitle: "PYTHON 3.12+ · BASICS, LOGIC, DSA, OOP, FILES & ASYNC",
    cardDesc:
      "Written so even a Day-1 beginner understands every line — starting from print() and labeled variable boxes all the way to O(1) dictionaries, recursion, decorators, classes, JSON APIs, and async Python.",
    heroLead:
      "Start with zero coding background and climb step-by-step from Level 1 Basics to Level 4 Advanced Python — with plain-English analogies, line-by-line walkthroughs, common beginner mistakes, mini challenges, and draggable dev stickers!",
    readEstimate: "~65 min Full Track",
    levels: PYTHON_LEVELS,
    modules: PYTHON_MODULES,
    stickerBreaks: PYTHON_STICKER_BREAKS,
    cheatsheetTitle: "Python Data Structures Big-O Cheat Sheet",
    cheatsheetDesc:
      "Quickly compare Python's core containers before solving lab problems, hackathons, or coding interviews.",
    cheatsheetHeaders: ["Type", "Example", "Lookup (in)", "Insert / Append", "Mutable?", "Best Used For"],
    cheatsheetRows: PYTHON_CHEATSHEET,
    quiz: PYTHON_QUIZ,
    accentClass: "track-python",
  },
  c: {
    key: "c",
    route: "/notes/c",
    storageKey: "garuda-c-notes-done-v2",
    trackBadge: "TRACK 02 // SYSTEMS & POINTERS",
    levelBadge: "Zero Experience → Systems Pro",
    sticker: "/images/stickers/c.webp",
    stickerAlt: "C programming language logo sticker",
    title: "C Language Notes",
    subtitle: "ISO C17 · COMPILATION, ARRAYS, POINTERS, STRUCTS & HEAP MEMORY",
    cardDesc:
      "Built for 1st-year CS labs and hardcore builders alike — understand how gcc compiles C, why scanf needs &, conquer Pointers (& and *) without fear, and master structs, malloc/free, and multi-file C.",
    heroLead:
      "Master C from your very first #include <stdio.h> to confident pointer arithmetic, Linked List structs, and Heap memory management — explained with real-world RAM analogies and draggable C dev stickers!",
    readEstimate: "~70 min Full Track",
    levels: C_LEVELS,
    modules: C_MODULES,
    stickerBreaks: C_STICKER_BREAKS,
    cheatsheetTitle: "C Data Types, Sizes & Format Specifiers Reference",
    cheatsheetDesc:
      "Keep exact byte sizes (64-bit Linux/macOS) and printf / scanf format specifiers at your fingertips.",
    cheatsheetHeaders: ["Type", "Typical Size", "Format Specifier", "Range / Precision", "Signed?", "Common Use"],
    cheatsheetRows: C_CHEATSHEET,
    quiz: C_QUIZ,
    accentClass: "track-c",
  },
};

function getLevelBadgeClass(category) {
  if (category.startsWith("Level 1")) return "lvl-1";
  if (category.startsWith("Level 2")) return "lvl-2";
  if (category.startsWith("Level 3")) return "lvl-3";
  return "lvl-4";
}

function readSavedIds(storageKey) {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function CodeSnippet({ title, code, output }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="py-code-card">
      <div className="py-code-topbar">
        <div className="py-code-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="py-code-filename">
          <Terminal size={13} /> {title}
        </span>
        <button type="button" className="py-copy-btn" onClick={handleCopy}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy code"}
        </button>
      </div>
      <pre className="py-code-pre">
        <code>{code}</code>
      </pre>
      {output && (
        <div className="py-output-box">
          <span className="py-output-label">OUTPUT // terminal</span>
          <pre>{output}</pre>
        </div>
      )}
    </div>
  );
}

function PracticeBox({ practice }) {
  const [open, setOpen] = useState(false);
  if (!practice) return null;

  return (
    <div className="py-practice-box">
      <div className="py-practice-head">
        <span className="py-practice-label">
          <Target size={15} /> TRY IT YOURSELF
        </span>
        <button
          type="button"
          className="py-solution-btn"
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
        >
          {open ? <EyeOff size={13} /> : <Eye size={13} />}
          {open ? "Hide Solution" : "Show Solution"}
        </button>
      </div>
      <p className="py-practice-prompt">{practice.prompt}</p>
      {open && (
        <pre className="py-practice-solution">
          <code>{practice.solution}</code>
        </pre>
      )}
    </div>
  );
}

export function NotesHubPage({ onNavigate }) {
  const [query, setQuery] = useState("");
  const [progressMap, setProgressMap] = useState({ python: [], c: [] });
  const [stickerPos, setStickerPosState] = useState({});

  function updateStickerPos(id, val) {
    setStickerPosState(prev => ({
      ...prev,
      [id]: typeof val === "function" ? val(prev[id] || { x: 0, y: 0 }) : val,
    }));
  }

  const hasMovedStickers = Object.values(stickerPos).some(p => p && (p.x !== 0 || p.y !== 0));

  useEffect(() => {
    setProgressMap({
      python: readSavedIds(TRACK_CONFIGS.python.storageKey),
      c: readSavedIds(TRACK_CONFIGS.c.storageKey),
    });
  }, []);

  const tracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [TRACK_CONFIGS.python, TRACK_CONFIGS.c].filter(t => {
      if (!q) return true;
      const haystack = [
        t.title,
        t.subtitle,
        t.cardDesc,
        ...t.modules.map(m => `${m.title} ${m.summary} ${m.category} ${m.analogy}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const totalChapters = PYTHON_MODULES.length + C_MODULES.length;

  return (
    <main className="notes-page" id="notes-top">
      <section className="notes-hero sprue-backdrop">
        <div className="container notes-hero-inner">
          <button
            type="button"
            className="notes-back-pill"
            onClick={() => onNavigate("/")}
          >
            <ArrowLeft size={15} /> Back to Garuda Club Home
          </button>

          <div className="hero-eyebrow">
<<<<<<< HEAD
            <i /> GARUDA CLUB · OPEN SOURCE / BEGINNER TO ADVANCED VAULT
=======
            <i /> GARUDA CLUB · MIPS KANPUR / BEGINNER TO ADVANCED VAULT
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
          </div>
          <h1>
            Field notes for <br />
            <span>curious builders.</span>
          </h1>
          <p className="notes-hero-lead">
            Written in plain, beginner-friendly language with real-life analogies — taking you
            step-by-step from your very first line of code all the way to pointers, OOP, DSA, and
            hackathon-ready mastery.
          </p>

          <div className="notes-roadmap-strip" aria-label="4-step learning progression">
            <span className="roadmap-step lvl-1">01 Absolute Basics</span>
            <span className="roadmap-arrow" aria-hidden="true">→</span>
            <span className="roadmap-step lvl-2">02 Core Logic</span>
            <span className="roadmap-arrow" aria-hidden="true">→</span>
            <span className="roadmap-step lvl-3">03 DSA &amp; Pointers</span>
            <span className="roadmap-arrow" aria-hidden="true">→</span>
            <span className="roadmap-step lvl-4">04 Advanced Pro</span>
          </div>

          <div className="notes-search-bar">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search Python or C topics (e.g. pointers, loops, scanf, dictionary, OOP)..."
              aria-label="Search club notes"
            />
            {query && (
              <button type="button" className="notes-clear-btn" onClick={() => setQuery("")}>
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      <SectionDivider variant="hello" note="pick Python or C & start from zero." compact />

      <section className="notes-catalog section section-plum sprue-backdrop" aria-labelledby="catalog-heading">
        <div className="container">
          <div className="notes-section-head">
            <div>
              <div className="section-kicker">
                <span>01</span> / COMPLETE HANDBOOKS
              </div>
              <h2 id="catalog-heading">
                Club <span className="red-word">Notes.</span>
              </h2>
            </div>
            <span className="notes-count-pill">
              <BookOpen size={15} /> 02 Live Tracks · {totalChapters} Chapters
            </span>
          </div>

          <StickerBreakZone
            note="grab & drag any dev sticker anywhere on this page! ↙"
            stickers={HUB_STICKERS}
            positions={stickerPos}
            setStickerPos={updateStickerPos}
            onResetAll={() => setStickerPosState({})}
            hasMovedAny={hasMovedStickers}
            boundarySelector=".notes-page"
          />

          {tracks.length === 0 ? (
            <div className="notes-empty-state" style={{ marginTop: 36 }}>
              <h3>No handbooks matched “{query}”.</h3>
              <p>Try searching for Python, C, pointers, arrays, functions, structs, or OOP.</p>
              <button type="button" className="button button-light" onClick={() => setQuery("")}>
                Show All Handbooks
              </button>
            </div>
          ) : (
            <div className="notes-tracks-two-col">
              {tracks.map((track, idx) => {
                const doneCount = (progressMap[track.key] || []).length;
                return (
                  <article
                    key={track.key}
                    className={`note-track-card note-track-featured ${track.accentClass}`}
                  >
                    <span className="founder-tape" aria-hidden="true" />

                    <div className="note-card-header">
                      <span className="note-track-badge">
                        <Sparkles size={13} /> {track.trackBadge}
                      </span>
                      <span className="note-level-pill">{track.levelBadge}</span>
                    </div>

                    <div className="note-card-identity">
                      <div className={`note-sticker-box sticker-box-${track.key}`}>
                        <img src={track.sticker} alt={track.stickerAlt} draggable="false" />
                      </div>
                      <div>
                        <h3>
                          <a
                            href={track.route}
                            onClick={e => {
                              e.preventDefault();
                              onNavigate(track.route);
                            }}
                          >
                            {track.title}
                            <span>.</span>
                          </a>
                        </h3>
                        <p className="note-card-sub">{track.subtitle}</p>
                      </div>
                    </div>

                    <p className="note-card-desc">{track.cardDesc}</p>

                    <div className="note-level-summary">
                      {track.levels.slice(1).map(lvl => (
                        <span key={lvl} className={`note-lvl-chip ${getLevelBadgeClass(lvl)}`}>
                          {lvl}
                        </span>
                      ))}
                    </div>

                    <div className="note-chapter-Jumpers" aria-label={`Jump to ${track.title} chapter`}>
                      {track.modules.slice(0, 5).map(mod => (
                        <a
                          key={mod.id}
                          href={`${track.route}#${mod.id}`}
                          className="note-chapter-chip"
                          onClick={e => {
                            e.preventDefault();
                            onNavigate(track.route, mod.id);
                          }}
                        >
                          <span>{mod.num}</span> {mod.title.split("(")[0].split("&")[0].trim()}
                        </a>
                      ))}
                      <a
                        href={track.route}
                        className="note-chapter-chip note-chapter-more"
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(track.route);
                        }}
                      >
                        +{track.modules.length - 5} more chapters →
                      </a>
                    </div>

                    <div className="note-card-metrics">
                      <span>
                        <BookOpen size={15} /> {track.modules.length} Step-by-Step Modules
                      </span>
                      <span>
                        <Lightbulb size={15} /> Real-Life Analogies &amp; Fixes
                      </span>
                      <span>
                        <Clock size={15} /> {track.readEstimate}
                      </span>
                    </div>

                    {doneCount > 0 && (
                      <div className="note-progress-mini">
                        <div className="note-progress-mini-top">
                          <span>Your saved progress</span>
                          <strong>
                            {doneCount} / {track.modules.length} completed
                          </strong>
                        </div>
                        <div className="note-progress-bar">
                          <div
                            style={{
                              width: `${Math.round((doneCount / track.modules.length) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="note-card-actions">
                      <a
                        href={track.route}
                        className="button button-red note-open-btn"
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(track.route);
                        }}
                      >
                        Open {track.title} <ArrowUpRight size={19} />
                      </a>
                      <span className="note-hand-tag">
                        {idx === 0 ? "beginner favorite! ↖" : "core CS powerhouse! ↖"}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <aside className="note-contribute-banner">
            <div className="note-contribute-copy">
              <span className="note-track-badge note-badge-muted">
<<<<<<< HEAD
                <GitBranch size={13} /> OPEN SOURCE LEARNING VAULT · STUDENT COMMUNITY
=======
                <GitBranch size={13} /> OPEN SOURCE LEARNING VAULT · MIPS KANPUR
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
              </span>
              <h3>
                Want to contribute the <span>next handbook?</span>
              </h3>
              <p>
                Every note here is open source and built by students for students. Open a pull
                request on GitHub to add Linux, Git, JavaScript, Data Structures, or Web Dev notes!
              </p>
            </div>
            <a
              className="button button-light"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Contribute on GitHub <ArrowUpRight size={18} />
            </a>
          </aside>
        </div>
      </section>

      <SectionDivider variant="footer" compact />
    </main>
  );
}

export function TrackNotesPage({ trackKey = "python", onNavigate, initialTopic }) {
  const cfg = TRACK_CONFIGS[trackKey] || TRACK_CONFIGS.python;
  const otherTrack = trackKey === "python" ? TRACK_CONFIGS.c : TRACK_CONFIGS.python;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [doneIds, setDoneIds] = useState(() => readSavedIds(cfg.storageKey));
  const [quizChoices, setQuizChoices] = useState({});
  const [stickerPos, setStickerPosState] = useState({});

  function updateStickerPos(id, val) {
    setStickerPosState(prev => ({
      ...prev,
      [id]: typeof val === "function" ? val(prev[id] || { x: 0, y: 0 }) : val,
    }));
  }

  const hasMovedStickers = Object.values(stickerPos).some(p => p && (p.x !== 0 || p.y !== 0));

  useEffect(() => {
    setSearch("");
    setCategory("All");
    setDoneIds(readSavedIds(cfg.storageKey));
    setQuizChoices({});
    setStickerPosState({});
  }, [cfg.storageKey]);

  useEffect(() => {
    if (!initialTopic) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(initialTopic);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => clearTimeout(timer);
  }, [initialTopic, trackKey]);

  function toggleDone(id) {
    setDoneIds(prev => {
      const next = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      try {
        localStorage.setItem(cfg.storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function resetProgress() {
    setDoneIds([]);
    try {
      localStorage.removeItem(cfg.storageKey);
    } catch {}
  }

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cfg.modules.filter(mod => {
      const catOk = category === "All" || mod.category === category;
      if (!catOk) return false;
      if (!q) return true;
      const text = [
        mod.num,
        mod.title,
        mod.summary,
        mod.analogy,
        mod.code,
        mod.mistake,
        ...(mod.points || []),
        ...(mod.lineByLine || []),
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(q);
    });
  }, [cfg.modules, search, category]);

  const progressPct = Math.round((doneIds.length / cfg.modules.length) * 100);
  const showInterludeStickers = !search.trim() && category === "All";

  return (
    <main className={`py-notes-page ${cfg.accentClass}`} id="track-notes-top">
      {hasMovedStickers && (
        <button
          type="button"
          className="floating-sticker-reset"
          onClick={() => setStickerPosState({})}
        >
          ↺ Reset dragged stickers
        </button>
      )}

      <section className="py-hero sprue-backdrop">
        <div className="container">
          <div className="py-topbar-row">
            <nav className="py-breadcrumbs" aria-label="Breadcrumb">
              <a
                href="/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate("/");
                }}
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/notes"
                onClick={e => {
                  e.preventDefault();
                  onNavigate("/notes");
                }}
              >
                Notes
              </a>
              <span aria-hidden="true">/</span>
              <strong aria-current="page">{cfg.title}</strong>
            </nav>

            <a
              href={otherTrack.route}
              className="py-switch-track-pill"
              onClick={e => {
                e.preventDefault();
                onNavigate(otherTrack.route);
              }}
            >
              <img src={otherTrack.sticker} alt="" />
              Switch to {otherTrack.title} →
            </a>
          </div>

          <div className="py-hero-grid">
            <div className="py-hero-main">
              <div className="py-hero-badge-row">
                <img
                  className="py-hero-sticker"
                  src={cfg.sticker}
                  alt={cfg.stickerAlt}
                  draggable="false"
                />
                <div>
                  <span className="py-kicker">GARUDA CLUB · {cfg.trackBadge}</span>
                  <h1>
                    {trackKey === "python" ? (
                      <>
                        Python <span>Notes.</span>
                      </>
                    ) : (
                      <>
                        C Language <span>Notes.</span>
                      </>
                    )}
                  </h1>
                </div>
              </div>
              <p className="py-hero-lead">{cfg.heroLead}</p>

              <div className="py-controls-row">
                <div className="py-search-box">
                  <Search size={17} aria-hidden="true" />
                  <input
                    type="search"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder={
                      trackKey === "python"
                        ? "Search chapters, analogies, or syntax (e.g. input, slice, dict, class)..."
                        : "Search C topics, analogies, or syntax (e.g. scanf, pointer, struct, malloc)..."
                    }
                    aria-label={`Filter ${cfg.title}`}
                  />
                  {search && (
                    <button type="button" className="notes-clear-btn" onClick={() => setSearch("")}>
                      Clear
                    </button>
                  )}
                </div>

                <div className="py-cat-pills" role="tablist" aria-label="Filter by difficulty level">
                  {cfg.levels.map(lvl => (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={category === lvl}
                      className={`py-cat-pill ${category === lvl ? "active" : ""}`}
                      onClick={() => setCategory(lvl)}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <aside className="py-progress-card" aria-label="Study progress">
              <div className="py-progress-top">
                <span>YOUR STUDY PROGRESS</span>
                <strong>{progressPct}%</strong>
              </div>
              <div className="note-progress-bar">
                <div style={{ width: `${progressPct}%` }} />
              </div>
              <p>
                <strong>{doneIds.length}</strong> of <strong>{cfg.modules.length}</strong> modules
                completed (Basic → Advanced).
              </p>
              <div className="py-progress-actions">
                <button
                  type="button"
                  className="py-back-notes-btn"
                  onClick={() => onNavigate("/notes")}
                >
                  <ArrowLeft size={15} /> All Notes
                </button>
                {doneIds.length > 0 && (
                  <button type="button" className="py-reset-btn" onClick={resetProgress}>
                    <RotateCcw size={13} /> Reset
                  </button>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-body section-plum sprue-backdrop">
        <div className="container py-layout">
          <aside className="py-sidebar" aria-label={`${cfg.title} chapters table of contents`}>
            <div className="py-toc-card">
              <div className="py-toc-head">
                <span>ROADMAP ({cfg.modules.length} CHAPTERS)</span>
              </div>
              <nav className="py-toc-list">
                {cfg.modules.map(mod => {
                  const isDone = doneIds.includes(mod.id);
                  return (
                    <a
                      key={mod.id}
                      href={`#${mod.id}`}
                      className={`py-toc-link ${isDone ? "done" : ""}`}
                    >
                      <span className="py-toc-num">{mod.num}</span>
                      <span className="py-toc-title">{mod.title}</span>
                      {isDone && <CheckCircle2 size={15} className="py-toc-check" />}
                    </a>
                  );
                })}
                <a href="#track-cheatsheet" className="py-toc-link py-toc-extra">
                  <span className="py-toc-num">★</span>
                  <span className="py-toc-title">Quick Cheat Sheet</span>
                </a>
                <a href="#track-quiz" className="py-toc-link py-toc-extra">
                  <span className="py-toc-num">?</span>
                  <span className="py-toc-title">5-Question Recall Quiz</span>
                </a>
              </nav>
            </div>
          </aside>

          <div className="py-content-col">
            {filteredModules.length === 0 ? (
              <div className="notes-empty-state">
                <h3>No chapters matched your filter.</h3>
                <p>Reset the search or level filter to view all {cfg.modules.length} chapters.</p>
                <button
                  type="button"
                  className="button button-light"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredModules.map(mod => {
                const isDone = doneIds.includes(mod.id);
                const breakPack = showInterludeStickers ? cfg.stickerBreaks?.[mod.id] : null;
                return (
                  <React.Fragment key={mod.id}>
                    <article
                      id={mod.id}
                      className={`py-module-card ${isDone ? "is-done" : ""}`}
                    >
                      <div className="py-module-top">
                        <div className="py-module-meta">
                          <span className="py-mod-num">CHAPTER {mod.num}</span>
                          <span className={`py-mod-lvl ${getLevelBadgeClass(mod.category)}`}>
                            {mod.category}
                          </span>
                          <span className="py-mod-time">
                            <Clock size={13} /> {mod.readTime}
                          </span>
                        </div>
                        <button
                          type="button"
                          className={`py-done-toggle ${isDone ? "checked" : ""}`}
                          onClick={() => toggleDone(mod.id)}
                        >
                          <CheckCircle2 size={16} />
                          {isDone ? "Completed" : "Mark complete"}
                        </button>
                      </div>

                      <h2>{mod.title}</h2>
                      <p className="py-mod-summary">{mod.summary}</p>

                      {mod.analogy && (
                        <div className="py-analogy-box">
                          <div className="py-analogy-head">
                            <Lightbulb size={16} />
                            <span>IN SIMPLE WORDS (REAL-LIFE ANALOGY)</span>
                          </div>
                          <p>{mod.analogy}</p>
                        </div>
                      )}

                      <ul className="py-mod-points">
                        {mod.points.map(pt => (
                          <li key={pt}>
                            <Check size={16} />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <CodeSnippet title={mod.codeTitle} code={mod.code} output={mod.output} />

                      {mod.lineByLine && mod.lineByLine.length > 0 && (
                        <div className="py-walkthrough-box">
                          <span className="py-walkthrough-title">
                            <Code2 size={14} /> Step-by-Step Code Walkthrough:
                          </span>
                          <ul>
                            {mod.lineByLine.map(step => (
                              <li key={step}>{step}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {mod.mistake && (
                        <div className="py-mistake-box">
                          <AlertTriangle size={16} />
                          <div>
                            <strong>Common Beginner Mistake:</strong> {mod.mistake}
                          </div>
                        </div>
                      )}

                      <PracticeBox practice={mod.practice} />
                    </article>

                    {breakPack && (
                      <StickerBreakZone
                        note={breakPack.note}
                        stickers={breakPack.stickers}
                        positions={stickerPos}
                        setStickerPos={updateStickerPos}
                        onResetAll={() => setStickerPosState({})}
                        hasMovedAny={hasMovedStickers}
                        boundarySelector=".py-notes-page"
                      />
                    )}
                  </React.Fragment>
                );
              })
            )}

            <section className="py-module-card py-cheatsheet-card" id="track-cheatsheet">
              <div className="py-module-meta">
                <span className="py-mod-num">QUICK REFERENCE</span>
                <span className="py-mod-cat">Exam, Lab Viva &amp; Hackathon Ready</span>
              </div>
              <h2>{cfg.cheatsheetTitle}</h2>
              <p className="py-mod-summary">{cfg.cheatsheetDesc}</p>

              <div className="py-table-wrap">
                <table className="py-table">
                  <thead>
                    <tr>
                      {cfg.cheatsheetHeaders.map(h => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cfg.cheatsheetRows.map(row => (
                      <tr key={row.col1}>
                        <td>
                          <code>{row.col1}</code>
                        </td>
                        <td>
                          <code>{row.col2}</code>
                        </td>
                        <td>{row.col3}</td>
                        <td>{row.col4}</td>
                        <td>{row.col5}</td>
                        <td>{row.col6}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="py-module-card py-quiz-card" id="track-quiz">
              <div className="py-module-meta">
                <span className="py-mod-num">SELF CHECK</span>
                <span className="py-mod-cat">{cfg.quiz.length} Progressive Questions</span>
              </div>
              <h2>Test Your {trackKey === "python" ? "Python" : "C Language"} Understanding</h2>
              <p className="py-mod-summary">
                Tap an answer on each question — every option explains the why in plain English!
              </p>

              <div className="py-quiz-list">
                {cfg.quiz.map((item, qIdx) => {
                  const picked = quizChoices[qIdx];
                  const answered = picked !== undefined;
                  const isCorrect = picked === item.answer;
                  return (
                    <div className="py-quiz-item" key={item.q}>
                      <h3>
                        <span>Q{qIdx + 1}.</span> {item.q}
                      </h3>
                      <div className="py-quiz-options">
                        {item.options.map((opt, oIdx) => {
                          let cls = "py-quiz-opt";
                          if (answered) {
                            if (oIdx === item.answer) cls += " correct";
                            else if (oIdx === picked) cls += " wrong";
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              className={cls}
                              onClick={() =>
                                setQuizChoices(prev => ({ ...prev, [qIdx]: oIdx }))
                              }
                            >
                              <code>{opt}</code>
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <p className={`py-quiz-feedback ${isCorrect ? "ok" : "nope"}`}>
                          <strong>{isCorrect ? "Spot on!" : "Here's why:"}</strong> {item.explain}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="py-next-track-cta">
                <div>
                  <span>READY FOR ANOTHER TRACK?</span>
                  <h4>Explore {otherTrack.title} (Basic → Advanced)</h4>
                </div>
                <a
                  href={otherTrack.route}
                  className="button button-red"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(otherTrack.route);
                  }}
                >
                  Open {otherTrack.title} <ArrowUpRight size={18} />
                </a>
              </div>
            </section>
          </div>
        </div>
      </section>

      <SectionDivider variant="footer" compact />
    </main>
  );
}
