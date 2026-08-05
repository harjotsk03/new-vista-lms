"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import { TopBar } from "@/components/layout/shell"
import { StatusBadge, StatusBar } from "@/components/shared/status-badge"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, SectionTitle, Surface } from "@/components/shared/ui-blocks"
import { PageHeader } from "@/components/shared/ui-blocks"
import { AssignCoursesDialog } from "@/components/admin/assign-courses-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { formatExpiryLabel } from "@/lib/status"
import { useAppStore } from "@/lib/store"

export default function AdminMemberDetailPage() {
  const params = useParams<{ id: string }>()
  const members = useAppStore((s) => s.members)
  const teams = useAppStore((s) => s.teams)
  const courses = useAppStore((s) => s.courses)
  const allAssignments = useAppStore((s) => s.assignments)
  const allActivity = useAppStore((s) => s.activity)
  const archiveMember = useAppStore((s) => s.archiveMember)
  const resendInvite = useAppStore((s) => s.resendInvite)

  const member = useMemo(
    () => members.find((m) => m.id === params.id),
    [members, params.id]
  )
  const team = useMemo(
    () => teams.find((t) => t.id === member?.teamId),
    [teams, member?.teamId]
  )
  const assignments = useMemo(
    () => allAssignments.filter((a) => a.memberId === params.id),
    [allAssignments, params.id]
  )
  const activity = useMemo(
    () => allActivity.filter((a) => a.memberId === params.id),
    [allActivity, params.id]
  )
  const [assignOpen, setAssignOpen] = useState(false)
  const [archiveOpen, setArchiveOpen] = useState(false)

  if (!member) {
    return (
      <>
        <TopBar title="Member" />
        <PageBody>
          <p className="text-sm text-nv-muted">Member not found.</p>
        </PageBody>
      </>
    )
  }

  return (
    <>
      <TopBar
        title={member.name}
        actions={
          <div className="flex gap-2">
            {!member.inviteAccepted && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  resendInvite(member.id)
                  toast.success("Invite resent", { description: member.email })
                }}
              >
                Resend invite
              </Button>
            )}
            <Button size="sm" onClick={() => setAssignOpen(true)}>
              Assign course
            </Button>
            <Button variant="outline" size="sm" onClick={() => setArchiveOpen(true)}>
              Archive
            </Button>
          </div>
        }
      />
      <PageBody>
        <FadeIn>
          <PageHeader
            title={member.name}
            description={[member.role, team?.name, member.site].filter(Boolean).join(" · ")}
          />
        </FadeIn>
        <FadeIn className="grid grid-cols-5 gap-5">
          <div className="col-span-3 flex flex-col gap-4">
            <div className="flex flex-col gap-2.5">
              <SectionTitle>Courses</SectionTitle>
              <Surface>
                {assignments.map((a, i) => {
                  const course = courses.find((c) => c.id === a.courseId)
                  if (!course) return null
                  return (
                    <div
                      key={a.id}
                      className={`flex items-center gap-3 px-4 py-3.5 ${
                        i < assignments.length - 1 ? "border-b border-[#F0EEEB]" : ""
                      }`}
                    >
                      <StatusBar status={a.status} />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold">{course.name}</div>
                        <div className="text-[12px] text-nv-muted">
                          {a.source === "team"
                            ? `from team ${team?.name}`
                            : `assigned by ${a.assignedBy ?? "admin"}`}
                          {a.completedAt ? ` · Done ${a.completedAt}` : ""}
                        </div>
                      </div>
                      <StatusBadge
                        status={a.status}
                        label={formatExpiryLabel(a.status, a.expiresAt, a.assignedAt)}
                      />
                      {a.certificateName && (
                        <span className="text-[12px] font-semibold text-nv-blue">Cert</span>
                      )}
                    </div>
                  )
                })}
              </Surface>
            </div>
          </div>

          <div className="col-span-2 flex flex-col gap-2.5">
            <SectionTitle>Activity</SectionTitle>
            <Surface>
              {(activity.length ? activity : [
                { id: "x", text: "No recent activity recorded", date: "—" },
              ]).map((item, i, arr) => (
                <div
                  key={item.id}
                  className={`px-4 py-3 ${i < arr.length - 1 ? "border-b border-[#F0EEEB]" : ""}`}
                >
                  <div className="text-[13px] font-medium leading-snug">{item.text}</div>
                  <div className="mt-0.5 text-[11.5px] text-nv-muted">{item.date}</div>
                </div>
              ))}
            </Surface>
            <Link
              href="/admin/members"
              className="text-sm font-semibold text-nv-blue hover:underline"
            >
              ← All members
            </Link>
          </div>
        </FadeIn>
      </PageBody>

      <AssignCoursesDialog
        open={assignOpen}
        onOpenChange={setAssignOpen}
        presetMemberIds={[member.id]}
      />

      <AlertDialog open={archiveOpen} onOpenChange={setArchiveOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive {member.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Leavers are archived, never deleted. Their certificate history stays on file.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                archiveMember(member.id)
                toast.success("Member archived")
                setArchiveOpen(false)
              }}
            >
              Archive
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
