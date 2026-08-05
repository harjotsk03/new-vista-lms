"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { LayoutGrid, List, Plus, Search, UserPlus } from "lucide-react"
import { TopBar } from "@/components/layout/shell"
import { StatusBadge, MatrixCell } from "@/components/shared/status-badge"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, PageHeader, Surface } from "@/components/shared/ui-blocks"
import { InviteMemberDialog } from "@/components/admin/invite-member-dialog"
import { AssignCoursesDialog } from "@/components/admin/assign-courses-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MATRIX_COURSE_ORDER } from "@/lib/data/seed"
import { memberComplianceNote, memberStats } from "@/lib/selectors"
import { useAppStore } from "@/lib/store"
import type { CourseStatus } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function AdminMembersPage() {
  const allMembers = useAppStore((s) => s.members)
  const members = useMemo(
    () => allMembers.filter((m) => !m.archived),
    [allMembers]
  )
  const teams = useAppStore((s) => s.teams)
  const courses = useAppStore((s) => s.courses)
  const assignments = useAppStore((s) => s.assignments)
  const [view, setView] = useState<"list" | "matrix">("list")
  const [query, setQuery] = useState("")
  const [teamFilter, setTeamFilter] = useState("all")
  const [inviteOpen, setInviteOpen] = useState(false)
  const [assignOpen, setAssignOpen] = useState(false)

  const filtered = useMemo(() => {
    return members.filter((m) => {
      if (teamFilter !== "all" && m.teamId !== teamFilter) return false
      const q = query.toLowerCase()
      if (!q) return true
      return (
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q)
      )
    })
  }, [members, query, teamFilter])

  return (
    <>
      <TopBar title="Members" actions={
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setAssignOpen(true)}>
            <Plus className="size-3.5" /> Assign
          </Button>
          <Link href="/admin/assign" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            Assign to many
          </Link>
          <Button size="sm" onClick={() => setInviteOpen(true)}>
            <UserPlus className="size-3.5" /> Invite
          </Button>
        </div>
      } />
      <PageBody>
        <FadeIn className="flex flex-col gap-5">
          <PageHeader
            title="Members"
            description="Manage and track your staff's training progress."
          />
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-nv-muted" />
              <Input
                className="pl-8"
                placeholder="Search people…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select value={teamFilter} onValueChange={(v) => v && setTeamFilter(v)}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Teams</SelectItem>
                {teams.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="ml-auto flex rounded-lg border border-nv-border bg-white p-0.5">
              <button
                type="button"
                onClick={() => setView("list")}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold",
                  view === "list" ? "bg-nv-blue-soft text-nv-blue" : "text-nv-muted"
                )}
              >
                <List className="size-3.5" /> List
              </button>
              <button
                type="button"
                onClick={() => setView("matrix")}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold",
                  view === "matrix" ? "bg-nv-blue-soft text-nv-blue" : "text-nv-muted"
                )}
              >
                <LayoutGrid className="size-3.5" /> Matrix
              </button>
            </div>
          </div>

          {view === "list" ? (
            <Surface>
              <div className="grid grid-cols-[1.4fr_1fr_90px_1.2fr_100px] gap-3 border-b border-nv-border bg-nv-canvas/60 px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-nv-muted">
                <span>Name</span>
                <span>Team</span>
                <span>Progress</span>
                <span>Status</span>
                <span>Last activity</span>
              </div>
              {filtered.map((m, i) => {
                const as = assignments.filter((a) => a.memberId === m.id)
                const stats = memberStats(as)
                const note = memberComplianceNote(m, as)
                const team = teams.find((t) => t.id === m.teamId)
                return (
                  <Link
                    key={m.id}
                    href={`/admin/members/${m.id}`}
                    className={`grid grid-cols-[1.4fr_1fr_90px_1.2fr_100px] items-center gap-3 px-4 py-3.5 hover:bg-nv-canvas/70 ${
                      i < filtered.length - 1 ? "border-b border-[#F0EEEB]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar className="size-8">
                        <AvatarFallback className="bg-[#E7EAEE] text-[11px] font-bold">
                          {m.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{m.name}</div>
                        <div className="truncate text-[12px] text-nv-muted">{m.role}</div>
                      </div>
                    </div>
                    <span className="text-[13px] text-nv-body">{team?.name}</span>
                    <span className="text-[13px] font-semibold">
                      {stats.valid}/{stats.total}
                    </span>
                    <div>
                      <StatusBadge
                        status={note.status}
                        label={note.note}
                        showDot={note.status !== "ok"}
                      />
                    </div>
                    <span className="text-[12.5px] text-nv-muted">{m.lastActivity}</span>
                  </Link>
                )
              })}
            </Surface>
          ) : (
            <Surface className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-nv-border bg-nv-canvas/60">
                    <th className="sticky left-0 bg-nv-canvas/95 px-3 py-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-nv-muted">
                      Member
                    </th>
                    {MATRIX_COURSE_ORDER.map((id) => {
                      const c = courses.find((x) => x.id === id)
                      return (
                        <th
                          key={id}
                          className="px-1.5 py-2.5 text-center text-[10px] font-semibold text-nv-muted"
                          title={c?.name}
                        >
                          <span className="inline-block max-w-[52px] truncate">
                            {c?.short.split(" ")[0]}
                          </span>
                        </th>
                      )
                    })}
                    <th className="px-3 py-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-nv-muted">
                      Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((m) => {
                    const as = assignments.filter((a) => a.memberId === m.id)
                    const stats = memberStats(as)
                    return (
                      <tr key={m.id} className="border-b border-[#F0EEEB] last:border-0">
                        <td className="sticky left-0 bg-white px-3 py-2.5">
                          <Link
                            href={`/admin/members/${m.id}`}
                            className="flex items-center gap-2 font-semibold text-sm hover:text-nv-blue"
                          >
                            <Avatar className="size-6">
                              <AvatarFallback className="text-[9px] font-bold">
                                {m.initials}
                              </AvatarFallback>
                            </Avatar>
                            {m.name}
                          </Link>
                        </td>
                        {MATRIX_COURSE_ORDER.map((cid) => {
                          const a = as.find((x) => x.courseId === cid)
                          const status: CourseStatus = a?.status ?? "na"
                          return (
                            <td key={cid} className="px-1.5 py-2.5">
                              <div className="flex justify-center">
                                <MatrixCell status={status} />
                              </div>
                            </td>
                          )
                        })}
                        <td className="px-3 py-2.5 text-[12.5px] font-semibold">
                          {stats.valid}/{stats.total}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </Surface>
          )}
        </FadeIn>
      </PageBody>

      <InviteMemberDialog open={inviteOpen} onOpenChange={setInviteOpen} />
      <AssignCoursesDialog open={assignOpen} onOpenChange={setAssignOpen} />
    </>
  )
}
