"use client"

import { useMemo } from "react"
import Link from "next/link"
import { Check, ChevronRight } from "lucide-react"
import { TopBar } from "@/components/layout/shell"
import { StatusBadge, StatusBar } from "@/components/shared/status-badge"
import { FadeIn, StaggerIn } from "@/components/shared/motion"
import { PageBody, PageHeader, SectionTitle, StatCard, Surface } from "@/components/shared/ui-blocks"
import { buttonVariants } from "@/components/ui/button"
import { STAFF_ID } from "@/lib/data/seed"
import { memberStats } from "@/lib/selectors"
import { formatExpiryLabel } from "@/lib/status"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { PERSONAS } from "@/lib/data/seed"

export default function StaffTrainingPage() {
  const courses      = useAppStore((s) => s.courses)
  const allAssignments = useAppStore((s) => s.assignments)
  const assignments  = useMemo(() => allAssignments.filter((a) => a.memberId === STAFF_ID), [allAssignments])
  const stats        = memberStats(assignments)
  const needs        = useMemo(() => assignments.filter((a) => ["expired", "expiring", "not_started"].includes(a.status)), [assignments])
  const done         = useMemo(() => assignments.filter((a) => a.status === "valid"), [assignments])

  const actionLabel = (status: string) => status === "expired" || status === "expiring" ? "Renew" : "Start"

  return (
    <>
      <TopBar title="My training" />
      <PageBody>
        <FadeIn>
          <PageHeader
            title={`Welcome back, ${PERSONAS.staff.name.split(" ")[0]}`}
            description="Here's a snapshot of your required training."
          />
        </FadeIn>

        <FadeIn>
          <div className="flex gap-3">
            <StatCard
              label="Up to date"
              value={stats.valid}
              suffix={<span className="text-base font-semibold text-[#A8A29E]"> / {stats.total}</span>}
              tone="green"
            />
            <StatCard label="Expiring soon" value={stats.expiring} tone="amber" />
            <StatCard label="Expired"       value={stats.expired}  tone="magenta" />
            <StatCard label="Not started"   value={stats.notStarted} tone="muted" />
          </div>
        </FadeIn>

        {needs.length > 0 && (
          <div className="flex flex-col gap-3">
            <SectionTitle>Needs attention</SectionTitle>
            <StaggerIn>
              <Surface>
                {needs.map((a, i) => {
                  const course = courses.find((c) => c.id === a.courseId)
                  if (!course) return null
                  return (
                    <div
                      key={a.id}
                      data-stagger
                      className={cn("flex items-center gap-4 px-5 py-4", i < needs.length - 1 && "border-b border-[#F5F4F2]")}
                    >
                      <StatusBar status={a.status} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[14px] font-semibold text-[#1C1917]">{course.name}</div>
                        <div className="mt-0.5 text-[12px] text-[#A8A29E]">
                          {course.provider.split("·")[0].trim()} · {course.mins}
                        </div>
                      </div>
                      <StatusBadge status={a.status} label={formatExpiryLabel(a.status, a.expiresAt, a.assignedAt)} />
                      <Link href={`/staff/courses/${course.id}`} className={cn(buttonVariants({ size: "sm" }), "shrink-0")}>
                        {actionLabel(a.status)}
                        <ChevronRight className="ml-1 size-3.5" />
                      </Link>
                    </div>
                  )
                })}
              </Surface>
            </StaggerIn>
          </div>
        )}

        {needs.length === 0 && (
          <Surface className="flex items-center gap-3 px-5 py-5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-nv-green-soft">
              <Check className="size-4 text-nv-green" strokeWidth={2.5} />
            </span>
            <span className="text-[14px] font-semibold text-[#1C1917]">
              You&apos;re fully up to date — nice work!
            </span>
          </Surface>
        )}

        {done.length > 0 && (
          <div className="flex flex-col gap-3">
            <SectionTitle>Completed</SectionTitle>
            <Surface>
              {done.map((a, i) => {
                const course = courses.find((c) => c.id === a.courseId)
                if (!course) return null
                return (
                  <div
                    key={a.id}
                    className={cn("flex items-center gap-3.5 px-5 py-3.5", i < done.length - 1 && "border-b border-[#F5F4F2]")}
                  >
                    <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-nv-green bg-nv-green-soft">
                      <Check className="size-2.5 text-nv-green" strokeWidth={3} />
                    </span>
                    <span className="min-w-0 flex-1 text-[13.5px] font-medium text-[#1C1917]">{course.name}</span>
                    <span className="text-[12px] text-[#A8A29E]">{course.provider.split("·")[0].trim()}</span>
                    <span className="w-[150px] text-right text-[12px] font-semibold text-nv-green-text">
                      {formatExpiryLabel(a.status, a.expiresAt)}
                    </span>
                    <Link href={`/staff/courses/${course.id}`} className="text-[12.5px] font-semibold text-nv-blue hover:underline">
                      Certificate
                    </Link>
                  </div>
                )
              })}
            </Surface>
          </div>
        )}
      </PageBody>
    </>
  )
}
