"use client"

import { useMemo } from "react"
import Link from "next/link"
import { ArrowUpRight, TrendingDown, AlertCircle } from "lucide-react"
import { TopBar } from "@/components/layout/shell"
import { FadeIn, StaggerIn } from "@/components/shared/motion"
import { PageBody, PageHeader, SectionTitle, StatCard, Surface } from "@/components/shared/ui-blocks"
import { StatusBadge } from "@/components/shared/status-badge"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { memberStats } from "@/lib/selectors"
import { useAppStore } from "@/lib/store"

export default function AdminOverviewPage() {
  const allMembers = useAppStore((s) => s.members)
  const members = useMemo(() => allMembers.filter((m) => !m.archived), [allMembers])
  const assignments = useAppStore((s) => s.assignments)
  const auditLog = useAppStore((s) => s.auditLog)
  const courses = useAppStore((s) => s.courses)

  const active = members.filter((m) => m.inviteAccepted)
  let expired = 0, expiring = 0, notStarted = 0, totalAssigned = 0, totalValid = 0
  for (const m of active) {
    const as = assignments.filter((a) => a.memberId === m.id)
    const s  = memberStats(as)
    expired      += s.expired
    expiring     += s.expiring
    notStarted   += s.notStarted
    totalAssigned += s.total
    totalValid   += s.valid
  }

  const compliancePct = totalAssigned > 0 ? Math.round((totalValid / totalAssigned) * 100) : 100
  const atRisk = assignments.filter((a) => a.status === "expired" || a.status === "expiring").slice(0, 8)

  const pctColor =
    compliancePct >= 90 ? "text-nv-green-text" :
    compliancePct >= 75 ? "text-nv-amber-text" :
    "text-nv-magenta-text"

  const barColor =
    compliancePct >= 90 ? "#3E9B4E" :
    compliancePct >= 75 ? "#E07B12" :
    "#C4187F"

  return (
    <>
      <TopBar title="Overview" actions={
        <div className="flex gap-2">
          <Link href="/admin/assign" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>Assign courses</Link>
          <Link href="/admin/members" className={cn(buttonVariants({ size: "sm" }))}>View members</Link>
        </div>
      } />
      <PageBody>
        <FadeIn>
          <PageHeader
            title="Overview"
            description="Your organisation's training health at a glance."
          />
        </FadeIn>

        <FadeIn>
          <div className="flex items-stretch gap-4">
            {/* Compliance hero */}
            <div className="flex min-w-[210px] flex-col justify-between rounded-xl border border-[#ECEAE6] bg-white p-5">
              <span className="text-[11.5px] font-medium uppercase tracking-wide text-[#A8A29E]">
                Overall compliance
              </span>
              <div className={cn("my-2 text-[44px] font-extrabold leading-none", pctColor)}>
                {compliancePct}%
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#EDF0F3]">
                <div className="h-full rounded-full transition-all" style={{ width: `${compliancePct}%`, background: barColor }} />
              </div>
              <p className="mt-2 text-[11.5px] text-[#A8A29E]">
                {totalValid} of {totalAssigned} certificates current
              </p>
            </div>

            {/* 2×2 stats */}
            <div className="grid flex-1 grid-cols-2 gap-3">
              <StatCard label="Active staff"          value={active.length} />
              <StatCard label="Expired"               value={expired}   tone="magenta" />
              <StatCard label="Expiring in 14 days"   value={expiring}  tone="amber" />
              <StatCard label="Not started"           value={notStarted} tone="muted" />
            </div>
          </div>
        </FadeIn>

        {/* Alert banners */}
        {(expired > 0 || expiring > 0) && (
          <FadeIn className="flex gap-3">
            {expired > 0 && (
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-[#F8D7EC] bg-[#FBF0F6] px-4 py-3">
                <AlertCircle className="size-4 shrink-0 text-[#C4187F]" />
                <span className="text-[13px] font-medium text-[#8B1159]">
                  <strong>{expired}</strong> expired {expired === 1 ? "certificate needs" : "certificates need"} urgent renewal
                </span>
                <Link href="/admin/compliance" className="ml-auto text-[12.5px] font-semibold text-[#A11167] hover:underline">
                  View all →
                </Link>
              </div>
            )}
            {expiring > 0 && (
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-[#FCDDC0] bg-[#FEF5EB] px-4 py-3">
                <AlertCircle className="size-4 shrink-0 text-[#E07B12]" />
                <span className="text-[13px] font-medium text-[#7C4A00]">
                  <strong>{expiring}</strong> {expiring === 1 ? "certificate expires" : "certificates expire"} within 14 days
                </span>
                <Link href="/admin/compliance" className="ml-auto text-[12.5px] font-semibold text-[#9C5400] hover:underline">
                  View all →
                </Link>
              </div>
            )}
          </FadeIn>
        )}

        <div className="grid grid-cols-5 gap-5">
          <div className="col-span-3 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <SectionTitle>Needs attention</SectionTitle>
              {atRisk.length > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-[#FBE8F2] text-[10px] font-bold text-[#A11167]">
                  {atRisk.length}
                </span>
              )}
            </div>
            <StaggerIn>
              {atRisk.length === 0 ? (
                <Surface className="flex items-center gap-3 px-5 py-5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-nv-green-soft">
                    <ArrowUpRight className="size-4 text-nv-green" strokeWidth={2.5} />
                  </span>
                  <span className="text-[14px] font-semibold text-[#1C1917]">All certificates are current — great work!</span>
                </Surface>
              ) : (
                <Surface>
                  {atRisk.map((a, i) => {
                    const member = members.find((m) => m.id === a.memberId)
                    const course = courses.find((c) => c.id === a.courseId)
                    if (!member || !course) return null
                    return (
                      <Link
                        key={a.id}
                        href={`/admin/members/${member.id}`}
                        data-stagger
                        className={cn("flex items-center gap-3 px-5 py-3.5 hover:bg-[#FAFAF9]", i < atRisk.length - 1 && "border-b border-[#F5F4F2]")}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-[13.5px] font-semibold text-[#1C1917]">{member.name}</div>
                          <div className="text-[12px] text-[#A8A29E]">{course.short}</div>
                        </div>
                        <StatusBadge status={a.status} />
                        <ArrowUpRight className="size-3.5 text-[#C4BDB5]" />
                      </Link>
                    )
                  })}
                </Surface>
              )}
            </StaggerIn>
          </div>

          <div className="col-span-2 flex flex-col gap-3">
            <SectionTitle>Recent activity</SectionTitle>
            <Surface className="flex-1">
              {auditLog.slice(0, 7).map((item, i) => (
                <div key={item.id} className={cn("px-5 py-3", i < 6 && "border-b border-[#F5F4F2]")}>
                  <div className="text-[12.5px] font-medium leading-snug text-[#1C1917]">{item.text}</div>
                  <div className="mt-0.5 text-[11px] text-[#A8A29E]">{item.date}</div>
                </div>
              ))}
            </Surface>
            <Link href="/admin/compliance" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              Compliance report
              <TrendingDown className="ml-1.5 size-3.5" />
            </Link>
          </div>
        </div>
      </PageBody>
    </>
  )
}
