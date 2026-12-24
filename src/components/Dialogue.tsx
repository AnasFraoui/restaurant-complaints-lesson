import { useEffect, useRef, useState } from 'react'
import { ConciergeBell, Play, Square, User } from 'lucide-react'
import { dialogueLines } from '../data/lesson'
import { speak } from '../lib/sound'
import SpeakButton from './SpeakButton'

export default function Dialogue({ active }: { active: boolean }) {
  const [playing, setPlaying] = useState<number | null>(null)
  const run = useRef(0)

  const stop = () => {
    run.current += 1
    setPlaying(null)
    window.speechSynthesis?.cancel()
  }

  // Stop the conversation when the learner leaves the slide.
  useEffect(() => { if (!active) stop() }, [active])

  const playFrom = (index: number, id: number) => {
    if (id !== run.current) return
    const line = dialogueLines[index]
    if (!line) return setPlaying(null)
    const started = speak(line.text, line.speaker === 'Waiter' ? 'waiter' : 'customer', () => playFrom(index + 1, id))
    setPlaying(started ? index : null)
  }

  return (
    <>
      <button type="button" className="primary-button play-all" onClick={() => (playing === null ? playFrom(0, ++run.current) : stop())}>
        {playing === null ? <><Play size={16} fill="currentColor" /> Play conversation</> : <><Square size={14} fill="currentColor" /> Stop</>}
      </button>
      <div className="dialogue-lines">
        {dialogueLines.map((line, index) => {
          const Avatar = line.speaker === 'Waiter' ? ConciergeBell : User
          return (
            <div className={`dialogue-line ${line.tone}${playing === index ? ' is-playing' : ''}`} key={`${line.speaker}-${index}`}>
              <span className="speaker-avatar"><Avatar size={20} /></span>
              <div className="dialogue-bubble"><span className="speaker-name">{line.speaker}</span><p>{line.text}</p></div>
              <SpeakButton compact text={line.text} role={line.speaker === 'Waiter' ? 'waiter' : 'customer'} label={`Listen to ${line.speaker}`} />
            </div>
          )
        })}
      </div>
    </>
  )
}
