import { ExternalLink, Puzzle } from 'lucide-react'

type Props = { onComplete: () => void }

const WORDWALL_EMBED_URL =
  'https://wordwall.net/embed/02d87ff201344d76b9d42c03e23948f2?themeId=61&templateId=72&fontStackId=0'

const WORDWALL_ACTIVITY_URL =
  'https://wordwall.net/resource/73410438/english/complaining-at-a-restaurant'

export default function SentenceOrderActivity({ onComplete }: Props) {
  return (
    <section className="activity-card sentence-activity" aria-labelledby="sentence-title">
      <div className="activity-card-head sentence-head">
        <div>
          <div className="card-kicker"><Puzzle size={15} /> Practice 3 · Sentence order</div>
          <h2 id="sentence-title">Put the words in the correct order</h2>
          <p>Complete the interactive activity below. Arrange the words to make polite restaurant complaint sentences.</p>
        </div>
      </div>

      <div className="wordwall-embed-wrap">
        <iframe
          src={WORDWALL_EMBED_URL}
          title="Complaining at a restaurant — Wordwall sentence-order activity"
          width="500"
          height="380"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      <div className="wordwall-footer">
        <a href={WORDWALL_ACTIVITY_URL} target="_blank" rel="noreferrer">
          Open activity on Wordwall <ExternalLink size={14} />
        </a>
        <button type="button" className="primary-button compact-button" onClick={onComplete}>
          I have finished <span aria-hidden="true">✓</span>
        </button>
      </div>
    </section>
  )
}
