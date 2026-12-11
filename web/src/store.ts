import { create } from 'zustand'

// Shared interaction state: active section, hovered section, and whether the user has entered.
interface StoreState {
  active: string | null // Active domain ID (null means overview).
  hovered: string | null // Hovered domain ID.
  entered: boolean // Whether the entrance has completed.
  setActive: (id: string | null) => void
  setHovered: (id: string | null) => void
  enter: () => void
}

export const useStore = create<StoreState>((set) => ({
  active: null,
  hovered: null,
  entered: false,
  setActive: (id) => set({ active: id }),
  setHovered: (id) => set({ hovered: id }),
  enter: () => set({ entered: true }),
}))

// Development debug hook: use __store.getState().setActive('ads') in the console.
declare global {
  interface Window {
    __store?: typeof useStore
  }
}
if (import.meta.env.DEV) window.__store = useStore
