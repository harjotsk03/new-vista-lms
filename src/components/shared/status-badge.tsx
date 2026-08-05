"use client"

import { cn } from "@/lib/utils"
import { statusMeta } from "@/lib/status"
import type { CourseStatus } from "@/lib/types"

type StatusBadgeProps = {
  status: CourseStatus | "ok"
  label?: string
  className?: string
  showDot?: boolean
}

export function StatusBadge({
  status,
  label,
  className,
  showDot = true,
}: StatusBadgeProps) {
  if (status === "na") {
    return (
      <span className={cn("font-medium text-[12.5px] text-nv-muted", className)}>
        —
      </span>
    )
  }
  if (status === "ok") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold text-xs",
          className
        )}
        style={{ background: "#E9F5EC", color: "#1F6B38" }}
      >
        {showDot && (
          <span className="size-1.5 rounded-full" style={{ background: "#3E9B4E" }} />
        )}
        {label ?? "All current"}
      </span>
    )
  }

  const meta = statusMeta[status]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold text-xs",
        className
      )}
      style={{ background: meta.bg, color: meta.text }}
    >
      {showDot && (
        <span className="size-1.5 rounded-full" style={{ background: meta.dot }} />
      )}
      {label ?? meta.label}
    </span>
  )
}

export function StatusBar({ status }: { status: CourseStatus }) {
  if (status === "na" || status === "valid") return null
  const color =
    status === "expired"
      ? "#C4187F"
      : status === "expiring"
        ? "#E07B12"
        : status === "invited"
          ? "#33AFD3"
          : "#98A0A8"
  return (
    <span
      className="w-1 self-stretch shrink-0 rounded-[3px]"
      style={{ background: color }}
      aria-hidden
    />
  )
}

export function MatrixCell({ status }: { status: CourseStatus }) {
  if (status === "na") {
    return <span className="block size-2.5 rounded-sm bg-transparent" />
  }
  const color = statusMeta[status]?.dot ?? "#D8D5D0"
  return (
    <span
      className="block size-2.5 rounded-sm"
      style={{ background: color }}
      title={statusMeta[status]?.label}
    />
  )
}
