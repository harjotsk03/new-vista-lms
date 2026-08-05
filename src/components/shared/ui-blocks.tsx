import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h1 className="text-[26px] font-bold tracking-tight text-[#1C1917]">{title}</h1>
        {description && (
          <p className="mt-1 text-[13.5px] text-[#78716C]">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2 pt-1">{actions}</div>}
    </div>
  )
}

export function StatCard({
  label,
  value,
  suffix,
  tone = "default",
  className,
}: {
  label: string
  value: React.ReactNode
  suffix?: React.ReactNode
  tone?: "default" | "green" | "amber" | "magenta" | "muted"
  className?: string
}) {
  const tones = {
    default: "text-[#1C1917]",
    green:   "text-nv-green-text",
    amber:   "text-nv-amber-text",
    magenta: "text-nv-magenta-text",
    muted:   "text-[#78716C]",
  }
  return (
    <Card
      className={cn(
        "flex flex-1 flex-col gap-1.5 rounded-xl border-[#ECEAE6] bg-white p-5 shadow-none",
        className
      )}
    >
      <span className="text-[11.5px] font-medium uppercase tracking-wide text-[#A8A29E]">
        {label}
      </span>
      <span className={cn("text-[28px] font-bold leading-none", tones[tone])}>
        {value}
        {suffix}
      </span>
    </Card>
  )
}

export function Surface({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-[#ECEAE6] bg-white",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function PageBody({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-1 flex-col gap-6 overflow-auto p-8", className)}>
      {children}
    </div>
  )
}

export function SectionTitle({
  children,
  meta,
}: {
  children: React.ReactNode
  meta?: React.ReactNode
}) {
  return (
    <div className="flex items-baseline gap-2">
      <h2 className="text-[13px] font-semibold uppercase tracking-wide text-[#78716C]">
        {children}
      </h2>
      {meta && <span className="text-[12px] font-medium text-[#A8A29E]">{meta}</span>}
    </div>
  )
}
