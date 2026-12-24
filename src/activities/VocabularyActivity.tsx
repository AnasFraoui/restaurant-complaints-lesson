import { useState } from 'react'
import { BadgeCheck, BookOpenText, Check, ChefHat, ChevronDown, ChevronUp, CookingPot, CupSoda, Gift, HandPlatter, Hourglass, Receipt, ReceiptText, Sparkles, Thermometer, Utensils } from 'lucide-react'
import { playSound } from '../lib/sound'
import { vocabulary } from '../data/lesson'
import SpeakButton from '../components/SpeakButton'

// Same order as the vocabulary list.
const icons = [Thermometer, Utensils, CookingPot, ChefHat, Hourglass, HandPlatter, CupSoda, Receipt, ReceiptText, BadgeCheck]

type Props = { onComplete: () => void }

export default function VocabularyActivity({ onComplete }: Props) {
  const [openWords, setOpenWords] = useState<string[]>([])
  const [learnedWords, setLearnedWords] = useState<string[]>([])

  const toggleOpen = (word: string) => {
    playSound('tap')
    setOpenWords((current) => current.includes(word) ? current.filter((item) => item !== word) : [...current, word])
  }

  const toggleLearned = (word: string) => {
    const next = learnedWords.includes(word) ? learnedWords.filter((item) => item !== word) : [...learnedWords, word]
    if (next.length > learnedWords.length) playSound('correct')
    setLearnedWords(next)
    if (next.length === vocabulary.length) onComplete()
  }

  return (
    <section className="vocabulary-activity" aria-labelledby="vocabulary-title">
      <div className="section-intro">
        <div>
          <div className="card-kicker"><BookOpenText size={15} /> New vocabulary</div>
          <h2 id="vocabulary-title">Ten words for a better conversation</h2>
          <p>Open a card to see its meaning and example. Mark it learned when you feel ready.</p>
        </div>
        <div className="vocab-progress" aria-label={`${learnedWords.length} of ${vocabulary.length} words marked learned`}>
          <span className="vocab-progress-number">{learnedWords.length}<small>/{vocabulary.length}</small></span>
          <span className="vocab-progress-label">learned</span>
        </div>
      </div>
      <div className="vocabulary-grid">
        {vocabulary.map((item, index) => {
          const open = openWords.includes(item.word)
          const learned = learnedWords.includes(item.word)
          const Icon = icons[index] ?? Gift
          return (
            <article className={`vocab-card${open ? ' is-open' : ''}${learned ? ' is-learned' : ''}`} key={item.word}>
              <button type="button" className="vocab-card-main" onClick={() => toggleOpen(item.word)} aria-expanded={open}>
                <span className="vocab-index"><Icon size={20} /></span>
                <span className="vocab-word-wrap"><strong>{item.word}</strong><small>{open ? 'Tap to close' : 'Tap to reveal the meaning'}</small></span>
                {learned ? <span className="learned-check"><Check size={14} /></span> : open ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
              </button>
              {open && (
                <div className="vocab-reveal">
                  <p>{item.meaning}</p>
                  <blockquote>“{item.example}”</blockquote>
                  <div className="vocab-card-actions">
                    <SpeakButton compact text={`${item.word}. ${item.meaning}. Example: ${item.example}`} label="Listen" />
                    <button type="button" className={`learn-button${learned ? ' marked' : ''}`} onClick={() => toggleLearned(item.word)}>
                      {learned ? <><Check size={15} /> Learned</> : 'I know this'}
                    </button>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
      <div className={`vocab-footer${learnedWords.length === vocabulary.length ? ' is-done' : ''}`} role="status" aria-live="polite">
        <Sparkles size={16} />
        <span>{learnedWords.length === vocabulary.length ? 'Wonderful — you’ve marked every word as learned.' : `${vocabulary.length - learnedWords.length} ${vocabulary.length - learnedWords.length === 1 ? 'word' : 'words'} left to mark as learned.`}</span>
      </div>
    </section>
  )
}
