"use client"

import { toast } from "sonner"
import { TopBar } from "@/components/layout/shell"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, PageHeader, SectionTitle, Surface } from "@/components/shared/ui-blocks"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAppStore } from "@/lib/store"

export default function AdminSettingsPage() {
  const resetDemo = useAppStore((s) => s.resetDemo)

  return (
    <>
      <TopBar title="Settings" />
      <PageBody className="max-w-xl">
        <FadeIn className="flex flex-col gap-6">
          <PageHeader title="Settings" description="Organisation and system configuration." />
          <div>
            <SectionTitle>Organisation</SectionTitle>
            <Surface className="mt-2.5 space-y-4 p-5">
              <div className="grid gap-2">
                <Label>Organisation name</Label>
                <Input defaultValue="New Vista Society" />
              </div>
              <div className="grid gap-2">
                <Label>Training contact</Label>
                <Input defaultValue="training@newvista.ca" />
              </div>
              <div className="grid gap-2">
                <Label>Primary site</Label>
                <Input defaultValue="Cedar Court · Burnaby, BC" />
              </div>
              <Button
                onClick={() => toast.success("Settings saved (local only)")}
              >
                Save changes
              </Button>
            </Surface>
          </div>

          <div>
            <SectionTitle>Demo controls</SectionTitle>
            <Surface className="mt-2.5 space-y-3 p-5">
              <p className="text-[13.5px] text-nv-muted">
                Reset restores the original design seed data and clears local changes
                (uploads, invites, assigns).
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  resetDemo()
                  toast.success("Demo data reset")
                }}
              >
                Reset demo data
              </Button>
            </Surface>
          </div>
        </FadeIn>
      </PageBody>
    </>
  )
}
