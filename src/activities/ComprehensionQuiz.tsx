import { useState } from 'react'
import { ArrowRight, Check, RotateCcw, Sparkles, X } from 'lucide-react'
import { quizQuestions } from '../data/lesson'
import { playSound } from '../lib/sound'

type Props = { onComplete: () => void }

export default function ComprehensionQuiz({ onComplete }: Props) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const [correct, setCorrect] = useState(false)
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState(false)
  const [finished, setFinished] = useState(false)

  const question = quizQuestions[questionIndex]

  const select = (index: number) => {
    if (correct || choice === index) return
    setChoice(index)
    if (index === question.answer) {
      playSound('correct')
      setCorrect(true)
      // Only a first-try answer counts towards the score.
      if (!missed) setScore((value) => value + 1)
    } else {
      playSound('wrong')
      setMissed(true)
    }
  }

  const advance = () => {
    if (questionIndex === quizQuestions.length - 1) {
      setFinished(true)
      onComplete()
      return
    }
    setQuestionIndex((value) => value + 1)
    setChoice(null)
    setCorrect(false)
    setMissed(false)
  }

  const restart = () => {
    setQuestionIndex(0)
    setChoice(null)
    setCorrect(false)
    setScore(0)
    setMissed(false)
    setFinished(false)
  }

  if (finished) {
    return (
      <section className="activity-card quiz-result" aria-live="polite">
        <span className="result-icon"><Sparkles size={26} /></span>
        <p className="card-kicker">Quiz complete</p>
        <h2>You got {score} out of {quizQuestions.length}</h2>
        <p>{score >= 5 ? 'Great listening — you caught the important details.' : 'Nice effort. Read the dialogue again, then give it another try.'}</p>
        <button type="button" className="secondary-button" onClick={restart}><RotateCcw size={16} /> Try the quiz again</button>
      </section>
    )
  }

  return (
    <section className="activity-card quiz-activity" aria-labelledby="quiz-question">
      <div className="quiz-topline">
        <div>
          <div className="card-kicker"><Sparkles size={15} /> Comprehension check</div>
          <span className="quiz-type">{question.kind}</span>
        </div>
        <div className="quiz-count"><strong>{String(questionIndex + 1).padStart(2, '0')}</strong><span> / {String(quizQuestions.length).padStart(2, '0')}</span></div>
      </div>
      <div className="quiz-progress" aria-hidden="true"><i style={{ width: `${((questionIndex + (correct ? 1 : 0)) / quizQuestions.length) * 100}%` }} /></div>
      <h2 id="quiz-question">{question.prompt}</h2>
      <div className="quiz-options">
        {question.options.map((option, index) => {
          const isAnswer = index === question.answer
          const wasChosen = choice === index
          const state = correct && isAnswer ? 'is-correct' : wasChosen && !correct ? 'is-incorrect' : ''
          return (
            <button
              type="button"
              key={option}
              className={`quiz-option ${state}`}
              onClick={() => select(index)}
              aria-pressed={wasChosen}
              disabled={correct}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
              {correct && isAnswer ? <Check size={18} /> : wasChosen && !correct ? <X size={18} /> : null}
            </button>
          )
        })}
      </div>
      <div className={`quiz-feedback ${correct ? 'is-success' : choice !== null ? 'is-retry' : ''}`} role="status" aria-live="polite">
        {correct ? <Check size={17} /> : choice !== null ? <X size={17} /> : <span className="feedback-dot" />}
        <p>{correct ? question.explanation : choice !== null ? 'Not quite. Try another answer.' : 'Choose the best answer.'}</p>
        {correct ? (
          <button type="button" className="primary-button compact-button" onClick={advance}>
            {questionIndex === quizQuestions.length - 1 ? 'See my score' : 'Next question'} <ArrowRight size={16} />
          </button>
        ) : choice !== null ? (
          <button type="button" className="text-button" onClick={() => setChoice(null)}><RotateCcw size={14} /> Try again</button>
        ) : <span className="quiz-score">Score <strong>{score}</strong></span>}
      </div>
    </section>
  )
}
