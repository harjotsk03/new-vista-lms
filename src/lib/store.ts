"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { format } from "date-fns"
import { createSeedState, PERSONAS, STAFF_ID } from "./data/seed"
import { computeExpiry } from "./status"
import type {
  AppState,
  Assignment,
  CourseStatus,
  EmailRule,
  Member,
  Role,
} from "./types"

interface StoreActions {
  setRole: (role: Role) => void
  completeOnboarding: () => void
  resetDemo: () => void
  uploadCertificate: (
    memberId: string,
    courseId: string,
    fileName: string,
    completedAt?: string
  ) => void
  inviteMember: (input: {
    name: string
    email: string
    teamId: string
    role: string
    message?: string
  }) => void
  assignCourses: (input: {
    memberIds: string[]
    courseIds: string[]
    dueDate?: string
  }) => void
  toggleEmailRule: (id: string) => void
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
  archiveMember: (id: string) => void
  updateTeamCourses: (teamId: string, courseIds: string[]) => void
  resendInvite: (memberId: string) => void
}

export type AppStore = AppState & StoreActions

function nowLabel() {
  return format(new Date(), "d MMM yyyy, h:mm a")
}

function todayISO() {
  return format(new Date(), "yyyy-MM-dd")
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...createSeedState(),

      setRole: (role) => set({ role }),

      completeOnboarding: () => set({ onboardingComplete: true }),

      resetDemo: () => {
        const seed = createSeedState()
        set({ ...seed, role: get().role })
      },

      uploadCertificate: (memberId, courseId, fileName, completedAt) => {
        const state = get()
        const course = state.courses.find((c) => c.id === courseId)
        if (!course) return
        const done = completedAt ?? todayISO()
        const expiresAt = computeExpiry(done, course.renewal)
        const status: CourseStatus = "valid"

        const existing = state.assignments.find(
          (a) => a.memberId === memberId && a.courseId === courseId
        )

        let assignments: Assignment[]
        if (existing) {
          assignments = state.assignments.map((a) =>
            a.id === existing.id
              ? {
                  ...a,
                  status,
                  completedAt: done,
                  expiresAt,
                  certificateName: fileName,
                  certificateUploadedAt: done,
                }
              : a
          )
        } else {
          assignments = [
            ...state.assignments,
            {
              id: `a-${memberId}-${courseId}-${Date.now()}`,
              memberId,
              courseId,
              source: "manual",
              assignedAt: done,
              completedAt: done,
              expiresAt,
              status,
              certificateName: fileName,
              certificateUploadedAt: done,
            },
          ]
        }

        set({
          assignments,
          activity: [
            {
              id: `act-${Date.now()}`,
              memberId,
              text: `Certificate uploaded — ${course.short}`,
              date: nowLabel(),
            },
            ...state.activity,
          ],
          notifications: [
            {
              id: `n-${Date.now()}`,
              title: "Certificate recorded",
              body: `${course.name} is marked complete. ${
                expiresAt
                  ? `Valid until ${format(new Date(expiresAt), "d MMM yyyy")}.`
                  : "No renewal required."
              }`,
              date: nowLabel(),
              read: false,
              href: memberId === STAFF_ID ? `/staff/courses/${courseId}` : undefined,
            },
            ...state.notifications,
          ],
        })
      },

      inviteMember: ({ name, email, teamId, role, message }) => {
        const state = get()
        const team = state.teams.find((t) => t.id === teamId)
        const initials = name
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
        const id = `m-${Date.now()}`
        const member: Member = {
          id,
          name,
          initials,
          role,
          teamId,
          email,
          site: "Cedar Court",
          archived: false,
          invitedAt: todayISO(),
          inviteAccepted: false,
          lastActivity: "—",
        }

        const courseIds = team?.courseIds ?? []
        const newAssignments: Assignment[] = courseIds.map((courseId) => ({
          id: `a-${id}-${courseId}`,
          memberId: id,
          courseId,
          source: "team" as const,
          assignedAt: todayISO(),
          status: "invited" as const,
        }))

        set({
          members: [member, ...state.members],
          assignments: [...newAssignments, ...state.assignments],
          auditLog: [
            {
              id: `au-${Date.now()}`,
              text: `${PERSONAS.admin.name} invited ${name}${
                message ? ` — “${message.slice(0, 40)}${message.length > 40 ? "…" : ""}”` : ""
              }`,
              date: nowLabel(),
            },
            ...state.auditLog,
          ],
          notifications: [
            {
              id: `n-inv-${Date.now()}`,
              title: "Invite sent",
              body: `${name} was invited to join ${team?.name ?? "New Vista"}.`,
              date: nowLabel(),
              read: false,
              href: `/admin/members/${id}`,
            },
            ...state.notifications,
          ],
        })
      },

      assignCourses: ({ memberIds, courseIds, dueDate }) => {
        const state = get()
        const next = [...state.assignments]
        const courseNames: string[] = []

        for (const memberId of memberIds) {
          for (const courseId of courseIds) {
            const course = state.courses.find((c) => c.id === courseId)
            if (course && !courseNames.includes(course.short)) {
              courseNames.push(course.short)
            }
            const idx = next.findIndex(
              (a) => a.memberId === memberId && a.courseId === courseId
            )
            if (idx >= 0) {
              const cur = next[idx]
              if (cur.status === "valid" || cur.status === "expiring") continue
              next[idx] = {
                ...cur,
                source: "manual",
                assignedBy: PERSONAS.admin.name,
                assignedAt: todayISO(),
                dueDate,
                status: cur.status === "invited" ? "invited" : "not_started",
              }
            } else {
              next.unshift({
                id: `a-${memberId}-${courseId}-${Date.now()}`,
                memberId,
                courseId,
                source: "manual",
                assignedBy: PERSONAS.admin.name,
                assignedAt: todayISO(),
                dueDate,
                status: "not_started",
              })
            }
          }
        }

        const people =
          memberIds.length === 1
            ? state.members.find((m) => m.id === memberIds[0])?.name ?? "1 person"
            : `${memberIds.length} people`

        set({
          assignments: next,
          auditLog: [
            {
              id: `au-${Date.now()}`,
              text: `${PERSONAS.admin.name} assigned ${courseNames.join(", ")} to ${people}`,
              date: nowLabel(),
            },
            ...state.auditLog,
          ],
          notifications: [
            {
              id: `n-as-${Date.now()}`,
              title: "Courses assigned",
              body: `${courseNames.join(", ")} → ${people}${
                dueDate ? ` · due ${format(new Date(dueDate), "d MMM yyyy")}` : ""
              }`,
              date: nowLabel(),
              read: false,
              href: "/admin/members",
            },
            ...state.notifications,
          ],
        })
      },

      toggleEmailRule: (id) =>
        set({
          emailRules: get().emailRules.map((r: EmailRule) =>
            r.id === id ? { ...r, enabled: !r.enabled } : r
          ),
        }),

      markNotificationRead: (id) =>
        set({
          notifications: get().notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        }),

      markAllNotificationsRead: () =>
        set({
          notifications: get().notifications.map((n) => ({ ...n, read: true })),
        }),

      archiveMember: (id) =>
        set({
          members: get().members.map((m) =>
            m.id === id ? { ...m, archived: true } : m
          ),
          auditLog: [
            {
              id: `au-arch-${Date.now()}`,
              text: `${PERSONAS.admin.name} archived ${
                get().members.find((m) => m.id === id)?.name ?? "a member"
              }`,
              date: nowLabel(),
            },
            ...get().auditLog,
          ],
        }),

      updateTeamCourses: (teamId, courseIds) =>
        set({
          teams: get().teams.map((t) =>
            t.id === teamId ? { ...t, courseIds } : t
          ),
        }),

      resendInvite: (memberId) => {
        const member = get().members.find((m) => m.id === memberId)
        if (!member) return
        set({
          notifications: [
            {
              id: `n-re-${Date.now()}`,
              title: "Invite resent",
              body: `Invite email sent again to ${member.email}.`,
              date: nowLabel(),
              read: false,
            },
            ...get().notifications,
          ],
          auditLog: [
            {
              id: `au-re-${Date.now()}`,
              text: `${PERSONAS.admin.name} resent invite to ${member.name}`,
              date: nowLabel(),
            },
            ...get().auditLog,
          ],
        })
      },
    }),
    {
      name: "new-vista-lms-v1",
      partialize: (s) => ({
        role: s.role,
        onboardingComplete: s.onboardingComplete,
        members: s.members,
        teams: s.teams,
        courses: s.courses,
        assignments: s.assignments,
        activity: s.activity,
        emailRules: s.emailRules,
        notifications: s.notifications,
        auditLog: s.auditLog,
      }),
    }
  )
)
