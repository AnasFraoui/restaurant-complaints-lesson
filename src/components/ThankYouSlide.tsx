import { ArrowRight, Check, PartyPopper, RotateCcw } from 'lucide-react'
import SpeakButton from './SpeakButton'

const examples = [
  'Excuse me. My food is cold.',
  'I’m very sorry about that.',
  'That’s okay, thank you.',
]

export default function ThankYouSlide({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="lesson-content thanks-slide">
      <span className="thanks-badge"><Check size={18} /> Lesson complete</span>
      <span className="thanks-icon"><PartyPopper size={44} /></span>
      <h2>Thank you!</h2>
      <p className="thanks-lead">What did you learn today? For example:</p>
      <ul className="thanks-examples">
        {examples.map((text) => (
          <li key={text}><span>“{text}”</span><SpeakButton compact text={text} /></li>
        ))}
      </ul>
      <div className="activity-card thanks-more">
        <h3>Discover more lessons</h3>
        <p>You can now explain a problem politely in a restaurant. Keep going! Explore our other free English lessons and practise speaking, listening and new words for everyday life.</p>
        <div>
          <a className="primary-button" href="https://bostonenglishcenter.com/free-english-materials" target="_blank" rel="noreferrer">Discover other lessons <ArrowRight size={17} /></a>
          <button type="button" className="secondary-button" onClick={onRestart}><RotateCcw size={16} /> Review this lesson</button>
        </div>
      </div>
    </div>
  )
}
