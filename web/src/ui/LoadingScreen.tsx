import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'

// Full-screen loading overlay driven by Three.js LoadingManager progress (useProgress).
// Fade out and unmount after the model and textures have loaded, so the scene is ready on entry.
// The UI is a progress ring with no text. CSS transitions and setTimeout handle the fade and unmount.
export default function LoadingScreen() {
  const { progress } = useProgress()
  // Whether progress has reached 100% (one-way false → true to avoid flicker during staged loading).
  const [reached, setReached] = useState(false)
  const [hiding, setHiding] = useState(false) // Begin fading out.
  const [removed, setRemoved] = useState(false) // Fully unmount.
  // Track peak progress so the ring does not move backward when resources register in batches.
  const peak = useRef(0)
  peak.current = Math.max(peak.current, Math.min(Math.max(progress, 0), 100))

  useEffect(() => {
    if (progress >= 100) setReached(true)
  }, [progress])

  // After reaching 100%, pause briefly, fade out, then unmount. This runs once.
  useEffect(() => {
    if (!reached) return
    const t1 = setTimeout(() => setHiding(true), 400)
    const t2 = setTimeout(() => setRemoved(true), 1100)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [reached])

  if (removed) return null

  const R = 34
  const C = 2 * Math.PI * R
  const offset = C * (1 - peak.current / 100)

  return (
    <div className={`loading-screen${hiding ? ' is-hidden' : ''}`} aria-hidden="true">
      <div className="loading-ring">
        <svg viewBox="0 0 80 80">
          <circle className="lr-track" cx="40" cy="40" r={R} />
          <circle
            className="lr-arc"
            cx="40"
            cy="40"
            r={R}
            style={{ strokeDasharray: C, strokeDashoffset: offset }}
          />
        </svg>
      </div>
    </div>
  )
}
