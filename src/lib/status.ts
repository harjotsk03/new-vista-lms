import { addYears, format, parseISO } from "date-fns"
import type { Course, CourseStatus, RenewalPeriod } from "./types"

export const statusMeta: Record<
  Exclude<CourseStatus, "na">,
  { label: string; dot: string; bg: string; text: string; bar: string }
> = {
  valid: {
    label: "Valid",
    dot: "#3E9B4E",
    bg: "#E9F5EC",
    text: "#1F6B38",
    bar: "#3E9B4E",
  },
  expiring: {
    label: "Expiring",
    dot: "#E07B12",
    bg: "#FDF0DF",
    text: "#9C5400",
    bar: "#E07B12",
  },
  expired: {
    label: "Expired",
    dot: "#C4187F",
    bg: "#FBE8F2",
    text: "#A11167",
    bar: "#C4187F",
  },
  not_started: {
    label: "Not Started",
    dot: "#98A0A8",
    bg: "#EDF0F3",
    text: "#5A6068",
    bar: "#98A0A8",
  },
  invited: {
    label: "Invited",
    dot: "#33AFD3",
    bg: "#E4F4FA",
    text: "#0B6C89",
    bar: "#33AFD3",
  },
}

export function formatExpiryLabel(
  status: CourseStatus,
  expiresAt?: string | null,
  assignedAt?: string
): string {
  if (status === "na") return "—"
  if (status === "not_started") {
    return assignedAt ? `Assigned ${formatDisplayDate(assignedAt)}` : "Not Started"
  }
  if (status === "invited") return "Invite Pending"
  if (!expiresAt) return "No renewal"
  const d = formatDisplayDate(expiresAt)
  if (status === "expired") return `Expired ${d}`
  if (status === "expiring") return `Expires ${d}`
  return `Valid to ${d}`
}

export function formatDisplayDate(isoOrLabel: string): string {
  if (!/^\d{4}-\d{2}-\d{2}/.test(isoOrLabel)) return isoOrLabel
  try {
    return format(parseISO(isoOrLabel.slice(0, 10)), "d MMM yyyy")
  } catch {
    return isoOrLabel
  }
}

export function computeExpiry(
  completedAt: string,
  renewal: RenewalPeriod
): string | null {
  if (renewal === "none") return null
  const base = parseISO(completedAt.slice(0, 10))
  const years =
    renewal === "annual"
      ? 1
      : renewal === "2years"
        ? 2
        : renewal === "3years"
          ? 3
          : renewal === "5years"
            ? 5
            : 1
  return format(addYears(base, years), "yyyy-MM-dd")
}

export function renewalYears(renewal: RenewalPeriod): number | null {
  switch (renewal) {
    case "annual":
      return 1
    case "2years":
      return 2
    case "3years":
      return 3
    case "5years":
      return 5
    default:
      return null
  }
}

export function courseProviderShort(course: Course): string {
  return course.provider.split("·")[0].trim()
}
