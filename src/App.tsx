import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Check,
  CircleHelp,
  Expand,
  HeartHandshake,
  Menu,
  PartyPopper,
  Volume2,
  VolumeX,
  MessageCircle,
  Puzzle,
  Utensils,
  X,
} from 'lucide-react'
import { slides, VIDEO_SLOTS } from './data/lesson'
import WarmUpActivity from './activities/WarmUpActivity'
import ComprehensionQuiz from './activities/ComprehensionQuiz'
import SentenceOrderActivity from './activities/SentenceOrderActivity'
import VocabularyActivity from './activities/VocabularyActivity'
import LanguageActivity from './activities/LanguageActivity'
import VideoSlot from './components/VideoSlot'
import SpeakButton from './components/SpeakButton'
import Dialogue from './components/Dialogue'
import ThankYouSlide from './components/ThankYouSlide'
import logo from './assets/logo.png'
import coverPhoto from './assets/cover.jpg'
import Confetti from './components/Confetti'
import { isMuted, playSound, setMuted } from './lib/sound'

const slideIcons = [BookOpenCheck, MessageCircle, Utensils, CircleHelp, BookOpen, HeartHandshake, Puzzle, PartyPopper]

function readHashSlide() {
  if (typeof window === 'undefined') return 1
  const match = window.location.hash.match(/slide=(\d+)/)
  const value = match ? Number(match[1]) : 1
  return Math.max(1, Math.min(slides.length, value))
}

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <img src={logo} alt="" />
    </div>
  )
}

function CoverIllustration() {
  return (
    <div className="cover-illustration">
      <img src={coverPhoto} alt="An unhappy customer at a café table while a waiter brings his order" />
      <div className="illustration-caption"><span className="caption-dot" /> Speak with confidence</div>
    </div>
  )
}

function CoverSlide({ onStart }: { onStart: () => void }) {
  const goals = [
    { number: '01', text: 'Explain what is wrong with your food.' },
    { number: '02', text: 'Ask politely for a solution.' },
    { number: '03', text: 'Respond to an apology with confidence.' },
  ]
  return (
    <div className="cover-slide">
      <div className="cover-copy">
        <span className="eyebrow"><span className="eyebrow-dot" /> A1 · EVERYDAY ENGLISH</span>
        <h2>Restaurant<br /><em>Complaints</em></h2>
        <p className="cover-lead">A small problem with your meal? Learn to speak up politely, clearly, and with confidence.</p>
        <div className="cover-meta"><span><span className="meta-dot" /> {slides.length} short steps</span><span className="meta-divider" /><span>About 12 minutes</span></div>
        <div className="goal-list">
          {goals.map((goal) => <div className="goal-row" key={goal.number}><span>{goal.number}</span><strong>{goal.text}</strong><Check size={15} /></div>)}
        </div>
        <button type="button" className="primary-button start-button" onClick={onStart}>Start the lesson <ArrowRight size={18} /></button>
        <p className="cover-note">Go at your own pace. Your place is saved while this page stays open.</p>
      </div>
      <CoverIllustration />
    </div>
  )
}

function DialogueSlide({ active }: { active: boolean }) {
  return (
    <div className="lesson-content dialogue-slide">
      <div className="slide-lead-row">
        <div>
          <div className="card-kicker"><Utensils size={15} /> Listen & read</div>
          <h2>When a meal isn’t quite right</h2>
          <p>Notice how the customer explains the problem and asks for what they need.</p>
        </div>
        <span className="level-badge">A1 dialogue</span>
      </div>
      <VideoSlot slot={VIDEO_SLOTS.dialogue} active={active} />
      <section className="transcript-card" aria-labelledby="transcript-title">
        <div className="transcript-head"><div><span className="section-caption">THE CONVERSATION</span><h3 id="transcript-title">A polite complaint, step by step</h3></div><span className="transcript-length">17 lines</span></div>
        <Dialogue active={active} />
        <div className="dialogue-takeaway"><span className="takeaway-icon">✓</span><p><strong>Remember:</strong> Start with “Excuse me” and explain the problem calmly.</p></div>
      </section>
    </div>
  )
}

function QuizSlide({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="lesson-content quiz-slide">
      <div className="slide-lead-row">
        <div>
          <div className="card-kicker"><CircleHelp size={15} /> Check understanding</div>
          <h2>Let’s see what you noticed</h2>
          <p>Answer seven quick questions about the restaurant conversation.</p>
        </div>
        <span className="level-badge">7 questions</span>
      </div>
      <ComprehensionQuiz onComplete={onComplete} />
    </div>
  )
}

function PhrasePreview() {
  return (
    <div className="cover-tip">
      <span className="tip-icon"><HeartHandshake size={18} /></span>
      <p><strong>A polite opening</strong><br />“Excuse me. Could I tell you something about my food?”</p>
      <SpeakButton compact text="Excuse me. Could I tell you something about my food?" label="Listen to this phrase" />
    </div>
  )
}

function LessonSlides({ activeSlide, completeSlide, goToSlide }: { activeSlide: number; completeSlide: (id: number) => void; goToSlide: (id: number) => void }) {
  return (
    <div className="slide-deck">
      <section className="slide-panel" hidden={activeSlide !== 1} aria-labelledby="slide-panel-title">
        <CoverSlide onStart={() => { completeSlide(1); goToSlide(2) }} />
      </section>
      <section className="slide-panel" hidden={activeSlide !== 2} aria-labelledby="slide-panel-title">
        <div className="lesson-content"><div className="slide-lead-row"><div><div className="card-kicker"><MessageCircle size={15} /> Practice 1 · Warm-up revision</div><h2>First, a little practice with polite complaints</h2><p>Use the same calm, helpful language you’ll hear in the restaurant dialogue.</p></div><span className="level-badge">Match 5 pairs</span></div><VideoSlot slot={VIDEO_SLOTS.warmUp} active={activeSlide === 2} /><WarmUpActivity onComplete={() => completeSlide(2)} /><PhrasePreview /></div>
      </section>
      <section className="slide-panel" hidden={activeSlide !== 3} aria-labelledby="slide-panel-title"><DialogueSlide active={activeSlide === 3} /></section>
      <section className="slide-panel" hidden={activeSlide !== 4} aria-labelledby="slide-panel-title"><QuizSlide onComplete={() => completeSlide(4)} /></section>
      <section className="slide-panel" hidden={activeSlide !== 5} aria-labelledby="slide-panel-title"><div className="lesson-content"><VocabularyActivity onComplete={() => completeSlide(5)} /></div></section>
      <section className="slide-panel" hidden={activeSlide !== 6} aria-labelledby="slide-panel-title"><div className="lesson-content"><LanguageActivity onComplete={() => completeSlide(6)} /></div></section>
      <section className="slide-panel" hidden={activeSlide !== 7} aria-labelledby="slide-panel-title"><div className="lesson-content"><SentenceOrderActivity onComplete={() => completeSlide(7)} /></div></section>
      <section className="slide-panel" hidden={activeSlide !== 8} aria-labelledby="slide-panel-title"><ThankYouSlide onRestart={() => goToSlide(1)} /></section>
    </div>
  )
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState(readHashSlide)
  const [menuOpen, setMenuOpen] = useState(false)
  const [completed, setCompleted] = useState<number[]>([])
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [muted, setMutedState] = useState(isMuted)
  const [party, setParty] = useState(0)
  const currentSlide = slides[activeSlide - 1]
  const progress = useMemo(() => Math.round((activeSlide / slides.length) * 100), [activeSlide])

  const goToSlide = (id: number) => {
    const next = Math.max(1, Math.min(slides.length, id))
    if (next !== activeSlide) {
      window.speechSynthesis?.cancel()
      playSound('slide')
    }
    setActiveSlide(next)
    setMenuOpen(false)
    window.history.pushState(null, '', `#slide=${next}`)
  }

  const completeSlide = (id: number) => {
    if (completed.includes(id)) return
    setCompleted((items) => [...items, id])
    // Slide 1 is only the start button, so it gets no celebration.
    if (id === 1) return
    playSound('complete')
    setParty((value) => value + 1)
  }

  const toggleSound = () => {
    setMuted(!muted)
    setMutedState(!muted)
    if (muted) playSound('correct')
  }

  useEffect(() => {
    const syncHash = () => setActiveSlide(readHashSlide())
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tagName = target?.tagName.toLowerCase()
      if (tagName === 'input' || tagName === 'textarea' || tagName === 'select' || target?.isContentEditable) return
      if (event.key === 'ArrowRight') goToSlide(Math.min(slides.length, activeSlide + 1))
      if (event.key === 'ArrowLeft') goToSlide(Math.max(1, activeSlide - 1))
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement))
    window.addEventListener('popstate', syncHash)
    window.addEventListener('hashchange', syncHash)
    window.addEventListener('keydown', onKey)
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => {
      window.removeEventListener('popstate', syncHash)
      window.removeEventListener('hashchange', syncHash)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('fullscreenchange', onFullscreen)
    }
  }, [activeSlide])

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      try { await document.documentElement.requestFullscreen() } catch { /* Fullscreen is optional. */ }
    } else {
      await document.exitFullscreen()
    }
  }

  return (
    <div className="reader-app">
      <header className="topbar">
        <a className="brand-lockup" href="/" onClick={(event) => { event.preventDefault(); goToSlide(1) }} aria-label="Boston English Center lesson home">
          <BrandMark />
          <span className="brand-copy"><strong>Boston English Center</strong><small>EVERYDAY ENGLISH</small></span>
        </a>
        <div className="topbar-divider" />
        <div className="breadcrumb"><span>Free materials</span><span className="breadcrumb-separator">/</span><strong>Restaurant complaints</strong></div>
        <div className="topbar-actions">
          <span className="topbar-lesson-tag"><span className="live-dot" /> A1 lesson</span>
          <button type="button" className="icon-button" onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? 'Turn sound on' : 'Turn sound off'} title={muted ? 'Sound off' : 'Sound on'}>{muted ? <VolumeX size={19} /> : <Volume2 size={19} />}</button>
          <button type="button" className="icon-button fullscreen-button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'} title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}><Expand size={18} /></button>
          <button type="button" className="icon-button menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open lesson navigation" aria-expanded={menuOpen}><Menu size={19} /></button>
        </div>
      </header>

      <div className="reader-layout">
        <main className="lesson-main" id="main-content">
          <div className="lesson-heading">
            <div className="lesson-title-block">
              <span className="lesson-eyebrow">BOSTON ENGLISH CENTER <span>·</span> BEGINNER</span>
              <h1 id="slide-panel-title" tabIndex={-1}>{currentSlide.title}</h1>
              <p>{currentSlide.description}</p>
            </div>
            <div className="lesson-progress-label"><strong>{String(activeSlide).padStart(2, '0')}</strong><span> / {String(slides.length).padStart(2, '0')} slides</span></div>
          </div>
          <div className="lesson-progress" role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div>
          <div className="lesson-stage" key="lesson-stage">
            <LessonSlides activeSlide={activeSlide} completeSlide={completeSlide} goToSlide={goToSlide} />
          </div>
          <footer className="slide-controls">
            <button type="button" className="secondary-button previous-button" onClick={() => goToSlide(activeSlide - 1)} disabled={activeSlide === 1}><ArrowLeft size={16} /><span>Previous</span></button>
            <span className="keyboard-hint"><kbd>←</kbd><kbd>→</kbd> to move between slides</span>
            {activeSlide === slides.length ? <button type="button" className="primary-button next-button" onClick={() => goToSlide(1)}><span>Start again</span><ArrowRight size={16} /></button> : <button type="button" className="primary-button next-button" onClick={() => goToSlide(activeSlide + 1)}><span>{activeSlide === 1 ? 'Skip to warm-up' : 'Next slide'}</span><ArrowRight size={16} /></button>}
          </footer>
        </main>

        <aside className={`lesson-sidebar${menuOpen ? ' is-open' : ''}`} aria-label="Lesson navigation">
          <div className="sidebar-top"><div><span className="sidebar-eyebrow">YOUR LESSON</span><h2>Learning path</h2></div><button type="button" className="icon-button close-menu" onClick={() => setMenuOpen(false)} aria-label="Close lesson navigation"><X size={18} /></button></div>
          <div className="sidebar-progress-card"><div className="sidebar-progress-copy"><span>Progress</span><strong>{progress}%</strong></div><div className="sidebar-progress-track"><span style={{ width: `${progress}%` }} /></div><p>Step {activeSlide} of {slides.length} · about 12 minutes</p></div>
          <nav className="slide-nav" aria-label="Lesson slides">
            <ol>
              {slides.map((slide, index) => {
                const Icon = slideIcons[index]
                const active = slide.id === activeSlide
                const done = completed.includes(slide.id)
                return (
                  <li key={slide.id}>
                    <button type="button" className={`slide-nav-item${active ? ' active' : ''}${done ? ' completed' : ''}`} onClick={() => goToSlide(slide.id)} aria-current={active ? 'step' : undefined}>
                      <span className="slide-nav-number">{done ? <Check size={14} /> : <Icon size={16} />}</span>
                      <span className="slide-nav-text"><strong>{slide.shortTitle}</strong><small>{slide.kind}</small></span>
                      {active ? <span className="nav-active-dot" /> : null}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>
          <div className="sidebar-footer"><div className="sidebar-help-icon"><CircleHelp size={16} /></div><div><strong>Take your time</strong><p>Try again whenever you need to.</p></div></div>
        </aside>
      </div>
      {menuOpen && <button type="button" className="drawer-scrim" onClick={() => setMenuOpen(false)} aria-label="Close lesson navigation" />}
      {party > 0 && <Confetti key={party} />}
      <div className="sr-only" role="status" aria-live="polite">Slide {activeSlide} of {slides.length}: {currentSlide.title}</div>
    </div>
  )
}
