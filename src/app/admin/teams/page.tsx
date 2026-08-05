"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { TopBar } from "@/components/layout/shell"
import { StatusBadge } from "@/components/shared/status-badge"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, PageHeader, SectionTitle, Surface } from "@/components/shared/ui-blocks"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { teamCompliance } from "@/lib/selectors"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

export default function AdminTeamsPage() {
  const teams = useAppStore((s) => s.teams)
  const members = useAppStore((s) => s.members)
  const courses = useAppStore((s) => s.courses)
  const assignments = useAppStore((s) => s.assignments)
  const updateTeamCourses = useAppStore((s) => s.updateTeamCourses)
  const [selectedId, setSelectedId] = useState(teams[0]?.id ?? "t-care")

  const selected = teams.find((t) => t.id === selectedId)
  const teamPeople = members.filter(
    (m) => m.teamId === selectedId && !m.archived
  )
  const comp = teamCompliance(selectedId, members, assignments)

  const courseChecks = useMemo(() => {
    if (!selected) return []
    return courses.map((c) => ({
      ...c,
      checked: selected.courseIds.includes(c.id),
    }))
  }, [courses, selected])

  function toggleCourse(courseId: string) {
    if (!selected) return
    const next = selected.courseIds.includes(courseId)
      ? selected.courseIds.filter((id) => id !== courseId)
      : [...selected.courseIds, courseId]
    updateTeamCourses(selected.id, next)
    toast.message("Team course set updated", { description: selected.name })
  }

  return (
    <>
      <TopBar title="Teams" />
      <PageBody>
        <FadeIn>
          <PageHeader title="Teams" description="Organise staff into teams with default course sets." />
        </FadeIn>
        <FadeIn className="grid grid-cols-5 gap-4 min-h-[560px]">
          <Surface className="col-span-2 overflow-hidden">
            {teams.map((t, i) => {
              const pct = teamCompliance(t.id, members, assignments)
              const active = t.id === selectedId
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedId(t.id)}
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-3.5 text-left transition",
                    active ? "bg-nv-blue-soft" : "hover:bg-nv-canvas/80",
                    i < teams.length - 1 && "border-b border-[#F0EEEB]"
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-[12px] text-nv-muted">
                      {t.memberCount} people · {t.courseIds.length} courses
                    </div>
                  </div>
                  <span
                    className={cn(
                      "text-sm font-bold",
                      pct >= 90
                        ? "text-nv-green-text"
                        : pct >= 75
                          ? "text-nv-amber-text"
                          : "text-nv-magenta-text"
                    )}
                  >
                    {pct}%
                  </span>
                </button>
              )
            })}
          </Surface>

          <div className="col-span-3 flex flex-col gap-4">
            {selected && (
              <>
                <Surface className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold">{selected.name}</h2>
                      <p className="mt-1 text-[13px] text-nv-muted">
                        Default course set for this role. People inherit these when invited.
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-nv-green-text">{comp}%</div>
                      <div className="text-xs text-nv-muted">compliance</div>
                    </div>
                  </div>
                </Surface>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2.5">
                    <SectionTitle>Default courses</SectionTitle>
                    <Surface className="max-h-[360px] overflow-auto">
                      {courseChecks.map((c, i) => (
                        <label
                          key={c.id}
                          className={cn(
                            "flex cursor-pointer items-center gap-2.5 px-3 py-2.5",
                            i < courseChecks.length - 1 && "border-b border-[#F0EEEB]"
                          )}
                        >
                          <Checkbox
                            checked={c.checked}
                            onCheckedChange={() => toggleCourse(c.id)}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-medium leading-snug">
                              {c.short}
                            </div>
                            <div className="text-[11px] text-nv-muted">{c.renewalLabel}</div>
                          </div>
                        </label>
                      ))}
                    </Surface>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <SectionTitle meta={`${teamPeople.length} shown`}>People</SectionTitle>
                    <Surface className="max-h-[360px] overflow-auto">
                      {teamPeople.slice(0, 12).map((m, i) => {
                        const as = assignments.filter((a) => a.memberId === m.id)
                        const bad = as.find(
                          (a) => a.status === "expired" || a.status === "expiring"
                        )
                        return (
                          <Link
                            key={m.id}
                            href={`/admin/members/${m.id}`}
                            className={cn(
                              "flex items-center gap-2.5 px-3 py-2.5 hover:bg-nv-canvas/70",
                              i < Math.min(teamPeople.length, 12) - 1 &&
                                "border-b border-[#F0EEEB]"
                            )}
                          >
                            <Avatar className="size-7">
                              <AvatarFallback className="text-[10px] font-bold">
                                {m.initials}
                              </AvatarFallback>
                            </Avatar>
                            <span className="flex-1 text-[13px] font-semibold">
                              {m.name}
                            </span>
                            {bad ? (
                              <StatusBadge status={bad.status} showDot={false} />
                            ) : m.inviteAccepted ? (
                              <StatusBadge status="ok" showDot={false} />
                            ) : (
                              <StatusBadge status="invited" showDot={false} />
                            )}
                          </Link>
                        )
                      })}
                    </Surface>
                    <Link
                      href="/admin/members"
                      className={cn(buttonVariants({ variant: "outline" }))}
                    >
                      View all in Members
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </FadeIn>
      </PageBody>
    </>
  )
}
