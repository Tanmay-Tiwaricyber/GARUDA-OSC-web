import React from 'react';
import { ArrowUpRight, ArrowLeft, BookOpen, Lightbulb, Code2, Feather, Sparkles, Clock, Newspaper, Rocket, MessagesSquare } from 'lucide-react';
import SectionDivider from './section-divider.jsx';

const topics = [
  { icon: BookOpen, number:'01', title:'Guides & explainers', subtitle:'LEARN THE HOW & WHY', text:'Friendly, practical walkthroughs that make new concepts easier to understand and put into action.', chips:['Step-by-step guides','Beginner friendly','How things work'], accent:'crimson' },
  { icon: Newspaper, number:'02', title:'Tech news & updates', subtitle:'WHAT’S HAPPENING', text:'Thoughtful updates on tools, technology and developments that matter to curious student builders.', chips:['Tech updates','Tools & releases','Worth knowing'], accent:'amber' },
  { icon: Code2, number:'03', title:'Build notes', subtitle:'FROM IDEA TO PROJECT', text:'Behind-the-scenes lessons, experiments and practical takeaways from building real projects.', chips:['Project journeys','Lessons learned','Build in public'], accent:'emerald' },
  { icon: Lightbulb, number:'04', title:'Ideas & discoveries', subtitle:'FOLLOW YOUR CURIOSITY', text:'Fresh ideas, interesting resources and discoveries from across the world of technology.', chips:['Ideas','Resources','Experiments'], accent:'violet' },
  { icon: MessagesSquare, number:'05', title:'Community stories', subtitle:'BY THE FLOCK', text:'Perspectives and experiences from students learning, sharing and growing together.', chips:['Student voices','Experiences','Community'], accent:'cyan' },
  { icon: Rocket, number:'06', title:'Opportunities & more', subtitle:'YOUR NEXT STEP', text:'A place to explore learning opportunities, events and other things worth sharing with the flock.', chips:['Events','Opportunities','And more'], accent:'crimson' },
];
export function BlogPage({onNavigate}) {
  const go = (e, path) => { e.preventDefault(); onNavigate(path); };
  return <main id="blog-top" className="rm-page blog-page">
    <section className="rm-hero sprue-backdrop blog-journal-hero"><div className="container">
      <div className="cert-hero-topbar"><a href="/" className="cert-back-pill" onClick={e => go(e, '/')}><ArrowLeft size={15}/><span>Back to Garuda Club Home</span></a><div className="rm-soon-top-pill"><Clock size={13}/><span>THE GARUDA JOURNAL · NOW READING</span></div></div>
      <div className="rm-hero-grid"><div className="rm-hero-copy">
        <div className="cert-eyebrow"><span className="cert-eyebrow-line"/><span>GARUDA CLUB · READ, WRITE &amp; GROW</span></div>
        <h1>Good ideas deserve <span className="red-word">to fly.</span></h1>
        <p className="rm-hero-sub">From useful <strong>guides and tech news</strong> to student stories, project lessons and fresh ideas — the Garuda Blog is becoming a space to read, write and learn together.</p>
        <div className="rm-coming-soon-banner" role="status"><div className="rm-cs-badge"><Sparkles size={14}/><span>FIRST STORY IS LIVE</span></div><p>Our first Quick Read is here! Set up your LinkedIn profile with a practical student-friendly guide.</p></div>
        <div className="rm-hero-actions"><a href="#quick-reads" className="button button-red"><span>Read Quick Reads</span><BookOpen size={17}/></a><a href="/notes" className="button button-light" onClick={e => go(e, '/notes')}><span>Explore Club Notes</span><ArrowUpRight size={17}/></a></div>
      </div>
      <figure className="rm-hero-diorama-stage blog-diorama"><div className="rm-diorama-aura"/><div className="rm-float-chip rm-chip-top"><Sparkles size={13}/><span>READ · WRITE · SHARE</span></div><img className="rm-hero-diorama-img" src="/images/illustrations/blog-reading-island-v63.webp" alt="Garuda eagle writing at a desk with a little bird reading a book, surrounded by books, a laptop and newspaper"/><div className="rm-float-chip rm-chip-bottom"><Feather size={14}/><span>Made for curious minds</span></div><figcaption className="rm-diorama-handnote">“every good story starts with curiosity!” ↗</figcaption></figure>
      </div>
    </div></section>
    <SectionDivider variant="blog-reading" note="read a little, share a lot!" />
    <section className="quick-feature-section" id="quick-reads"><div className="container"><div className="quick-section-heading"><div><div className="section-kicker"><span>01</span> / SHORT READS, BIG MOVES</div><h2>Quick <span>Reads.</span></h2><p>Practical ideas for student builders, one coffee break at a time.</p></div><span className="quick-live-pill">✦ FIRST READ IS LIVE</span></div><article className="quick-feature-card"><span className="quick-custom-frame" aria-hidden="true"/><div className="quick-frame-top"><span>GARUDA JOURNAL / FIELD GUIDE</span><span>VOL. 01 ✦</span></div><div className="quick-feature-grid"><a className="quick-feature-cover" href="/blog/linkedin-profile-setup" onClick={e => go(e, '/blog/linkedin-profile-setup')} aria-label="Read LinkedIn profile setup for students"><img src="/images/illustrations/linkedin-guide-cover-v77.webp" alt="Garuda eagle and ghost preparing a professional profile"/><span>CAREER GUIDE / 01</span></a><div className="quick-feature-copy"><div className="quick-feature-meta"><span>CAREER</span><span>8–10 MIN READ</span><span>BEGINNER</span></div><h3><a href="/blog/linkedin-profile-setup" onClick={e => go(e, '/blog/linkedin-profile-setup')}>Your LinkedIn profile, <em>ready for takeoff.</em></a></h3><p>From your first headline to projects, networking and privacy — a friendly step-by-step guide to building a profile that sounds like you.</p><a className="button button-red quick-read-button" href="/blog/linkedin-profile-setup" onClick={e => go(e, '/blog/linkedin-profile-setup')}>Read the guide <ArrowUpRight size={17}/></a><span className="quick-handnote">big career energy! ↗</span></div></div></article></div></section>
    <section className="rm-catalog-section section section-dark blog-catalog" id="blog-preview"><div className="container">
      <div className="rm-catalog-head"><div><div className="section-kicker"><span>01</span> / THE GARUDA JOURNAL</div><h2>What's on our <span className="red-word">reading list?</span></h2><p>Useful guides, fresh updates and stories from the flock — explore the subjects we’re planning to cover next.</p></div></div>
      <div className="rm-tracks-grid blog-tracks-grid">{topics.map(({icon: Icon, number,title,subtitle,text,chips,accent}) => <article className={'rm-track-card accent-'+accent} key={number}><div className="rm-track-top"><span className="rm-track-code"><Icon size={13}/> TOPIC / {number}</span><span className="rm-track-soon-pill"><i/> COMING SOON</span></div><h3>{title}</h3><span className="rm-track-sub">{subtitle}</span><p>{text}</p><div className="rm-milestone-trail" aria-label="Planned topic areas">{chips.map(chip => <span className="rm-milestone-chip" key={chip}>{chip}</span>)}</div><div className="rm-track-foot"><span className="rm-curating-note">Stories in the works · Coming soon</span></div></article>)}</div>
    </div></section>
    <SectionDivider variant="blog-writing" note="your next story starts here!" />
    <section className="blog-explore-section"><div className="container">
      <div className="rm-live-now-callout"><div className="rm-callout-body"><div className="rm-live-now-copy"><span className="rm-live-kicker">KEEP YOUR CURIOSITY IN FLIGHT</span><h3>Keep learning with our <span>free club notes.</span></h3><p>Start learning with the flock — explore handbooks, notes and more.</p></div><div className="rm-live-now-actions"><a href="/notes" className="button button-light" onClick={e => go(e, '/notes')}><BookOpen size={17}/> Club Notes</a></div></div></div>
    </div></section>
  </main>;
}
