// Sound effects are generated with the Web Audio API, so no audio files are needed.
type Effect = 'tap' | 'correct' | 'wrong' | 'complete' | 'slide'

// [frequency in Hz, start in seconds, duration in seconds]
const effects: Record<Effect, [number, number, number][]> = {
  tap: [[520, 0, 0.05]],
  slide: [[392, 0, 0.07], [523, 0.05, 0.09]],
  correct: [[659, 0, 0.12], [988, 0.09, 0.2]],
  wrong: [[233, 0, 0.14], [175, 0.11, 0.22]],
  complete: [[523, 0, 0.14], [659, 0.11, 0.14], [784, 0.22, 0.14], [1047, 0.33, 0.4]],
}

let context: AudioContext | null = null
let muted = false
try { muted = localStorage.getItem('lesson-muted') === '1' } catch { /* storage is optional */ }

export const isMuted = () => muted

export function setMuted(value: boolean) {
  muted = value
  if (value) window.speechSynthesis?.cancel()
  try { localStorage.setItem('lesson-muted', value ? '1' : '0') } catch { /* storage is optional */ }
}

export function playSound(effect: Effect) {
  if (muted || !window.AudioContext) return
  context ??= new AudioContext()
  void context.resume()
  const now = context.currentTime
  for (const [frequency, start, duration] of effects[effect]) {
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = effect === 'wrong' ? 'triangle' : 'sine'
    oscillator.frequency.value = frequency
    gain.gain.setValueAtTime(0.0001, now + start)
    gain.gain.exponentialRampToValueAtTime(0.14, now + start + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration)
    oscillator.connect(gain).connect(context.destination)
    oscillator.start(now + start)
    oscillator.stop(now + start + duration + 0.02)
  }
}

export type Voice = 'narrator' | 'waiter' | 'customer'

export function speak(text: string, role: Voice = 'narrator', onDone?: () => void) {
  if (muted || !window.speechSynthesis) return false
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'))
  const natural = voices.filter((v) => /natural|google|samantha|daniel/i.test(v.name))
  const pool = natural.length ? natural : voices
  utterance.voice = pool[role === 'waiter' && pool.length > 1 ? 1 : 0] ?? null
  utterance.lang = 'en-US'
  utterance.rate = 0.88
  utterance.pitch = role === 'waiter' ? 0.85 : role === 'customer' ? 1.15 : 1
  utterance.onend = () => onDone?.()
  utterance.onerror = () => onDone?.()
  window.speechSynthesis.speak(utterance)
  return true
}
