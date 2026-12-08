import { useState, type MouseEvent as ReactMouseEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, Menu, Play, Sprout, Sun, X,
} from 'lucide-react'

type Realm = {
  number: string
  icon: string
  label: string
  title: string
  description: string
  detail: string
  tone: string
  href: string
}

const YOUTUBE = 'https://www.youtube.com/@CliDemy'
const realms: Realm[] = [
  {
    number: '01', icon: '🦠', label: "NATURE'S SUPERHEROES", title: 'Microbes Forest',
    description: 'Meet the tiny cleanup crew hiding in the world around us.',
    detail: 'Explore how microbes can help recycle food waste, make biogas, clean wastewater and support ocean recovery.',
    tone: 'mint', href: 'https://clidemy.com/',
  },
  {
    number: '02', icon: '☀️', label: 'CLEAN ENERGY & THE GRID', title: 'Solar City',
    description: 'Follow the sunshine and discover how solar power works.',
    detail: 'Discover solar panels, the growth of solar power and the idea of growing crops beneath solar installations.',
    tone: 'sunshine', href: 'https://clidemy.com/',
  },
  {
    number: '03', icon: '🚗', label: 'CLEAN MOBILITY & BATTERIES', title: 'EV Street',
    description: 'Take a closer look at electric vehicles and their batteries.',
    detail: 'Compare electric and conventional cars, explore EV batteries and learn about different kinds of electric vehicles.',
    tone: 'sky', href: 'https://clidemy.com/',
  },
]

const shorts = [
  { emoji: '🔋', title: 'Batteries are so, so useful', colour: 'short-lilac' },
  { emoji: '🚴', title: 'Recycling or bicycling?', colour: 'short-peach' },
  { emoji: '🪱', title: "Don't hurt earthworms", colour: 'short-green' },
  { emoji: '🍌', title: 'What can a banana peel do?', colour: 'short-yellow' },
]

function Brand() {
  return <a className="brand" href="#home" aria-label="CliDemy home">
    <span className="brand-orbit" aria-hidden="true"><span /></span>
    <span className="brand-word">cli<span>de</span>my<small>THE CLIMATE ACADEMY</small></span>
  </a>
}

function PlanetIllustration() {
  return <div className="hero-visual" role="img" aria-label="A friendly illustrated planet with a sprout, sun and clouds">
    <div className="sunburst"><Sun size={62} strokeWidth={1.6} /></div>
    <div className="cloud cloud-left" /><div className="cloud cloud-right" />
    <div className="dotted-orbit orbit-a" /><div className="dotted-orbit orbit-b" />
    <div className="planet-body"><div className="planet-face"><span className="eye eye-left" /><span className="eye eye-right" /><span className="smile" /></div><span className="continent continent-one" /><span className="continent continent-two" /><span className="planet-sprout"><i /><b /></span></div>
    <span className="float-leaf leaf-left">✿</span><span className="float-leaf leaf-right">✦</span>
    <div className="visual-note"><span>🌱</span> A little wonder goes a long way</div>
  </div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="header">
    <div className="header-inner"><Brand />
      <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        <a href="#worlds" onClick={close}>Learning worlds</a>
        <a href="#how" onClick={close}>How we learn</a>
        <a href="#shorts" onClick={close}>Shorts</a>
        <a href="https://clidemy.com/story/" target="_blank" rel="noreferrer" onClick={close}>Our story <ArrowUpRight size={14} /></a>
        <a className="nav-cta" href={YOUTUBE} target="_blank" rel="noreferrer" onClick={close}>Explore CliDemy <ArrowUpRight size={15} /></a>
      </nav>
    </div>
  </header>
}

function RealmCard({ realm, onOpen }: { realm: Realm; onOpen: (realm: Realm) => void }) {
  return <article className={`realm-card ${realm.tone}`}>
    <div className="realm-art"><span className="realm-number">{realm.number}</span><span className="realm-emoji" aria-hidden="true">{realm.icon}</span><span className="realm-sticker">EXPLORE<br />THE WORLD</span><span className="art-spark spark-one">✦</span><span className="art-spark spark-two">✳</span></div>
    <div className="realm-content"><p className="realm-label">{realm.label}</p><h3>{realm.title}</h3><p className="realm-desc">{realm.description}</p>
      <button className="text-action" onClick={() => onOpen(realm)} type="button">Explore this world <ArrowRight size={16} /></button>
    </div>
  </article>
}

function App() {
  const [selected, setSelected] = useState<Realm | null>(null)
  return <>
    <div className="announcement"><span className="announcement-star">✦</span> BIG QUESTIONS BELONG TO LITTLE EXPLORERS <span className="announcement-star">✦</span></div>
    <Header />
    <main>
      <section className="hero" id="home">
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> THE CLIMATE ACADEMY</p>
            <h1>Little questions.<br /><em>Big planet.</em><br />Bright ideas.</h1>
            <p className="hero-lede">Come explore climate science and sustainability through stories, surprising discoveries and real-world ideas.</p>
            <div className="hero-buttons"><a className="button button-primary" href="#worlds">Explore the learning worlds <ArrowRight size={17} /></a><a className="button button-quiet" href="https://clidemy.com/story/" target="_blank" rel="noreferrer">For grown-ups <ArrowUpRight size={16} /></a></div>
            <div className="hero-footnote"><span className="footnote-icon"><Sprout size={17} /></span> Curious minds welcome. Questions encouraged.</div>
          </div>
          <PlanetIllustration />
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></div>
      </section>

      <section className="learning-intro section-pad" id="how">
        <div className="page-width">
          <div className="section-heading centered"><p className="eyebrow">A DIFFERENT KIND OF DISCOVERY</p><h2>Learning should make<br /><span>you wonder “WOW!”</span></h2><p className="section-subtitle">CliDemy makes climate topics easier to explore with playful storytelling, curious questions and science-backed ideas.</p></div>
          <div className="approach-grid">
            <article className="approach-item"><div className="approach-icon icon-peach"><BookOpen size={27} /></div><h3>Stories that spark curiosity</h3><p>Meet Riya and Dr. Root in animated stories that bring big climate ideas to life.</p></article>
            <article className="approach-item"><div className="approach-icon icon-yellow"><Sprout size={28} /></div><h3>Nature meets science</h3><p>Explore living ecosystems, clean technology and the science behind solutions.</p></article>
            <article className="approach-item"><div className="approach-icon icon-lilac"><Check size={28} /></div><h3>Little moments to learn</h3><p>Try interactive 30-second quizzes and bite-sized video shorts along the way.</p></article>
          </div>
        </div>
      </section>

      <section className="worlds-section section-pad" id="worlds">
        <div className="page-width">
          <div className="worlds-heading"><div><p className="eyebrow">CHOOSE YOUR ADVENTURE</p><h2>Three worlds.<br /><span>Endless “what ifs”.</span></h2></div><p className="worlds-intro">Each CliDemy realm brings a different part of climate action into view. Pick a world and follow your curiosity.</p></div>
          <div className="realm-grid">{realms.map(realm => <RealmCard key={realm.title} realm={realm} onOpen={setSelected} />)}</div>
          <div className="worlds-note"><span>✦</span> Featuring stories with Riya, Dr. Root and climate experts <span>✦</span></div>
        </div>
      </section>

      <section className="guide-section section-pad">
        <div className="page-width guide-panel">
          <div className="guide-art"><div className="guide-sun">☀</div><div className="guide-character"><span className="character-leaf">🌿</span><span className="character-face">☺</span></div><div className="guide-speech">“Why does that happen?”</div><span className="guide-star">✦</span></div>
          <div className="guide-copy"><p className="eyebrow">SAY HELLO TO YOUR GUIDE</p><h2>Meet <span>Riya!</span></h2><p>Riya loves asking “why?” and “how?”. She’s your guide inside CliDemy, exploring nature, science and ideas that can help protect our planet.</p><div className="guide-traits"><span><span>✦</span> Curious</span><span><span>🌱</span> Loves nature</span><span><span>🚀</span> Loves science</span></div><a className="button button-primary" href="https://clidemy.com/" target="_blank" rel="noreferrer">Meet Riya on CliDemy <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <section className="shorts-section section-pad" id="shorts">
        <div className="page-width"><div className="shorts-heading"><div><p className="eyebrow">QUICK CURIOSITY BOOST</p><h2>A little video.<br /><span>A big “aha!”</span></h2></div><p>Explore CliDemy Shorts: bite-sized climate discoveries in 60 seconds or less.</p></div>
          <div className="shorts-grid">{shorts.map((item, index) => <a key={item.title} className={`short-card ${item.colour}`} href={YOUTUBE} target="_blank" rel="noreferrer"><span className="short-index">0{index + 1}</span><span className="short-emoji" aria-hidden="true">{item.emoji}</span><span className="short-title">{item.title}</span><span className="play-button" aria-label="Explore on YouTube"><Play size={14} fill="currentColor" /></span></a>)}</div>
          <div className="shorts-link-wrap"><a className="button button-outline" href={YOUTUBE} target="_blank" rel="noreferrer">Explore all CliDemy videos <ArrowUpRight size={16} /></a></div>
        </div>
      </section>

      <section className="parent-section section-pad" id="parents"><div className="page-width parent-inner"><div className="parent-icon" aria-hidden="true">🧑‍🤝‍🧑</div><div className="parent-copy"><p className="eyebrow">FOR PARENTS, TEACHERS & CURIOUS GROWN-UPS</p><h2>Big ideas, made<br /><span>easy to explore.</span></h2><p>CliDemy is a visual online platform for exploring climate science and sustainability. Read the story behind the academy and discover its approach to climate education.</p><a className="button button-dark" href="https://clidemy.com/story/" target="_blank" rel="noreferrer">Read the CliDemy story <ArrowUpRight size={16} /></a></div><div className="parent-doodle" aria-hidden="true"><span>🌼</span><span>🌎</span><span>🍃</span></div></div></section>

      <section className="closing-section"><div className="closing-inner page-width"><div className="closing-flower">✿</div><p className="eyebrow">THE WORLD IS FULL OF WONDER</p><h2>Stay curious.<br /><span>Keep exploring.</span></h2><p>Ready to follow a question and see where it takes you?</p><a className="button button-primary" href={YOUTUBE} target="_blank" rel="noreferrer">Start exploring CliDemy <ArrowUpRight size={16} /></a><div className="closing-spark closing-spark-one">✦</div><div className="closing-spark closing-spark-two">✧</div></div></section>
    </main>
    <footer className="footer"><div className="page-width footer-main"><div className="footer-brand-col"><Brand /><p>Climate science and sustainability, explored with curiosity.</p></div><div className="footer-nav"><p>EXPLORE</p><a href="#worlds">Learning worlds</a><a href="#how">How we learn</a><a href="#shorts">CliDemy Shorts</a></div><div className="footer-nav"><p>FOR GROWN-UPS</p><a href="https://clidemy.com/story/" target="_blank" rel="noreferrer">Our story <ArrowUpRight size={12} /></a><a href="https://clidemy.com/" target="_blank" rel="noreferrer">Official website <ArrowUpRight size={12} /></a><a href="mailto:hello@clidemy.com">Contact CliDemy</a></div><div className="footer-cta"><span>Have a curious day!</span><span className="footer-sun">☀</span></div></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} CliDemy — The Climate Academy</span><span>Made for curious minds <b>✦</b></span></div></footer>

    {selected && <div className="modal-backdrop" role="presentation" onMouseDown={(event: ReactMouseEvent<HTMLDivElement>) => { if (event.target === event.currentTarget) setSelected(null) }}><section className="realm-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onKeyDown={(event: ReactKeyboardEvent<HTMLElement>) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'Tab') {
        const focusable = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }}><button className="modal-close" type="button" autoFocus aria-label="Close details" onClick={() => setSelected(null)}><X size={20} /></button><div className={`modal-art ${selected.tone}`}><span>{selected.icon}</span></div><p className="realm-label">{selected.label}</p><h2 id="modal-title">{selected.title}</h2><p>{selected.detail}</p><a className="button button-primary" href={selected.href} target="_blank" rel="noreferrer">Find episodes on CliDemy <ArrowUpRight size={16} /></a></section></div>}
  </>
}

export default App
