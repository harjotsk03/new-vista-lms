"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"

export function AssignCoursesDialog({
  open,
  onOpenChange,
  presetMemberIds = [],
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  presetMemberIds?: string[]
}) {
  const allMembers = useAppStore((s) => s.members)
  const members = useMemo(
    () => allMembers.filter((m) => !m.archived),
    [allMembers]
  )
  const courses = useAppStore((s) => s.courses)
  const assignCourses = useAppStore((s) => s.assignCourses)
  const [memberIds, setMemberIds] = useState<string[]>(presetMemberIds)
  const [courseIds, setCourseIds] = useState<string[]>([])
  const [dueDate, setDueDate] = useState("2026-09-03")
  const [memberQuery, setMemberQuery] = useState("")

  const filteredMembers = useMemo(() => {
    const q = memberQuery.toLowerCase()
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q)
    )
  }, [members, memberQuery])

  function toggle(list: string[], id: string, set: (v: string[]) => void) {
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  }

  function submit() {
    if (memberIds.length === 0 || courseIds.length === 0) {
      toast.error("Pick at least one person and one course")
      return
    }
    assignCourses({ memberIds, courseIds, dueDate: dueDate || undefined })
    toast.success("Courses assigned", {
      description: `${courseIds.length} course(s) → ${memberIds.length} people`,
    })
    setCourseIds([])
    if (presetMemberIds.length === 0) setMemberIds([])
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (v && presetMemberIds.length) setMemberIds(presetMemberIds)
        onOpenChange(v)
      }}
    >
      <DialogContent className="sm:max-w-[640px]">
        <DialogHeader>
          <DialogTitle>Assign courses</DialogTitle>
          <DialogDescription>
            For one or two people. For a whole-home rollout, use Assign to many.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <Label>People</Label>
            <Input
              placeholder="Search members…"
              value={memberQuery}
              onChange={(e) => setMemberQuery(e.target.value)}
            />
            <ScrollArea className="h-52 rounded-lg border border-nv-border">
              <div className="p-2 space-y-1">
                {filteredMembers.map((m) => (
                  <label
                    key={m.id}
                    className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted"
                  >
                    <Checkbox
                      checked={memberIds.includes(m.id)}
                      onCheckedChange={() => toggle(memberIds, m.id, setMemberIds)}
                    />
                    <span className="text-sm font-medium">{m.name}</span>
                    <span className="ml-auto text-xs text-nv-muted">{m.role}</span>
                  </label>
                ))}
              </div>
            </ScrollArea>
          </div>

          <div className="grid gap-2">
            <Label>Courses</Label>
            <ScrollArea className="h-[248px] rounded-lg border border-nv-border">
              <div className="p-2 space-y-1">
                {courses.map((c) => (
                  <label
                    key={c.id}
                    className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted"
                  >
                    <Checkbox
                      checked={courseIds.includes(c.id)}
                      onCheckedChange={() => toggle(courseIds, c.id, setCourseIds)}
                    />
                    <span className="text-sm font-medium leading-snug">{c.short}</span>
                  </label>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="due">Due date (optional)</Label>
          <Input
            id="due"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={submit}>Assign</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
