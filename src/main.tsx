import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowUpRight, ChevronRight, Globe2, Menu, Play, Volume2, X } from 'lucide-react'
import './styles.css'

type Chapter = { id: string; kicker: string; title: string; copy: string; scene: string; accent: string; meta: string; cta: string }

const chapters: Chapter[] = [
  { id: '01', kicker: '01 / ORIGIN POINT', title: 'Worlds begin at the edge.', copy: 'We build atmospheric worlds with a pulse of their own — places you can enter, explore, and carry with you.', scene: '/assets/city-scene.png', accent: 'gateway', meta: 'HORIZON / 001', cta: 'Enter the gateway' },
  { id: '02', kicker: '02 / SIGNAL LOST', title: 'Find the signal in the noise.', copy: 'A studio of designers, engineers, and dreamers building new ways to feel a story.', scene: '/assets/observatory-scene.png', accent: 'portal', meta: 'ORBITAL / 002', cta: 'See how we create' },
  { id: '03', kicker: '03 / BEYOND', title: 'The next world is waiting.', copy: 'Follow the light. Discover what we are making next, and join the players already looking beyond.', scene: '/assets/aurora-scene.png', accent: 'explorer', meta: 'FRONTIER / 003', cta: 'Explore the studio' },
]

function clamp(value: number, min = 0, max = 1) { return Math.min(max, Math.max(min, value)) }

function App() {
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [soundOpen, setSoundOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const reducedMotion = useMemo(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('reducedMotion'), [])
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max ? clamp(window.scrollY / max) : 0)
    }
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      if (reducedMotion || !frameRef.current || window.matchMedia('(pointer: coarse)').matches) return
      const x = (event.clientX / window.innerWidth - .5) * 2
      const y = (event.clientY / window.innerHeight - .5) * 2
      frameRef.current.style.setProperty('--mx', `${x}`); frameRef.current.style.setProperty('--my', `${y}`)
    }
    window.addEventListener('mousemove', onMove); return () => window.removeEventListener('mousemove', onMove)
  }, [reducedMotion])

  const chapterIndex = Math.min(chapters.length - 1, Math.floor(progress * chapters.length))
  const local = progress * chapters.length - chapterIndex
  const active = chapters[chapterIndex]
  const next = chapters[(chapterIndex + 1) % chapters.length]
  const nextOpacity = chapterIndex < chapters.length - 1 ? clamp((local - .62) / .38) : 0
  const sceneScale = 1.06 + local * .08
  const midScale = 1 + local * .22
  const nearScale = 1 + local * .42

  const jumpTo = (index: number) => window.scrollTo({ top: (document.documentElement.scrollHeight - window.innerHeight) * (index / chapters.length + .015), behavior: reducedMotion ? 'auto' : 'smooth' })
  const submit = (event: React.FormEvent) => { event.preventDefault(); if (email.includes('@')) setSubscribed(true) }

  return <div className="site-shell">
    <div className="scroll-space" aria-hidden="true" />
    <main ref={frameRef} className="camera-stage" style={{ '--p': progress, '--chapter': chapterIndex, '--local': local } as React.CSSProperties}>
      <div className="grain" />
      <header className={`topbar ${progress > .035 ? 'topbar--visible' : ''}`}>
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><span className="brand-mark">H</span><span>H GAMESTUDIO</span></button>
        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Primary navigation">
          <button onClick={() => jumpTo(0)}>Worlds</button><button onClick={() => jumpTo(1)}>Studio</button><button onClick={() => jumpTo(2)}>Beyond</button>
        </nav>
        <div className="topbar-actions"><button className="icon-button" aria-label="Toggle sound" onClick={() => setSoundOpen(!soundOpen)}>{soundOpen ? <Volume2 size={16} /> : <Volume2 size={16} opacity={.55} />}</button><button className="menu-button" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button></div>
      </header>

      <div className="progress-rail"><span className="rail-label">SCROLL TO EXPLORE</span><div className="rail-line"><i style={{ height: `${progress * 100}%` }} /></div><span className="rail-count">0{chapterIndex + 1}<small>/03</small></span></div>

      <div className="visual-stack" aria-hidden="true">
        <img className="plane plane--scene" src={active.scene} alt="" style={{ transform: `translate3d(calc(var(--mx, 0) * -0.55%), calc(var(--my, 0) * -0.55%), 0) scale(${sceneScale})` }} />
        {chapterIndex < chapters.length - 1 && <img className="plane plane--next" src={next.scene} alt="" style={{ opacity: nextOpacity, transform: `scale(${1.04 + nextOpacity * .06})` }} />}
        <div className={`plane plane--mid plane--${active.accent}`} style={{ transform: `translate3d(calc(var(--mx, 0) * 1.25%), calc(var(--my, 0) * 1.25%), 0) scale(${midScale})` }} />
        <div className="plane plane--near" style={{ transform: `translate3d(calc(var(--mx, 0) * 2.8%), calc(var(--my, 0) * 2.8%), 0) scale(${nearScale})` }} />
        <div className="horizon" />
      </div>

      <section className="copy-block" key={active.id}>
        <div className="eyebrow"><span className="eyebrow-dot" />{active.kicker}</div>
        <h1>{active.title}</h1><p>{active.copy}</p>
        <div className="cta-row"><button className="cta cta--primary" onClick={() => jumpTo(Math.min(chapterIndex + 1, chapters.length - 1))}>{active.cta}<ArrowUpRight size={16} /></button><button className="cta cta--ghost" onClick={() => setSoundOpen(true)}><Play size={14} fill="currentColor" /> Watch the reel</button></div>
      </section>

      <div className="scene-meta"><span>{active.meta}</span><span className="meta-rule" /><span>H / STUDIO</span></div>
      <div className="chapter-dots">{chapters.map((chapter, index) => <button key={chapter.id} onClick={() => jumpTo(index)} className={index === chapterIndex ? 'is-active' : ''} aria-label={`Go to chapter ${index + 1}`}><span>{chapter.id}</span></button>)}</div>
      <div className="scroll-cue"><span>KEEP GOING</span><ArrowDownRight size={17} /></div>
    </main>

    <section className="below-fold">
      <div className="section-kicker">THE STUDIO / 2026</div><h2>We don’t just make games.<br /><em>We create worlds.</em></h2>
      <div className="studio-grid"><p>H GameStudio is an independent team designing original worlds for curious players. We work at the intersection of atmosphere, systems, and story — always looking for the feeling that stays after the screen goes dark.</p><div className="signal-card"><span className="signal-dot" /><div><strong>Signal received</strong><small>Three worlds in progress</small></div><ChevronRight size={18} /></div></div>
      <div className="featured-row"><div><span className="section-kicker">FEATURED / 001</span><h3>Horizon Protocol</h3><p>Explore a city built around a question: what happens when the world starts watching back?</p><button className="text-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to the beginning <ArrowUpRight size={15} /></button></div><div className="mini-art"><img src="/assets/gateway-foreground.png" alt="Abstract H-shaped gateway artwork" /></div></div>
      <div className="newsletter"><div><span className="section-kicker">TRANSMISSION / 001</span><h3>Stay close to the signal.</h3><p>Occasional notes from the studio. No noise.</p></div>{subscribed ? <div className="success-message">You’re on the list. We’ll be in touch.</div> : <form onSubmit={submit}><input type="email" required placeholder="you@email.com" value={email} onChange={e => setEmail(e.target.value)} aria-label="Email address" /><button type="submit">Subscribe <ArrowUpRight size={15} /></button></form>}</div>
      <footer><img className="footer-logo" src="/assets/h-gamestudio-logo.jpg" alt="H GameStudio — Play Create Beyond" /><span>© 2026 H GameStudio</span><span>PLAY • CREATE • BEYOND</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Return to surface <ArrowUpRight size={14} /></button></footer>
    </section>
    {soundOpen && <div className="dialog-backdrop" onClick={() => setSoundOpen(false)}><div className="reel-dialog" role="dialog" aria-modal="true" aria-label="Studio reel" onClick={e => e.stopPropagation()}><button className="close-dialog" onClick={() => setSoundOpen(false)} aria-label="Close"><X size={18} /></button><div className="reel-mark"><Play size={22} fill="currentColor" /></div><span className="section-kicker">H GAMESTUDIO / REEL</span><h3>A world is more than a place.</h3><p>The moving image is coming soon. For now, keep scrolling — the signal is already live.</p><button className="cta cta--primary" onClick={() => setSoundOpen(false)}>Continue exploring <ArrowUpRight size={16} /></button></div></div>}
  </div>
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
