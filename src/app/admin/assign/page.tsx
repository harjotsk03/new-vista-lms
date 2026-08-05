"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { TopBar } from "@/components/layout/shell"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, SectionTitle, Surface } from "@/components/shared/ui-blocks"
import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"

export default function AdminAssignPage() {
  const allMembers = useAppStore((s) => s.members)
  const members = useMemo(
    () => allMembers.filter((m) => !m.archived && m.inviteAccepted),
    [allMembers]
  )
  const teams = useAppStore((s) => s.teams)
  const courses = useAppStore((s) => s.courses)
  const assignCourses = useAppStore((s) => s.assignCourses)

  const [scope, setScope] = useState<"all" | string>("all")
  const [courseIds, setCourseIds] = useState<string[]>(["c-gpa"])
  const [dueDate, setDueDate] = useState("2026-09-03")
  const [memberIds, setMemberIds] = useState<string[]>([])

  const scopedMembers = useMemo(() => {
    if (scope === "all") return members
    return members.filter((m) => m.teamId === scope)
  }, [members, scope])

  function toggleCourse(id: string) {
    setCourseIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  function toggleMember(id: string) {
    setMemberIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  function selectAllPeople() {
    setMemberIds(scopedMembers.map((m) => m.id))
  }

  function submit() {
    const targets = memberIds.length ? memberIds : scopedMembers.map((m) => m.id)
    if (!targets.length || !courseIds.length) {
      toast.error("Select courses and at least one person")
      return
    }
    assignCourses({ memberIds: targets, courseIds, dueDate: dueDate || undefined })
    toast.success("Assignment sent", {
      description: `${courseIds.length} course(s) → ${targets.length} people`,
    })
  }

  return (
    <>
      <TopBar title="Assign to many" />
      <PageBody>
        <FadeIn className="mx-auto flex max-w-4xl flex-col gap-5">
          <div>
            <h2 className="text-lg font-bold">Whole-home rollout</h2>
            <p className="mt-1 text-[13.5px] text-nv-muted">
              Assign courses across a team or everyone. For one or two people, use the Assign
              modal from Members.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="flex flex-col gap-2.5">
              <SectionTitle>1. Who</SectionTitle>
              <div className="grid gap-2">
                <Label>Scope</Label>
                <Select value={scope} onValueChange={(v) => v && setScope(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Everyone (active)</SelectItem>
                    {teams.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        Team — {t.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-nv-muted">
                  {scopedMembers.length} people in scope
                </span>
                <button
                  type="button"
                  className="text-xs font-semibold text-nv-blue"
                  onClick={selectAllPeople}
                >
                  Select all
                </button>
              </div>
              <Surface className="max-h-72 overflow-auto">
                {scopedMembers.map((m, i) => (
                  <label
                    key={m.id}
                    className={`flex cursor-pointer items-center gap-2.5 px-3 py-2.5 ${
                      i < scopedMembers.length - 1 ? "border-b border-[#F0EEEB]" : ""
                    }`}
                  >
                    <Checkbox
                      checked={memberIds.includes(m.id)}
                      onCheckedChange={() => toggleMember(m.id)}
                    />
                    <span className="text-sm font-medium">{m.name}</span>
                    <span className="ml-auto text-xs text-nv-muted">{m.role}</span>
                  </label>
                ))}
              </Surface>
            </div>

            <div className="flex flex-col gap-2.5">
              <SectionTitle>2. Courses</SectionTitle>
              <Surface className="max-h-72 overflow-auto">
                {courses.map((c, i) => (
                  <label
                    key={c.id}
                    className={`flex cursor-pointer items-center gap-2.5 px-3 py-2.5 ${
                      i < courses.length - 1 ? "border-b border-[#F0EEEB]" : ""
                    }`}
                  >
                    <Checkbox
                      checked={courseIds.includes(c.id)}
                      onCheckedChange={() => toggleCourse(c.id)}
                    />
                    <span className="text-sm font-medium leading-snug">{c.name}</span>
                  </label>
                ))}
              </Surface>
              <div className="grid gap-2">
                <Label htmlFor="bulk-due">Due date</Label>
                <Input
                  id="bulk-due"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          <Surface className="flex items-center justify-between gap-4 p-4">
            <div className="text-[13.5px] text-nv-muted">
              {(memberIds.length || scopedMembers.length)} people · {courseIds.length}{" "}
              course(s)
              {dueDate ? ` · due ${dueDate}` : ""}
            </div>
            <div className="flex gap-2">
              <Link
                href="/admin/members"
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                Cancel
              </Link>
              <Button onClick={submit}>Send assignments</Button>
            </div>
          </Surface>
        </FadeIn>
      </PageBody>
    </>
  )
}
