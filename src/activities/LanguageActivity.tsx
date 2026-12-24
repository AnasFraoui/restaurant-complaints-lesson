import { useState } from 'react'
import { Check, HeartHandshake, MessageSquareText, Frown, Smile, RotateCcw, Sparkles, X } from 'lucide-react'
import { languageScenarios, phraseCategories } from '../data/lesson'
import { playSound } from '../lib/sound'
import SpeakButton from '../components/SpeakButton'

type Props = { onComplete: () => void }

export default function LanguageActivity({ onComplete }: Props) {
  const [activeCategory, setActiveCategory] = useState(0)
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [done, setDone] = useState<number[]>([])
  const category = phraseCategories[activeCategory]
  const scenario = languageScenarios[scenarioIndex]
  const isCorrect = selected === scenario.answer

  const choose = (index: number) => {
    if (selected !== null) return
    setSelected(index)
    playSound(index === scenario.answer ? 'correct' : 'wrong')
    if (index === scenario.answer) {
      const next = [...done, scenarioIndex]
      setDone(next)
      if (next.length === languageScenarios.length) onComplete()
    }
  }

  const advance = () => {
    setScenarioIndex(1)
    setSelected(null)
  }

  const retry = () => setSelected(null)

  return (
    <section className="language-activity" aria-labelledby="language-title">
      <div className="section-intro">
        <div>
          <div className="card-kicker"><HeartHandshake size={15} /> New language</div>
          <h2 id="language-title">A kind, clear response can change everything</h2>
          <p>Explore the phrases, then choose what you would say in two restaurant situations.</p>
        </div>
        <div className="language-stamp"><MessageSquareText size={17} /><span>Useful<br />expressions</span></div>
      </div>
      <div className="phrase-tabs" role="tablist" aria-label="Restaurant apology phrases">
        {phraseCategories.map((item, index) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === index}
            className={`phrase-tab tone-${item.color}${activeCategory === index ? ' active' : ''}`}
            key={item.key}
            onClick={() => setActiveCategory(index)}
          >
            <span className="phrase-tab-icon">{index === 0 ? <HeartHandshake size={17} /> : index === 1 ? <Smile size={17} /> : <Frown size={17} />}</span>
            <span>{item.title}</span>
          </button>
        ))}
      </div>
      <div className={`phrase-panel tone-${category.color}`} role="tabpanel">
        <div className="phrase-panel-heading">
          <div><span className="phrase-panel-eyebrow">{category.eyebrow}</span><h3>{category.title}</h3></div>
          <span className="phrase-count">{category.phrases.length} phrases</span>
        </div>
        <div className="phrase-list">
          {category.phrases.map((phrase, index) => (
            <div className="phrase-row" key={phrase}>
              <span className="phrase-number">{String(index + 1).padStart(2, '0')}</span>
              <strong>{phrase}</strong>
              <SpeakButton compact text={phrase} label="Listen" />
            </div>
          ))}
        </div>
      </div>
      <section className="language-challenge" aria-labelledby="language-practice-title">
        <div className="challenge-heading">
          <div><div className="card-kicker"><Sparkles size={15} /> Your turn</div><h3 id="language-practice-title">What would you say?</h3></div>
          <span className="challenge-step">Situation {scenarioIndex + 1} / {languageScenarios.length}</span>
        </div>
        <p className="scenario-prompt">{scenario.prompt}</p>
        <div className="scenario-options">
          {scenario.options.map((option, index) => {
            const chosen = selected === index
            const state = selected !== null && index === scenario.answer && isCorrect ? 'correct' : chosen && !isCorrect ? 'incorrect' : ''
            return (
              <button type="button" className={`scenario-option ${state}`} key={option} onClick={() => choose(index)} disabled={selected !== null} aria-pressed={chosen}>
                <span className="scenario-radio">{selected !== null && index === scenario.answer && isCorrect ? <Check size={15} /> : chosen && !isCorrect ? <X size={14} /> : null}</span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>
        {selected !== null && (
          <div className={`scenario-feedback ${isCorrect ? 'success' : 'error'}`} role="status" aria-live="polite">
            {isCorrect ? <><Check size={17} /><span>{scenario.feedback}</span>{scenarioIndex === 0 ? <button type="button" className="primary-button compact-button" onClick={advance}>Next situation <span aria-hidden="true">→</span></button> : <span className="success-note">Both situations complete!</span>}</> : <><X size={17} /><span>Try a phrase that matches how you feel. You can be polite and still ask for a solution.</span><button type="button" className="text-button" onClick={retry}><RotateCcw size={14} /> Try again</button></>}
          </div>
        )}
      </section>
    </section>
  )
}
