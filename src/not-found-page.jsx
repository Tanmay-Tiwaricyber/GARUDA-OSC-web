import React from "react";
import {
  Anchor,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  Home,
  Users,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";

const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/JrNrBDp5DN992d0IkJh0jP";

export function NotFoundPage({ attemptedPath = "/404", onNavigate }) {
  return (
    <main className="nf-page" id="not-found-top">
      <section className="nf-hero sprue-backdrop">
        <div className="container">
          <div className="nf-topbar">
            <a
              href="/"
              className="notes-back-link"
              onClick={e => {
                e.preventDefault();
                onNavigate("/");
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to Home Base</span>
            </a>
            <span className="members-directory-stamp">
              <Compass size={14} /> ERR // 404 · OFF THE MAP
            </span>
          </div>

          <div className="nf-grid">
            <div className="nf-art-col">
              <figure className="nf-zine-postcard">
                <span className="sy-masking-tape nf-tape-top" aria-hidden="true" />
                <div className="nf-scene-frame">
                  <img
                    src="/images/illustrations/not-found-scene.webp"
                    alt="Hand-drawn indie zine illustration of the Garuda eagle in a red scarf and two ghost buddies holding an upside-down map beside a 404 Not Found wooden signpost and unplugged retro CRT monitor under a starry night sky"
                    draggable="false"
                  />
                </div>
                <figcaption className="nf-postcard-caption">
                  <span>even our eagle held the map upside down...</span>
                  <strong>SECTOR 404 // UNPLUGGED</strong>
                </figcaption>
              </figure>
            </div>

            <div className="nf-copy-col">
              <div className="hero-eyebrow">
                <i /> ROUTE NOT FOUND · LOST IN THE NIGHT SKY
              </div>
              <h1>
                This page flew <br />
                <span>off the map.</span>
              </h1>
              <p className="nf-lead">
                Looks like someone tripped over the VGA cable or took a wrong turn past the
                signpost. The route{" "}
                <code className="nf-lost-path">{attemptedPath || "/unknown"}</code> doesn’t live
                here — but the rest of the flock is wide awake!
              </p>

              <div className="nf-primary-actions">
                <a
                  href="/"
                  className="button button-red"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/");
                  }}
                >
                  <Home size={18} />
                  Return to Home
                </a>
                <a
                  href="/shipyard"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/shipyard");
                  }}
                >
                  <Anchor size={17} />
                  Visit the Shipyard
                </a>
              </div>

              <div className="nf-quick-jumps" aria-label="Helpful destinations">
                <a
                  href="/notes"
                  className="nf-jump-ticket"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/notes");
                  }}
                >
                  <BookOpen size={16} />
                  <div>
                    <strong>Club Notes</strong>
                    <span>Python &amp; C Handbooks</span>
                  </div>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href="/members"
                  className="nf-jump-ticket"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/members");
                  }}
                >
                  <Users size={16} />
                  <div>
                    <strong>Members Wall</strong>
                    <span>Collector Builder Passes</span>
                  </div>
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nf-jump-ticket"
                >
                  <span className="community-live-dot" aria-hidden="true" />
                  <div>
                    <strong>Join Community</strong>
                    <span>Official WhatsApp Flock</span>
                  </div>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="footer" compact />
    </main>
  );
}
