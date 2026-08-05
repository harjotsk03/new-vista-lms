export type Role = "staff" | "admin"

export type CourseStatus =
  | "valid"
  | "expiring"
  | "expired"
  | "not_started"
  | "invited"
  | "na"

export type RenewalPeriod =
  | "none"
  | "annual"
  | "2years"
  | "3years"
  | "5years"

export interface Course {
  id: string
  name: string
  short: string
  provider: string
  mins: string
  renewal: RenewalPeriod
  renewalLabel: string
  trainingUrl?: string
}

export interface Member {
  id: string
  name: string
  initials: string
  role: string
  teamId: string
  email: string
  site: string
  archived: boolean
  invitedAt?: string
  inviteAccepted: boolean
  lastActivity: string
}

export interface Team {
  id: string
  name: string
  courseIds: string[]
  memberCount: number
}

export interface Assignment {
  id: string
  memberId: string
  courseId: string
  source: "team" | "manual"
  assignedBy?: string
  assignedAt: string
  dueDate?: string
  completedAt?: string
  expiresAt?: string | null
  status: CourseStatus
  certificateName?: string
  certificateUploadedAt?: string
}

export interface ActivityItem {
  id: string
  memberId?: string
  text: string
  date: string
}

export interface EmailRule {
  id: string
  title: string
  description: string
  who: string
  enabled: boolean
}

export interface NotificationItem {
  id: string
  title: string
  body: string
  date: string
  read: boolean
  href?: string
}

export interface AppState {
  role: Role
  onboardingComplete: boolean
  members: Member[]
  teams: Team[]
  courses: Course[]
  assignments: Assignment[]
  activity: ActivityItem[]
  emailRules: EmailRule[]
  notifications: NotificationItem[]
  auditLog: ActivityItem[]
}
