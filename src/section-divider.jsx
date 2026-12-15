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
  "js-trail": { art: "doodle-js-left-v73", side: "left", fade: "plum-to-dark", noteSide: "right" },
  "js-launch": { art: "doodle-js-right-v74", side: "right", fade: "dark-to-plum", noteSide: "left" },
  "css-trail": { art: "doodle-css-left-v72", side: "left", fade: "plum-to-dark", noteSide: "right" },
  "css-launch": { art: "doodle-css-right-v74", side: "right", fade: "dark-to-plum", noteSide: "left" },
  "html-trail": { art: "doodle-html-left-v69", side: "left", fade: "plum-to-dark", noteSide: "right" },
  "html-launch": { art: "doodle-html-right-v69", side: "right", fade: "dark-to-plum", noteSide: "left" },
  "blog-reading": { art: "doodle-blog-left-v63", side: "left", fade: "plum-to-dark", noteSide: "right" },
  "blog-writing": { art: "doodle-blog-right-v63", side: "right", fade: "dark-to-plum", noteSide: "left" },
  "roadmap-trail": {
    art: "doodle-rm-trail-v55",
    side: "left",
    fade: "plum-to-dark",
    noteSide: "right",
  },
  "roadmap-launch": {
    art: "doodle-rm-rocket",
    side: "right",
    fade: "dark-to-plum",
    noteSide: "left",
  },
  "cyber-cable": {
    art: "doodle-cyb-cable-v55",
    side: "left",
    fade: "cyber-to-dark",
    noteSide: "right",
  },
  "cyber-shield": {
    art: "doodle-cyb-shield",
    side: "left",
    fade: "dark-to-cyber",
    noteSide: "right",
  },
  "cyber-right": {
    art: "doodle-cyb-right",
    side: "right",
    fade: "dark-to-dark-cyber",
    noteSide: "left",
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
  "doodle-js-left-v73": [1200, 700],
  "doodle-js-right-v74": [1200, 700],
  "doodle-css-left-v72": [1200, 700],
  "doodle-css-right-v74": [1200, 700],
  "doodle-html-left-v69": [1200, 700],
  "doodle-html-right-v69": [1200, 650],
  "doodle-blog-left-v63": [1376, 430],
  "doodle-blog-right-v63": [1344, 660],
  "doodle-rm-trail-v55": [665, 413],
  "doodle-rm-rocket": [560, 403],
  "doodle-cyb-cable-v55": [665, 404],
  "doodle-cyb-shield": [740, 444],
  "doodle-cyb-right": [760, 529],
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
