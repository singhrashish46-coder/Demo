import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  /* ── Branding project drawer (existing) ─────────────────────────── */
  const [drawerProject, setDrawerProject] = useState(null)
  const openDrawer  = useCallback(p  => setDrawerProject(p),   [])
  const closeDrawer = useCallback(()  => setDrawerProject(null), [])

  /* ── Channel lightbox (new) ─────────────────────────────────────── */
  // lightbox = { images: string[], index: number, title: string } | null
  const [lightbox, setLightbox] = useState(null)
  const openLightbox  = useCallback((images, index, title) =>
    setLightbox({ images, index, title }), [])
  const closeLightbox = useCallback(() => setLightbox(null), [])

  return (
    <AppContext.Provider value={{
      /* branding drawer */
      drawerProject, openDrawer, closeDrawer,
      isDrawerOpen: Boolean(drawerProject),
      /* channel lightbox */
      lightbox, openLightbox, closeLightbox,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be inside AppProvider')
  return ctx
}

export default AppContext
