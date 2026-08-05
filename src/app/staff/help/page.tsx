"use client"

import { TopBar } from "@/components/layout/shell"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, PageHeader, Surface } from "@/components/shared/ui-blocks"

export default function StaffHelpPage() {
  return (
    <>
      <TopBar title="Help" />
      <PageBody className="max-w-2xl">
        <FadeIn className="flex flex-col gap-6">
          <PageHeader title="Help" description="How the New Vista training system works." />
          <Surface className="p-5">
            <h2 className="mb-2 text-[15px] font-bold">How New Vista Training works</h2>
            <p className="text-[13.5px] leading-relaxed text-nv-body">
              Training itself happens on provider sites (SafeCare BC, LearningHub, WorkSafeBC).
              This system tracks who owes what and holds your certificates. Upload a certificate
              and the course is marked complete immediately — no approval wait.
            </p>
          </Surface>
          <Surface className="p-5">
            <h2 className="mb-2 text-[15px] font-bold">Statuses</h2>
            <ul className="space-y-2 text-[13.5px] text-nv-body">
              <li>
                <strong>Valid</strong> — certificate on file and within renewal window
              </li>
              <li>
                <strong>Expiring</strong> — due within 14 days
              </li>
              <li>
                <strong>Expired</strong> — past renewal date; renew and re-upload
              </li>
              <li>
                <strong>Not started</strong> — assigned but no certificate yet
              </li>
            </ul>
          </Surface>
          <Surface className="p-5">
            <h2 className="mb-2 text-[15px] font-bold">Need help?</h2>
            <p className="text-[13.5px] leading-relaxed text-nv-body">
              Email{" "}
              <a className="font-semibold text-nv-blue" href="mailto:training@newvista.ca">
                training@newvista.ca
              </a>{" "}
              or ask your team lead.
            </p>
          </Surface>
        </FadeIn>
      </PageBody>
    </>
  )
}
