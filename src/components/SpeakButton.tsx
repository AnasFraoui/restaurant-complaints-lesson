import { useState } from 'react'
import { Square, Volume2 } from 'lucide-react'
import { speak, type Voice } from '../lib/sound'

type Props = {
  text: string
  label?: string
  compact?: boolean
  role?: Voice
}

export default function SpeakButton({ text, label = 'Listen', compact = false, role }: Props) {
  const [speaking, setSpeaking] = useState(false)

  const toggle = () => {
    if (speaking) {
      window.speechSynthesis.cancel()
      setSpeaking(false)
      return
    }
    setSpeaking(speak(text, role, () => setSpeaking(false)))
  }

  return (
    <button
      type="button"
      className={`${compact ? 'icon-button' : 'secondary-button'} speak-button${speaking ? ' is-speaking' : ''}`}
      onClick={toggle}
      aria-label={speaking ? 'Stop audio' : `${label}: ${text}`}
      title={speaking ? 'Stop' : label}
    >
      {speaking ? <Square size={14} fill="currentColor" /> : <Volume2 size={19} />}
      {!compact && <span>{speaking ? 'Stop' : label}</span>}
    </button>
  )
}
