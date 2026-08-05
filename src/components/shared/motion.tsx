"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { cn } from "@/lib/utils"

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 10,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return
    gsap.fromTo(
      el,
      { opacity: 0, y },
      { opacity: 1, y: 0, duration: 0.45, delay, ease: "power2.out" }
    )
  }, [delay, y])

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  )
}

export function StaggerIn({
  children,
  className,
  selector = "[data-stagger]",
}: {
  children: React.ReactNode
  className?: string
  selector?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return
    const items = el.querySelectorAll(selector)
    gsap.fromTo(
      items,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform",
      }
    )
  }, [selector])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
