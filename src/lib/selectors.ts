import type { Assignment, CourseStatus, Member } from "./types"

export function memberStats(assignments: Assignment[]) {
  const active = assignments.filter((a) => a.status !== "na")
  return {
    total: active.length,
    valid: active.filter((a) => a.status === "valid").length,
    expiring: active.filter((a) => a.status === "expiring").length,
    expired: active.filter((a) => a.status === "expired").length,
    notStarted: active.filter((a) => a.status === "not_started").length,
    invited: active.filter((a) => a.status === "invited").length,
  }
}

export function memberComplianceNote(
  member: Member,
  assignments: Assignment[]
): { note: string; status: CourseStatus | "ok" } {
  if (!member.inviteAccepted) {
    return {
      note: `Invite sent ${member.invitedAt ?? ""} — not accepted`.trim(),
      status: "invited",
    }
  }
  const stats = memberStats(assignments)
  if (stats.expired > 0) {
    return {
      note: `${stats.expired} expired${stats.notStarted ? `, ${stats.notStarted} not started` : ""}`,
      status: "expired",
    }
  }
  if (stats.expiring > 0) {
    const due = assignments.find((a) => a.status === "expiring")
    return {
      note: due?.expiresAt
        ? `Expires soon (${due.expiresAt})`
        : `${stats.expiring} expiring soon`,
      status: "expiring",
    }
  }
  if (stats.notStarted > 0) {
    return {
      note: `${stats.notStarted} not started`,
      status: "not_started",
    }
  }
  return { note: "All current", status: "ok" }
}

export function teamCompliance(
  teamId: string,
  members: Member[],
  assignments: Assignment[]
) {
  const teamMembers = members.filter(
    (m) => m.teamId === teamId && !m.archived && m.inviteAccepted
  )
  if (teamMembers.length === 0) return 0
  let scored = 0
  let ok = 0
  for (const m of teamMembers) {
    const as = assignments.filter((a) => a.memberId === m.id)
    const stats = memberStats(as)
    scored += stats.total
    ok += stats.valid
  }
  if (scored === 0) return 100
  return Math.round((ok / scored) * 100)
}
