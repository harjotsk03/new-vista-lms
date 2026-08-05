"use client"

import { useEffect, useState } from "react"
import { useAppStore } from "@/lib/store"

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const unsub = useAppStore.persist.onFinishHydration(() => setReady(true))
    if (useAppStore.persist.hasHydrated()) setReady(true)
    return unsub
  }, [])

  if (!ready) {
    return (
      <div className="flex h-screen items-center justify-center bg-nv-canvas text-sm text-nv-muted">
        Loading New Vista Training…
      </div>
    )
  }

  return <>{children}</>
}
