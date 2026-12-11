// Timeline focus anchors: names of the `focus-*` empties in the glb, ordered to match Resume.tsx entries.
// This is the source of truth for résumé entries and camera stops. Scene.tsx and Resume.tsx both read it.
// When adding or removing an entry, update this list and Resume.tsx; Scene.tsx derives the rest.
//
// CameraAction frame convention:
//   Frame 0       → hero camera (`focus-start` or `focus-0`)
//   Frame 50 * k  → timeline node k (k = 1…M, corresponding to FOCUS_POINTS[k-1])
//   Last frame    → Works camera (`focus-works`; falls back to the last timeline anchor if absent)
// Nodes are FRAMES_PER_NODE frames apart. The remaining frames form the Works segment.
// Its length is total camera frames − 50 * M (currently 100 frames for the entrance and pan in me.glb).
//
// Both naming styles are supported: this repository uses descriptive slugs; intro3d exports numbered anchors.
// For intro3d, use `focus-0` for the hero and `focus-1…M` for the timeline.
// Names and count must match the timeline focus empties in the glb and the entries in Resume.tsx.
// Scene.tsx detects the hero anchor (`focus-0` or legacy `focus-start`) and optional `focus-works` automatically.
// This model uses five numbered timeline anchors. Update this list and Resume.tsx together when changing the résumé.
export const FOCUS_POINTS = ['focus-1', 'focus-2', 'focus-3', 'focus-4', 'focus-5'] as const

// Number of camera animation frames allocated to each timeline node.
export const FRAMES_PER_NODE = 50
