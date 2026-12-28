import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import './ai-futures-page.css';

const slides = [
  { src:'/images/blog/ai-futures/slide-1.webp', alt:'Cover: An MIT professor mapped 12 possible endings for AI. Swipe for more.' },
  { src:'/images/blog/ai-futures/slide-2.webp', alt:'Possible AI futures 1 to 4: The Self Destruction, The Reversion, The 1984 and The Conquerors.' },
  { src:'/images/blog/ai-futures/slide-3.webp', alt:'Possible AI futures 5 to 8: The Zookeeper, The Libertarian Utopia, The Gatekeeper and The Benevolent Dictator.' },
  { src:'/images/blog/ai-futures/slide-4.webp', alt:'Possible AI futures 9 to 12: The Enslaved God, The Egalitarian Utopia, AI as Descendants and The Protector God.' },
];
export function AIFuturesPage({onNavigate}) {
  const [index,setIndex]=useState(0);
  const start=useRef(null);
  const move=(n)=>setIndex(i=>Math.max(0,Math.min(slides.length-1,i+n)));
  useEffect(()=>{ const onKey=(e)=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input, textarea, select, [contenteditable="true"]'))return;if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}; window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
  const touchStart=e=>{const t=e.touches[0];start.current={x:t.clientX,y:t.clientY}};
  const touchEnd=e=>{if(!start.current)return;const t=e.changedTouches[0],dx=t.clientX-start.current.x,dy=t.clientY-start.current.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.25)move(dx<0?1:-1);start.current=null};
  return <main className="ai-story" id="ai-story-top">
    <div className="ai-story-inner">
      <a className="cert-back-pill ai-back" href="/blog" onClick={e=>{e.preventDefault();onNavigate('/blog')}}><ArrowLeft size={15}/> Back to the Blog</a>
      <header className="ai-story-heading"><div className="ai-story-kicker"><Sparkles size={14}/> THE GARUDA JOURNAL <span> / </span> IDEAS &amp; DISCOVERIES</div><h1>12 possible futures <em>for AI.</em></h1><p>From optimistic visions to cautionary possibilities, explore twelve imagined outcomes for AI and humanity.</p><div className="ai-story-meta"><span>VISUAL STORY</span><span>4 SLIDES</span><span>SWIPE TO EXPLORE</span></div></header>
      <section className="ai-reader" aria-label="12 possible futures for AI visual story">
        <div className="ai-reader-bar"><span>GARUDA JOURNAL <b>✦</b> VISUAL STORY</span><span>{String(index+1).padStart(2,'0')} / {String(slides.length).padStart(2,'0')}</span></div>
        <div className="ai-reader-stage"><button className="ai-arrow ai-arrow-left" type="button" onClick={()=>move(-1)} disabled={index===0} aria-label="Previous slide"><ChevronLeft size={22}/></button>
          <div className="ai-slide" onTouchStart={touchStart} onTouchEnd={touchEnd} aria-roledescription="carousel" aria-label={`Slide ${index+1} of ${slides.length}`}><img src={slides[index].src} alt={slides[index].alt} draggable="false" width="1122" height="1402" /></div>
          <button className="ai-arrow ai-arrow-right" type="button" onClick={()=>move(1)} disabled={index===slides.length-1} aria-label="Next slide"><ChevronRight size={22}/></button></div>
        <div className="ai-controls"><span className="ai-swipe-hint">← SWIPE OR USE THE ARROWS →</span><div className="ai-dots" role="group" aria-label="Choose a slide">{slides.map((slide,i)=><button key={slide.src} type="button" onClick={()=>setIndex(i)} aria-label={`Go to slide ${i+1}`} aria-current={index===i?'true':undefined} className={index===i?'active':''}/>)}</div><span className="ai-slide-counter" aria-live="polite">{index+1} of {slides.length}</span></div>
      </section>
      <div className="ai-story-bottom"><div><span>✦ FOOD FOR THOUGHT</span><p>These are speculative scenarios, not predictions. Which future do you think is possible?</p></div><a href="/blog" onClick={e=>{e.preventDefault();onNavigate('/blog')}}>More from the journal <ArrowRight size={16}/></a></div>
    </div>
  </main>;
}
