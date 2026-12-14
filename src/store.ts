import { useEffect, useState } from 'react'
import type { Pin } from './data/pins'

function useLocal<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v))
    } catch {
      /* storage full or unavailable — the board still works for this visit */
    }
  }, [key, v])
  return [v, setV] as const
}

export const useSaved = () => useLocal<string[]>('pins:saved', [])
export const useMine = () => useLocal<Pin[]>('pins:mine', [])

/** Downscale an uploaded photo so it fits comfortably in localStorage. */
export function fileToDataUrl(file: File, max = 900): Promise<{ url: string; ratio: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const r = new FileReader()
    r.onerror = () => reject(new Error('read'))
    r.onload = () => {
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * s)
        c.height = Math.round(img.height * s)
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
        resolve({ url: c.toDataURL('image/jpeg', 0.82), ratio: c.height / c.width })
      }
      img.onerror = () => reject(new Error('decode'))
      img.src = String(r.result)
    }
    r.readAsDataURL(file)
  })
}

const START = new Date('2026-03-15T00:00:00+05:30').getTime()
export const daysTogether = () => Math.max(0, Math.floor((Date.now() - START) / 86400000))
