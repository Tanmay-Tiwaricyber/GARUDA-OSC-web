import React, { useId } from "react";

const dividerConfigs = {
  hello: {
    art: "loop-climber",
    side: "left",
    fade: "hero-to-plum",
    noteSide: "right",
  },
  build: {
    art: "terminal",
    side: "right",
    fade: "plum-to-dark",
    noteSide: "left",
  },
  flight: {
    art: "buddy-road",
    side: "wide",
    fade: "dark-to-plum",
    noteSide: "right",
  },
  weird: {
    art: "loop-climber",
    side: "right-flip",
    fade: "plum-to-dark",
    noteSide: "left",
  },
  people: {
    art: "garuda-fly",
    side: "left",
    fade: "dark-to-plum",
    noteSide: "right",
  },
  questions: {
    art: "terminal",
    side: "left",
    fade: "plum-to-berry",
    noteSide: "right",
  },
  launch: {
    art: "loop-climber",
    side: "left",
    fade: "berry-to-crimson",
    noteSide: "right",
  },
  footer: {
    art: null,
    side: "none",
    fade: "crimson-to-obsidian",
    noteSide: "right",
  },
};

const ART_DIMENSIONS = {
  "buddy-road": [1792, 557],
  "loop-climber": [665, 414],
  terminal: [948, 865],
  "garuda-fly": [790, 727],
};

export default function SectionDivider({ variant = "hello", note, compact = false }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const cfg = dividerConfigs[variant] || dividerConfigs.hello;
  const patternId = `scallop-${variant}-${uid}`;
  const dims = cfg.art ? ART_DIMENSIONS[cfg.art] : null;

  return (
    <div
      className={`section-divider divider-${variant} fade-${cfg.fade} ${compact ? "divider-compact" : ""}`}
      aria-hidden="true"
    >
      <div className="divider-glow" />
      <svg className="divider-scallop" width="100%" height="76">
        <defs>
          <pattern id={patternId} width="168" height="76" patternUnits="userSpaceOnUse">
            <path
              className="scallop-fill-bottom"
              d="M0 36 C 42 12, 42 12, 84 36 C 126 60, 126 60, 168 36 L 168 76 L 0 76 Z"
            />
            <path
              className="scallop-band"
              d="M0 28 C 42 4, 42 4, 84 28 C 126 52, 126 52, 168 28 L 168 45 C 126 69, 126 69, 84 45 C 42 21, 42 21, 0 45 Z"
            />
            <path
              className="scallop-stroke"
              d="M0 28 C 42 4, 42 4, 84 28 C 126 52, 126 52, 168 28"
              fill="none"
            />
            <path
              className="scallop-stroke"
              d="M0 45 C 42 21, 42 21, 84 45 C 126 69, 126 69, 168 45"
              fill="none"
            />
          </pattern>
        </defs>
        <rect width="100%" height="76" fill={`url(#${patternId})`} />
      </svg>

      {cfg.art && (
        <div className={`divider-scene scene-${cfg.side} scene-art-${cfg.art}`}>
          <img
            src={`/images/illustrations/${cfg.art}.webp`}
            width={dims ? dims[0] : undefined}
            height={dims ? dims[1] : undefined}
            alt=""
            decoding="async"
            draggable="false"
          />
        </div>
      )}

      {note && (
        <span className={`divider-note note-${cfg.noteSide}`}>
          {note}
          <span>↝</span>
        </span>
      )}
    </div>
  );
}
