import { useEffect, useRef, useState } from 'react'
import { boards, Pin, BoardId, Tone } from './data/pins'
import { Art } from './PinCard'
import { fileToDataUrl } from './store'

function useEsc(fn: () => void) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && fn()
    window.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = '' }
  }, [fn])
}

export function PinModal({ pin, saved, related, onClose, onSave, onOpen, onDelete }: {
  pin: Pin; saved: boolean; related: Pin[]; onClose: () => void; onSave: () => void; onOpen: (p: Pin) => void; onDelete?: () => void
}) {
  useEsc(onClose)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.scrollTo({ top: 0 }) }, [pin.id])
  const textual = pin.kind !== 'photo' && pin.kind !== 'future' || !pin.image
  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={pin.title}>
      <button className="x" onClick={onClose} aria-label="Close">×</button>
      <div className="sheet" ref={ref} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-media">
          {pin.kind === 'photo' || pin.kind === 'future' ? (
            <Art pin={pin} />
          ) : (
            <div className={`textcard big tone-${pin.tone} k-${pin.kind}`}>
              {pin.kind === 'stat' ? <><b className="stat">{pin.title}</b><i className="stat-l">{pin.meta}</i></> : <p className={pin.kind === 'note' ? 'script' : 'serif'}>{pin.text}</p>}
            </div>
          )}
        </div>
        <div className="sheet-info">
          <div className="row">
            <span className="eyebrow">{pin.meta ?? labelFor(pin.board)}</span>
            <button className={`save ${saved ? 'on' : ''}`} onClick={onSave}>{saved ? 'Saved' : 'Save'}</button>
          </div>
          <h2>{pin.title}</h2>
          {pin.body ? (
            <div className="letter">{pin.body.map((l, i) => <p key={i} className={i === 0 || i >= pin.body!.length - 2 ? 'script' : ''}>{l}</p>)}</div>
          ) : pin.kind === 'photo' || pin.kind === 'future' || pin.kind === 'stat' ? (
            <p className="desc">{pin.text}</p>
          ) : null}
          {pin.mine && onDelete ? <button className="ghost" onClick={onDelete}>Delete this pin</button> : null}
          <h4>More like this</h4>
          <div className="mini">
            {related.map((r) => (
              <button key={r.id} className={`mini-card tone-${r.tone}`} onClick={() => onOpen(r)}>
                <span>{r.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {void textual}
    </div>
  )
}

const labelFor = (b: string) => boards.find((x) => x.id === b)?.label ?? ''

export function CreateModal({ onClose, onCreate }: { onClose: () => void; onCreate: (p: Pin) => void }) {
  useEsc(onClose)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [board, setBoard] = useState<BoardId>('memories')
  const [img, setImg] = useState<{ url: string; ratio: number } | null>(null)
  const [busy, setBusy] = useState(false)
  const tones: Tone[] = ['navy', 'blush', 'raspberry', 'ivory', 'mauve']
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() && !text.trim() && !img) return
    onCreate({
      id: `mine-${Date.now()}`, board, mine: true, tone: tones[Math.floor(Math.random() * tones.length)],
      kind: img ? 'photo' : 'note', title: title.trim() || 'Untitled', text: text.trim(), image: img?.url, ratio: img?.ratio, meta: 'Added by us',
    })
  }
  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Create a pin">
      <button className="x" onClick={onClose} aria-label="Close">×</button>
      <form className="sheet create" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h2>Create a pin</h2>
        <label className={`drop ${img ? 'has' : ''}`}>
          {img ? <img src={img.url} alt="Your chosen photo" /> : <span>{busy ? 'Preparing…' : 'Tap to add a photo (optional)'}</span>}
          <input type="file" accept="image/*" hidden onChange={async (e) => {
            const f = e.target.files?.[0]
            if (!f) return
            setBusy(true)
            try { setImg(await fileToDataUrl(f)) } finally { setBusy(false) }
          }} />
        </label>
        <input placeholder="Add a title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
        <textarea placeholder="Write the memory, the note, the little thing…" value={text} onChange={(e) => setText(e.target.value)} rows={4} maxLength={800} />
        <select value={board} onChange={(e) => setBoard(e.target.value as BoardId)} aria-label="Board">
          {boards.filter((b) => b.id !== 'all' && b.id !== 'saved').map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
        </select>
        <p className="fine">Pins you add stay on this device only (browser storage).</p>
        <button className="save big" type="submit">Save pin</button>
      </form>
    </div>
  )
}
