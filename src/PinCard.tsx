import { useState } from 'react'
import type { Pin } from './data/pins'

/** A soft, tasteful placeholder drawn in CSS (shown when a photo file is missing). */
export function Art({ pin, fill }: { pin: Pin; fill?: boolean }) {
  const [bad, setBad] = useState(false)
  const [natural, setNatural] = useState<number | null>(null)
  const ratio = natural ?? pin.ratio ?? 1.3
  const style = fill ? { height: '100%' } : { aspectRatio: `1 / ${ratio}` }
  if (pin.image && !bad) {
    return <img className="art" style={style} src={pin.image} alt={`${pin.title}${pin.meta ? ' — ' + pin.meta : ''}`} loading="lazy" onError={() => setBad(true)} onLoad={(e) => { const im = e.target as HTMLImageElement; if (!im.naturalWidth) setBad(true); else setNatural(im.naturalHeight / im.naturalWidth) }} />
  }
  return (
    <div className={`art ph tone-${pin.tone}`} style={style} role="img" aria-label={pin.title}>
      <span className="ph-title">{pin.title}</span>
      {pin.image ? <span className="ph-hint">add {pin.image.replace('/pins/', 'public/pins/')}</span> : null}
    </div>
  )
}

export function PinCard({ pin, saved, onOpen, onSave }: { pin: Pin; saved: boolean; onOpen: () => void; onSave: () => void }) {
  const textual = pin.kind === 'note' || pin.kind === 'quote' || pin.kind === 'stat' || pin.kind === 'letter'
  return (
    <article className="pin">
      <div className="pin-media" onClick={onOpen} role="button" tabIndex={0} aria-label={`Open ${pin.title}`} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen())}>
        {textual ? (
          <div className={`textcard tone-${pin.tone} k-${pin.kind}`}>
            {pin.kind === 'stat' ? (
              <>
                <b className="stat">{pin.title}</b>
                <i className="stat-l">{pin.meta}</i>
                <p>{pin.text}</p>
              </>
            ) : pin.kind === 'letter' ? (
              <>
                <span className="eyebrow">{pin.meta}</span>
                <h3>{pin.title}</h3>
                <p className="excerpt">{pin.text}</p>
                <span className="more">Read the letter →</span>
              </>
            ) : (
              <>
                {pin.meta ? <span className="eyebrow">{pin.meta}</span> : null}
                <p className={pin.kind === 'note' ? 'script' : 'serif'}>{pin.text}</p>
                {pin.kind === 'quote' ? <span className="by">— {pin.title}</span> : null}
              </>
            )}
          </div>
        ) : (
          <Art pin={pin} />
        )}
        <div className="veil">
          <button className={`save ${saved ? 'on' : ''}`} onClick={(e) => { e.stopPropagation(); onSave() }}>
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
      {!textual ? (
        <div className="cap">
          <strong>{pin.title}</strong>
          {pin.meta ? <span>{pin.meta}</span> : null}
          {pin.text ? <p className="cap-text">{pin.text}</p> : null}
        </div>
      ) : null}
    </article>
  )
}
