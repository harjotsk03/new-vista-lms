"use client"

import Link from "next/link"
import { TopBar } from "@/components/layout/shell"
import { StatusBadge } from "@/components/shared/status-badge"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, PageHeader, SectionTitle, StatCard, Surface } from "@/components/shared/ui-blocks"
import { buttonVariants } from "@/components/ui/button"
import { formatDisplayDate } from "@/lib/status"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"

export default function AdminCompliancePage() {
  const members = useAppStore((s) => s.members)
  const teams = useAppStore((s) => s.teams)
  const courses = useAppStore((s) => s.courses)
  const assignments = useAppStore((s) => s.assignments)
  const auditLog = useAppStore((s) => s.auditLog)

  const atRisk = assignments
    .filter((a) => a.status === "expired" || a.status === "expiring")
    .map((a) => {
      const member = members.find((m) => m.id === a.memberId)
      const course = courses.find((c) => c.id === a.courseId)
      const team = teams.find((t) => t.id === member?.teamId)
      return { a, member, course, team }
    })
    .filter((x) => x.member && x.course)

  const expired = atRisk.filter((x) => x.a.status === "expired").length
  const expiring = atRisk.filter((x) => x.a.status === "expiring").length

  return (
    <>
      <TopBar
        title="Compliance"
        actions={
          <Link href="/emails/expiry" className={cn(buttonVariants({ variant: "outline" }))}>
            Preview expiry email
          </Link>
        }
      />
      <PageBody>
        <FadeIn className="flex flex-col gap-6">
          <PageHeader title="Compliance" description="Certificates due for renewal or past their expiry date." />
          <div className="flex gap-3.5">
            <StatCard label="Overdue" value={expired} tone="magenta" />
            <StatCard label="Expiring ≤14 days" value={expiring} tone="amber" />
            <StatCard label="Total at risk" value={atRisk.length} />
          </div>

          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-3 flex flex-col gap-2.5">
              <SectionTitle>At-risk certificates</SectionTitle>
              <Surface>
                <div className="grid grid-cols-[1fr_1.3fr_0.8fr_0.7fr] gap-2 border-b border-nv-border bg-nv-canvas/60 px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-nv-muted">
                  <span>Person</span>
                  <span>Course</span>
                  <span>Team</span>
                  <span>When</span>
                </div>
                {atRisk.map(({ a, member, course, team }, i) => (
                  <Link
                    key={a.id}
                    href={`/admin/members/${member!.id}`}
                    className={`grid grid-cols-[1fr_1.3fr_0.8fr_0.7fr] items-center gap-2 px-4 py-3 hover:bg-nv-canvas/70 ${
                      i < atRisk.length - 1 ? "border-b border-[#F0EEEB]" : ""
                    }`}
                  >
                    <span className="text-sm font-semibold">{member!.name}</span>
                    <span className="text-[13px] text-nv-body">{course!.short}</span>
                    <span className="text-[12.5px] text-nv-muted">{team?.name}</span>
                    <StatusBadge
                      status={a.status}
                      label={
                        a.status === "expired"
                          ? a.expiresAt
                            ? `Expired ${formatDisplayDate(a.expiresAt)}`
                            : "Overdue"
                          : a.expiresAt
                            ? `Expires ${formatDisplayDate(a.expiresAt)}`
                            : "Due soon"
                      }
                      showDot={false}
                    />
                  </Link>
                ))}
              </Surface>
            </div>

            <div className="col-span-2 flex flex-col gap-2.5">
              <SectionTitle>Audit log</SectionTitle>
              <Surface>
                {auditLog.map((item, i) => (
                  <div
                    key={item.id}
                    className={`px-4 py-3 ${
                      i < auditLog.length - 1 ? "border-b border-[#F0EEEB]" : ""
                    }`}
                  >
                    <div className="text-[13px] font-medium leading-snug">{item.text}</div>
                    <div className="mt-0.5 text-[11.5px] text-nv-muted">{item.date}</div>
                  </div>
                ))}
              </Surface>
            </div>
          </div>
        </FadeIn>
      </PageBody>
    </>
  )
}
