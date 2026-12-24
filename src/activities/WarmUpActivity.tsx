import { useState } from 'react'
import { Check, RotateCcw, Sparkles, X } from 'lucide-react'
import { warmUpPairs } from '../data/lesson'
import { playSound } from '../lib/sound'

const replyOrder = [2, 4, 1, 0, 3]

type Props = { onComplete: () => void }

export default function WarmUpActivity({ onComplete }: Props) {
  const [selectedComplaint, setSelectedComplaint] = useState<number | null>(null)
  const [matched, setMatched] = useState<number[]>([])
  const [wrong, setWrong] = useState<number | null>(null)
  const [message, setMessage] = useState('')

  const chooseComplaint = (index: number) => {
    if (matched.includes(index)) return
    playSound('tap')
    setSelectedComplaint(index)
    setWrong(null)
    setMessage('Now choose the response that matches this complaint.')
  }

  const chooseResponse = (pairIndex: number) => {
    if (selectedComplaint === null || matched.includes(pairIndex)) return
    if (selectedComplaint === pairIndex) {
      const next = [...matched, pairIndex]
      playSound('correct')
      setMatched(next)
      setSelectedComplaint(null)
      setWrong(null)
      setMessage(next.length === warmUpPairs.length ? 'Excellent — every neighbour complaint has a thoughtful reply.' : 'That’s a good match. Choose another complaint.')
      if (next.length === warmUpPairs.length) onComplete()
      return
    }
    playSound('wrong')
    setWrong(pairIndex)
    setMessage('Not quite. Think about which response solves that problem politely.')
    window.setTimeout(() => setWrong(null), 700)
  }

  const reset = () => {
    setSelectedComplaint(null)
    setMatched([])
    setWrong(null)
    setMessage('Choose a complaint, then select the reply that fits.')
  }

  return (
    <section className="activity-card warmup-activity" aria-labelledby="warmup-title">
      <div className="activity-card-head">
        <div>
          <div className="card-kicker"><Sparkles size={15} /> Quick warm-up</div>
          <h2 id="warmup-title">What’s a helpful reply?</h2>
          <p>Choose a complaint on the left, then match it with a response on the right.</p>
        </div>
        <div className="mini-score" aria-label={`${matched.length} of ${warmUpPairs.length} pairs matched`}>
          <strong>{matched.length}<span>/{warmUpPairs.length}</span></strong>
          <span>matched</span>
        </div>
      </div>
      <div className="match-progress" aria-hidden="true"><i style={{ width: `${(matched.length / warmUpPairs.length) * 100}%` }} /></div>
      <div className="match-columns">
        <div className="match-column">
          <h3><span className="column-dot complaint-dot" /> The complaint</h3>
          <div className="match-list">
            {warmUpPairs.map((pair, index) => {
              const done = matched.includes(index)
              return (
                <button
                  type="button"
                  key={pair.complaint}
                  className={`match-card complaint-card${selectedComplaint === index ? ' is-selected' : ''}${done ? ' is-matched' : ''}`}
                  onClick={() => chooseComplaint(index)}
                  aria-pressed={selectedComplaint === index}
                  disabled={done}
                >
                  <span className="match-number">{String(index + 1).padStart(2, '0')}</span>
                  <span>{pair.complaint}</span>
                  <span className="match-status">{done ? <Check size={16} /> : selectedComplaint === index ? 'Selected' : ''}</span>
                </button>
              )
            })}
          </div>
        </div>
        <div className="match-column">
          <h3><span className="column-dot response-dot" /> The response</h3>
          <div className="match-list">
            {replyOrder.map((pairIndex) => {
              const pair = warmUpPairs[pairIndex]
              const done = matched.includes(pairIndex)
              return (
                <button
                  type="button"
                  key={pair.response}
                  className={`match-card response-card${done ? ' is-matched' : ''}${wrong === pairIndex ? ' is-wrong' : ''}`}
                  onClick={() => chooseResponse(pairIndex)}
                  aria-pressed={done}
                  disabled={done || selectedComplaint === null}
                >
                  <span className="response-mark">{done ? <Check size={17} /> : <span />}</span>
                  <span>{pair.response}</span>
                  {wrong === pairIndex && <X size={15} className="wrong-icon" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>
      <div className={`activity-feedback ${matched.length === warmUpPairs.length ? 'is-success' : ''}`} role="status" aria-live="polite">
        {matched.length === warmUpPairs.length ? <Check size={17} /> : null}
        <span>{message || 'Choose a complaint, then select the reply that fits.'}</span>
        <button type="button" className="text-button reset-link" onClick={reset}><RotateCcw size={14} /> Reset</button>
      </div>
    </section>
  )
}
