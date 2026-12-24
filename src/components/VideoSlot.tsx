import { useEffect, useState } from 'react'
import { ExternalLink, MessageCircle, Play, Volume2 } from 'lucide-react'
import type { VIDEO_SLOTS } from '../data/lesson'
import coverPhoto from '../assets/cover.jpg'

type VideoSlotData = (typeof VIDEO_SLOTS)[keyof typeof VIDEO_SLOTS]

// Shows a thumbnail first and loads the embed only after a click.
// Leaving the slide removes the embed, which also stops its sound.
export default function VideoSlot({ slot, active }: { slot: VideoSlotData; active: boolean }) {
  const [started, setStarted] = useState(false)
  useEffect(() => { if (!active) setStarted(false) }, [active])

  const url = new URL(slot.src)
  const isVideo = url.hostname === 'www.youtube.com'
  if (isVideo) url.searchParams.set('autoplay', '1')
  const external = isVideo ? `https://www.youtube.com/watch?v=${url.pathname.split('/').pop()}` : slot.src

  return (
    <div className="video-block">
      <div className="video-frame">
        {started ? (
          <iframe src={url.href} title={slot.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <button type="button" className={`poster ${isVideo ? 'poster-video' : 'poster-game'}`} onClick={() => setStarted(true)} aria-label={`${isVideo ? 'Play' : 'Start'}: ${slot.title}`}>
            {isVideo && <img src={coverPhoto} alt="" />}
            <span className="poster-tag">{isVideo ? <Volume2 size={15} /> : <MessageCircle size={15} />}{isVideo ? 'Video' : 'Interactive game'}</span>
            <span className="poster-play"><Play size={30} fill="currentColor" /></span>
            <strong>{isVideo ? 'Watch the restaurant dialogue' : 'Start the warm-up game'}</strong>
            <small>{slot.description}</small>
          </button>
        )}
      </div>
      <a className="video-link" href={external} target="_blank" rel="noreferrer">Not loading? Open in a new tab <ExternalLink size={14} /></a>
    </div>
  )
}
