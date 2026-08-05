"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"

export default function HomePage() {
  const role = useAppStore((s) => s.role)
  const router = useRouter()

  useEffect(() => {
    router.replace(role === "admin" ? "/admin/overview" : "/staff/training")
  }, [role, router])

  return (
    <div className="flex h-screen items-center justify-center bg-nv-canvas text-sm text-[#6B7076]">
      Loading…
    </div>
  )
}
