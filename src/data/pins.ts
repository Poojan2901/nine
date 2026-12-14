import { loveNotes } from './notes'
import { promises } from './promises'
import { futureMoments } from './future'
import { openWhenLetters, apologyParagraphs, apologySalutation, apologySignOff, apologySignature } from './letters'

// ───────────────────────────────────────────────────────────────────────────────
// EDIT ME. Everything on the board comes from this file (plus the other files in /data).
// Photos: drop files into public/pins/ with the names below. Missing photos show a soft placeholder.
// ───────────────────────────────────────────────────────────────────────────────

export type BoardId = 'memories' | 'little' | 'letters' | 'promises' | 'tomorrows'
export type Tone = 'navy' | 'raspberry' | 'blush' | 'ivory' | 'mauve' | 'midnight'
export type Kind = 'photo' | 'note' | 'quote' | 'letter' | 'stat' | 'future'

export interface Pin {
  id: string
  board: BoardId
  kind: Kind
  title: string
  meta?: string
  text?: string
  body?: string[]
  image?: string
  /** height / width for photo-like pins */
  ratio?: number
  tone: Tone
  mine?: boolean
}

export const boards: { id: BoardId | 'all' | 'saved'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'memories', label: 'Memories' },
  { id: 'little', label: 'Little things' },
  { id: 'letters', label: 'Letters' },
  { id: 'promises', label: 'Promises' },
  { id: 'tomorrows', label: 'Tomorrows' },
  { id: 'saved', label: 'Saved' },
]

const tones: Tone[] = ['navy', 'blush', 'raspberry', 'ivory', 'mauve', 'midnight']
// real height/width of each photo in public/pins (photos are shown uncropped)
const photoRatios = [1.512, 1.777, 0.645, 0.719, 0.749, 1.067, 1.094, 1.777, 1.333]
const ratios = [1.3, 1.55, 1.05, 1.4, 1.2, 1.65, 1.15, 1.35, 1.5]
const months = ['15 Mar – 15 Apr', '15 Apr – 15 May', '15 May – 15 Jun', '15 Jun – 15 Jul', '15 Jul – 15 Aug', '15 Aug – 15 Sep', '15 Sep – 15 Oct', '15 Oct – 15 Nov', '15 Nov – 15 Dec']

// one title + caption per photo, in the order of month-01 … month-09
const titles = [
  'Mask on and still adorable',
  'Under the night lights',
  'Seaside selfie',
  'That smile',
  'Uniforms and ID cards',
  'Retro vibes',
  'Happy Diwali',
  'Carried away',
  'Palm tree afternoon',
]
const captions = [
  'Even behind a mask your eyes tell me everything',
  'Wrapped in your warmth with a little heart above us',
  'Navy and pink side by side by the sea',
  'Cheek to cheek and I cannot stop smiling',
  'Wish I had known you back then too',
  'Straight out of the eighties and still my favourite look',
  'Festival lights and you glowing brighter than all of them',
  'Sweeping you off your feet one kiss at a time',
  'Blue sky tall palms and my hand in yours',
]

const memories: Pin[] = months.map((_, i) => ({
  id: `mem-${i + 1}`, board: 'memories', kind: 'photo', tone: tones[i % tones.length], ratio: photoRatios[i],
  title: titles[i], image: `/pins/month-0${i + 1}.webp`,
  text: captions[i],
}))

const hero: Pin[] = [
  { id: 'couple', board: 'memories', kind: 'photo', tone: 'navy', ratio: 0.563, title: 'Two colours. One love.', meta: 'Pinu & Kira', image: '/pins/poojan-kira.webp', text: 'You brought a little pink into my blue world and somehow together we became my favourite colour' },
  { id: 'kira', board: 'memories', kind: 'photo', tone: 'raspberry', ratio: 1.765, title: 'Even through a screen', image: '/pins/kira-01.webp', text: 'My Kira my favourite person' },
]

const stats: Pin[] = [
  { id: 'st-9', board: 'memories', kind: 'stat', tone: 'raspberry', title: '9', meta: 'months', text: 'and every one with you' },
  { id: 'st-d', board: 'memories', kind: 'stat', tone: 'navy', title: '275', meta: 'days', text: 'and somehow it still doesn’t feel like enough.' },
  { id: 'st-h', board: 'memories', kind: 'stat', tone: 'ivory', title: '6,600', meta: 'hours', text: '396,000 minutes · 23,760,000 seconds' },
]

const notes: Pin[] = loveNotes.map((t, i) => ({ id: `note-${i + 1}`, board: 'little', kind: 'note', tone: (['blush', 'navy', 'ivory', 'raspberry', 'mauve'] as Tone[])[i % 5], title: `Little thing ${String(i + 1).padStart(2, '0')}`, text: t }))

const quotes: Pin[] = [
  { id: 'q1', board: 'little', kind: 'quote', tone: 'midnight', title: 'Written in little moments', text: 'Some stories are written in books. Ours is written in little moments.' },
  { id: 'q2', board: 'little', kind: 'quote', tone: 'blush', title: 'Even ordinary', text: 'Because with you even ordinary feels extraordinary' },
  { id: 'q3', board: 'little', kind: 'quote', tone: 'ivory', title: 'Happiness', text: 'If someone asked me what happiness looks like I’d show them you' },
  { id: 'q4', board: 'little', kind: 'quote', tone: 'navy', title: 'A million little things', text: 'There are a million little things I love about you and I am still discovering more' },
]

const apology: Pin = {
  id: 'apology', board: 'letters', kind: 'letter', tone: 'ivory', title: 'The words I owe you', meta: 'A letter from Pinu',
  text: apologyParagraphs[0].replace(/\{\{|\}\}/g, ''),
  body: [apologySalutation, ...apologyParagraphs.map((p) => p.replace(/\{\{|\}\}/g, '')), apologySignOff, apologySignature],
}
const letters: Pin[] = [
  apology,
  ...openWhenLetters.map((l, i): Pin => ({
    id: `ow-${l.key}`, board: 'letters', kind: 'letter', tone: (['navy', 'blush', 'midnight', 'mauve', 'raspberry', 'ivory'] as Tone[])[i],
    title: l.title.replace('’', "'"), meta: `Open when · ${String(i + 1).padStart(2, '0')}`, text: l.lines[1], body: l.lines,
  })),
]

const promisePins: Pin[] = promises.map((p, i) => ({
  id: `pr-${i + 1}`, board: 'promises', kind: 'quote', tone: tones[(i + 2) % tones.length], title: p.title, meta: `Promise ${String(i + 1).padStart(2, '0')}`, text: p.text,
}))

const futureCaptions: Record<string, string> = {
  mornings: 'Waking up to you every single day',
  coffee: 'Two cups one table and all the time in the world',
  drives: 'Windows down and you pointing at the view',
  rain: 'One umbrella and you tucked close to me',
  cooking: 'Burning the dinner and laughing about it',
  achievements: 'Your wins will always be my favourite days',
  hands: 'Walking into every sunset with your hand in mine',
  groceries: 'Even the grocery list is fun with you',
  older: 'Still choosing you when our hair turns grey',
}
const future: Pin[] = futureMoments.map((f, i) => ({
  id: `fu-${f.key}`, board: 'tomorrows', kind: 'future', tone: tones[(i + 1) % tones.length], ratio: ratios[(i + 3) % ratios.length],
  title: f.label, meta: 'Imagined not a memory yet', image: f.image.replace('/images/future/', '/pins/future-'), text: futureCaptions[f.key] ?? 'A picture of what I hope for with you',
}))
const finale: Pin[] = [
  { id: 'fin', board: 'tomorrows', kind: 'quote', tone: 'raspberry', title: 'Happy 9 months', meta: 'For Kira', text: 'Happy 9 months meri jaan Nine months of loving you and a lifetime of wanting to' },
  { id: 'fin2', board: 'tomorrows', kind: 'quote', tone: 'midnight', title: 'Until my very last breath', text: 'Through every season of life through every dream and every difficult day I want to keep choosing you, supporting you and loving you with everything I am' },
]

// interleave the groups so the masonry grid mixes photos, notes, letters and quotes
const groups = [hero.concat(memories), notes.concat(quotes), letters, promisePins.concat(stats), future.concat(finale)]
export const seedPins: Pin[] = (() => {
  const out: Pin[] = []
  const max = Math.max(...groups.map((g) => g.length))
  for (let i = 0; i < max; i++) for (const g of groups) if (g[i]) out.push(g[i])
  return out
})()
