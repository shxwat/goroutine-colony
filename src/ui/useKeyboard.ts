import { useEffect } from 'react'
import { SCENARIOS } from '../scenarios'
import { useColony } from '../store/colonyStore'

/** SPACE pause · R replay · M sound · 1–5 scenarios · ESC stop following. */
export function useKeyboard() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const s = useColony.getState()
      const key = e.key.toLowerCase()
      if (e.code === 'Space') {
        e.preventDefault()
        s.togglePause()
      } else if (key === 'r') s.replay()
      else if (key === 'm') s.toggleMute()
      else if (e.key === 'Escape') s.select(null)
      else if (/^[1-9]$/.test(e.key) && !s.live) {
        const sc = SCENARIOS[+e.key - 1]
        if (sc) s.setScenario(sc.id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}
