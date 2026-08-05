"use client"

import { useState } from "react"
import { toast } from "sonner"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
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
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function InviteMemberDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const teams = useAppStore((s) => s.teams)
  const courses = useAppStore((s) => s.courses)
  const inviteMember = useAppStore((s) => s.inviteMember)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [role, setRole] = useState("Care Aide")
  const [teamId, setTeamId] = useState(teams[0]?.id ?? "t-care")
  const [message, setMessage] = useState(
    "Welcome to New Vista. Please finish Violence Prevention before your first shift."
  )

  function reset() {
    setName("")
    setEmail("")
    setRole("Care Aide")
    setTeamId(teams[0]?.id ?? "t-care")
    setMessage(
      "Welcome to New Vista. Please finish Violence Prevention before your first shift."
    )
  }

  function submit() {
    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required")
      return
    }
    inviteMember({ name: name.trim(), email: email.trim(), teamId, role, message })
    toast.success("Invite sent", { description: email.trim() })
    reset()
    onOpenChange(false)
  }

  const selected = teams.find((t) => t.id === teamId)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>Invite a new member</DialogTitle>
          <DialogDescription>
            They’ll get an email with a link to set a password. Team courses are
            assigned automatically.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="inv-name">Full name</Label>
            <Input
              id="inv-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Daniel Mwangi"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="inv-email">Work email</Label>
            <Input
              id="inv-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@newvista.ca"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label>Job title</Label>
              <Input value={role} onChange={(e) => setRole(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label>Team</Label>
              <Select value={teamId} onValueChange={(v) => v && setTeamId(v)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {teams.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {selected && (
            <div className="rounded-lg border border-nv-border bg-nv-canvas p-3">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-nv-muted">
                Courses from {selected.name}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selected.courseIds.map((id) => {
                  const course = courses.find((c) => c.id === id)
                  return (
                    <span
                      key={id}
                      className="rounded-md bg-white px-2 py-1 text-[12px] font-medium text-nv-body ring-1 ring-nv-border"
                    >
                      {course?.short ?? id}
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          <div className="grid gap-2">
            <Label htmlFor="inv-msg">Personal note (optional)</Label>
            <Textarea
              id="inv-msg"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={submit}>Send invite</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
