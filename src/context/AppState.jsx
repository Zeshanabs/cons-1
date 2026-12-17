import { createContext, useContext, useMemo, useState } from 'react'

// `ready` = preloader finished AND no page transition covering the screen.
// Above-the-fold intros (hero, page headers) wait for it.
const AppStateContext = createContext({ ready: true })

export function AppStateProvider({ children }) {
  const [preloaded, setPreloaded] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const value = useMemo(
    () => ({ ready: preloaded && !transitioning, preloaded, setPreloaded, transitioning, setTransitioning }),
    [preloaded, transitioning]
  )
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export const useAppState = () => useContext(AppStateContext)
