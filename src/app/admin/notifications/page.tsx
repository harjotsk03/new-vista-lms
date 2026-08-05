"use client"

import Link from "next/link"
import { toast } from "sonner"
import { TopBar } from "@/components/layout/shell"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, PageHeader, SectionTitle, Surface } from "@/components/shared/ui-blocks"
import { Button, buttonVariants } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"

export default function AdminNotificationsPage() {
  const rules = useAppStore((s) => s.emailRules)
  const toggle = useAppStore((s) => s.toggleEmailRule)

  return (
    <>
      <TopBar
        title="Notifications"
        actions={
          <div className="flex gap-2">
            <Link href="/emails/invite" className={cn(buttonVariants({ variant: "outline" }))}>
              Preview invite email
            </Link>
            <Link href="/emails/expiry" className={cn(buttonVariants({ variant: "outline" }))}>
              Preview expiry email
            </Link>
          </div>
        }
      />
      <PageBody className="max-w-3xl">
        <FadeIn className="flex flex-col gap-6">
          <PageHeader title="Notifications" description="Automated emails that keep your team on track." />
          <SectionTitle>Automated emails</SectionTitle>
          <p className="text-[13.5px] text-nv-muted">
            These are the emails that do the work. Toggle rules for the prototype — state is
            saved locally.
          </p>
          <Surface>
            {rules.map((r, i) => (
              <div
                key={r.id}
                className={`flex items-start gap-4 px-5 py-4 ${
                  i < rules.length - 1 ? "border-b border-[#F0EEEB]" : ""
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold">{r.title}</div>
                  <div className="mt-1 text-[13px] leading-relaxed text-nv-muted">
                    {r.description}
                  </div>
                  <div className="mt-1.5 text-[12px] font-medium text-nv-body">
                    Goes to {r.who}
                  </div>
                </div>
                <Switch
                  checked={r.enabled}
                  onCheckedChange={() => {
                    toggle(r.id)
                    toast.message(r.enabled ? "Rule turned off" : "Rule turned on", {
                      description: r.title,
                    })
                  }}
                />
              </div>
            ))}
          </Surface>
          <Button
            variant="outline"
            className="w-fit"
            onClick={() =>
              toast.success("Test digest queued", {
                description: "In production this would email administrators.",
              })
            }
          >
            Send test weekly digest
          </Button>
        </FadeIn>
      </PageBody>
    </>
  )
}
