"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Bell,
  BookOpen,
  FileText,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  Settings,
  Shield,
  Users,
  UsersRound,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { PERSONAS } from "@/lib/data/seed"
import { useAppStore } from "@/lib/store"
import { buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { toast } from "sonner"

type NavItem = { href: string; label: string; icon: React.ComponentType<{ className?: string }> }
type NavGroup = { label?: string; items: NavItem[] }

const staffNavGroups: NavGroup[] = [
  {
    label: "Training",
    items: [
      { href: "/staff/training",     label: "My training",     icon: GraduationCap },
      { href: "/staff/certificates", label: "My certificates", icon: FileText },
    ],
  },
  {
    label: "Support",
    items: [
      { href: "/staff/help", label: "Help", icon: HelpCircle },
    ],
  },
]

const adminNavGroups: NavGroup[] = [
  {
    items: [
      { href: "/admin/overview", label: "Overview", icon: LayoutDashboard },
    ],
  },
  {
    label: "Manage",
    items: [
      { href: "/admin/members",  label: "Members", icon: Users },
      { href: "/admin/teams",    label: "Teams",   icon: UsersRound },
      { href: "/admin/courses",  label: "Courses", icon: BookOpen },
    ],
  },
  {
    label: "Reports",
    items: [
      { href: "/admin/compliance", label: "Compliance", icon: Shield },
    ],
  },
  {
    label: "Admin",
    items: [
      { href: "/admin/notifications", label: "Notifications", icon: Bell },
      { href: "/admin/settings",      label: "Settings",      icon: Settings },
    ],
  },
]

export function SideNav() {
  const pathname  = usePathname()
  const router    = useRouter()
  const role      = useAppStore((s) => s.role)
  const setRole   = useAppStore((s) => s.setRole)
  const resetDemo = useAppStore((s) => s.resetDemo)
  const persona   = PERSONAS[role]
  const groups    = role === "staff" ? staffNavGroups : adminNavGroups

  function switchTo(newRole: "staff" | "admin") {
    setRole(newRole)
    router.push(newRole === "staff" ? "/staff/training" : "/admin/overview")
    toast.message(`Switched to ${newRole} view`, { description: PERSONAS[newRole].name })
  }

  return (
    <aside className="flex h-full w-[220px] shrink-0 flex-col border-r border-[#ECEAE6] bg-white">
      {/* Logo */}
      <div className="flex h-[56px] shrink-0 items-center border-b border-[#ECEAE6] px-5">
        <Link href={role === "staff" ? "/staff/training" : "/admin/overview"}>
          <Image
            src="/brand/logo.png"
            alt="New Vista"
            width={130}
            height={24}
            style={{ height: 24, width: "auto" }}
            priority
          />
        </Link>
      </div>

      {/* Nav groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {groups.map((group, gi) => (
          <div key={gi} className={gi > 0 ? "mt-5" : ""}>
            {group.label && (
              <div className="mb-1 px-2.5 text-[10.5px] font-semibold uppercase tracking-widest text-[#A8A29E]">
                {group.label}
              </div>
            )}
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/")
              const Icon   = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-[13.5px] transition-colors",
                    active
                      ? "bg-[#EEF4FB] font-semibold text-[#0E5AA7]"
                      : "font-medium text-[#57534E] hover:bg-[#F5F4F2] hover:text-[#1C1917]"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-[14px] shrink-0",
                      active ? "text-[#0E5AA7]" : "text-[#A8A29E]"
                    )}
                  />
                  {item.label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User / role switcher */}
      <div className="shrink-0 border-t border-[#ECEAE6] p-3">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left outline-none transition hover:bg-[#F5F4F2]">
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full text-[11.5px] font-bold"
              style={{ background: "#E7EAEE", color: "#4A4F55" }}
            >
              {persona.initials}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-[#1C1917]">
                {persona.name}
              </div>
              <div className="truncate text-[11px] text-[#A8A29E]">{persona.role}</div>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent side="top" align="start" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => switchTo("staff")}>
                Staff — Marisol Reyes
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => switchTo("admin")}>
                Admin — Janice Whitlock
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => {
                  resetDemo()
                  toast.success("Demo data reset")
                }}
              >
                Reset demo data
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  )
}

export function TopBar({
  title,
  actions,
  children,
}: {
  title?: string
  actions?: React.ReactNode
  children?: React.ReactNode
}) {
  const role    = useAppStore((s) => s.role)
  const persona = PERSONAS[role]
  const notifications = useAppStore((s) => s.notifications)
  const unread  = notifications.filter((n) => !n.read).length
  const markAll = useAppStore((s) => s.markAllNotificationsRead)
  const markRead = useAppStore((s) => s.markNotificationRead)
  const router  = useRouter()

  return (
    <header className="flex h-[56px] shrink-0 items-center justify-between border-b border-[#ECEAE6] bg-white px-6">
      <div className="flex items-center gap-4">
        {title && (
          <span className="text-[12px] font-medium text-[#A8A29E]">{title}</span>
        )}
        {children}
      </div>

      <div className="flex items-center gap-2">
        {actions}
        {role === "staff" && (
          <span className="mr-1 text-[12px] text-[#A8A29E]">{persona.site}</span>
        )}

        {/* Bell */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon-sm" }),
              "relative text-[#A8A29E]"
            )}
          >
            <Bell className="size-[15px]" />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-[#C4187F]" />
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="flex items-center justify-between px-3 py-2.5">
              <span className="text-[13px] font-semibold text-[#1C1917]">Notifications</span>
              {unread > 0 && (
                <button
                  type="button"
                  className="text-[12px] font-semibold text-[#0E5AA7]"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    markAll()
                  }}
                >
                  Mark all read
                </button>
              )}
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {notifications.length === 0 && (
                <div className="px-3 py-6 text-center text-sm text-[#A8A29E]">
                  No notifications
                </div>
              )}
              {notifications.slice(0, 6).map((n) => (
                <DropdownMenuItem
                  key={n.id}
                  className="flex flex-col items-start gap-0.5 px-3 py-2.5"
                  onClick={() => {
                    markRead(n.id)
                    if (n.href) router.push(n.href)
                  }}
                >
                  <span className={cn("text-[13px] leading-snug", !n.read && "font-semibold")}>
                    {n.title}
                  </span>
                  <span className="text-[12px] leading-snug text-[#A8A29E] line-clamp-2">
                    {n.body}
                  </span>
                  <span className="text-[11px] text-[#C4BDB5]">{n.date}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Avatar */}
        <Avatar className="size-[30px]">
          <AvatarFallback
            className="text-[11px] font-bold"
            style={{ background: "#E7EAEE", color: "#4A4F55" }}
          >
            {persona.initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
