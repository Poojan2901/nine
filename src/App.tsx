import { useEffect, useMemo, useState } from 'react'
import { boards, seedPins, Pin } from './data/pins'
import { PinCard } from './PinCard'
import { PinModal, CreateModal } from './Modals'
import { useMine, useSaved, daysTogether } from './store'

export default function App() {
  const [mine, setMine] = useMine()
  const [saved, setSaved] = useSaved()
  const [board, setBoard] = useState<string>('all')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<Pin | null>(null)
  const [creating, setCreating] = useState(false)
  const [days, setDays] = useState(daysTogether())
  useEffect(() => { const t = setInterval(() => setDays(daysTogether()), 60000); return () => clearInterval(t) }, [])

  const all = useMemo(() => [...mine, ...seedPins], [mine])
  const shown = useMemo(() => {
    const n = q.trim().toLowerCase()
    return all.filter((p) => {
      if (board === 'saved' ? !saved.includes(p.id) : board !== 'all' && p.board !== board) return false
      if (!n) return true
      return `${p.title} ${p.meta ?? ''} ${p.text ?? ''} ${(p.body ?? []).join(' ')}`.toLowerCase().includes(n)
    })
  }, [all, board, q, saved])
  const toggle = (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const related = (p: Pin) => all.filter((x) => x.board === p.board && x.id !== p.id).slice(0, 6)

  return (
    <>
      <header className="top">
        <a className="logo" href="/" aria-label="Pinu and Kira">
          <span className="dot" />
        </a>
        <div className="search">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M10 3a7 7 0 1 0 4.2 12.6l4.6 4.6 1.4-1.4-4.6-4.6A7 7 0 0 0 10 3zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" fill="currentColor" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search our nine months" aria-label="Search" />
          {q ? <button className="clear" onClick={() => setQ('')} aria-label="Clear search">×</button> : null}
        </div>
        <span className="chip-days" title="Live count since 15 March 2026">Day {days}</span>
        <button className="plus" onClick={() => setCreating(true)} aria-label="Create a pin">+</button>
      </header>

      <nav className="chips" aria-label="Boards">
        {boards.map((b) => (
          <button key={b.id} className={`chip ${board === b.id ? 'on' : ''}`} onClick={() => setBoard(b.id)}>
            {b.label}{b.id === 'saved' && saved.length ? ` · ${saved.length}` : ''}
          </button>
        ))}
      </nav>

      <main>
        {board === 'all' && !q ? (
          <section className="welcome">
            <h1>Our nine months</h1>
            <p>15 March – 15 December 2026 · for Kira, from Pinu</p>
          </section>
        ) : null}
        {shown.length === 0 ? (
          <p className="empty">{board === 'saved' ? 'Nothing saved yet. Tap Save on anything that makes you smile.' : 'No pins match that.'}</p>
        ) : (
          <div className="masonry">
            {shown.map((p) => (
              <PinCard key={p.id} pin={p} saved={saved.includes(p.id)} onOpen={() => setOpen(p)} onSave={() => toggle(p.id)} />
            ))}
          </div>
        )}
      </main>

      {open ? (
        <PinModal
          pin={open}
          saved={saved.includes(open.id)}
          related={related(open)}
          onClose={() => setOpen(null)}
          onSave={() => toggle(open.id)}
          onOpen={setOpen}
          onDelete={open.mine ? () => { setMine((m) => m.filter((x) => x.id !== open.id)); setOpen(null) } : undefined}
        />
      ) : null}
      {creating ? <CreateModal onClose={() => setCreating(false)} onCreate={(p) => { setMine((m) => [p, ...m]); setCreating(false); setBoard('all') }} /> : null}
    </>
  )
}
