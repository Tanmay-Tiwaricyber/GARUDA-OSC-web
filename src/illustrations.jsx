import React from "react";

export function BirdMark({ className = "", ...props }) {
  return (
    <svg viewBox="0 0 64 56" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M4 8c7 5 13 9 19 14 3-7 6-11 9-15 3 6 6 10 9 15 7-6 12-10 19-14-2 13-8 22-18 28l-6 3-4 11-4-11-6-3C12 29 6 20 4 8Z" fill="currentColor" />
      <path d="M12 18c6 8 11 12 16 15m24-15c-6 8-11 12-16 15M26 35l6 6 6-6" stroke="var(--mark-cutout, #ec3750)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 23h4l-2 5-2-5Z" fill="var(--mark-cutout, #ec3750)" />
    </svg>
  );
}
