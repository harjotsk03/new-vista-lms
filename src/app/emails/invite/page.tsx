"use client"

import Image from "next/image"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { FadeIn } from "@/components/shared/motion"
import { cn } from "@/lib/utils"

export default function InviteEmailPreview() {
  return (
    <div className="min-h-screen bg-[#EFEDE9] p-10">
      <div className="mx-auto mb-6 flex max-w-[560px] items-center justify-between">
        <Link href="/admin/notifications" className={cn(buttonVariants({ variant: "outline" }))}>
          ← Back
        </Link>
        <span className="text-xs font-semibold text-nv-muted">Email preview · Invite</span>
      </div>
      <FadeIn className="mx-auto w-full max-w-[560px] overflow-hidden rounded-xl border border-nv-border bg-white shadow-sm">
        <div className="flex flex-col gap-5 p-8">
          <Image
            src="/brand/logo.png"
            alt="New Vista"
            width={150}
            height={30}
            className="h-[30px] w-auto self-start"
          />
          <div>
            <h1 className="text-xl font-bold">You’re invited to New Vista Training</h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-nv-muted">
              Janice Whitlock invited you to track your required courses and upload certificates.
              Training still happens on SafeCare BC and LearningHub — this is where you keep the
              record.
            </p>
          </div>
          <div className="rounded-xl border border-nv-border bg-nv-canvas p-4">
            <div className="text-xs font-bold uppercase tracking-wide text-nv-muted">
              Your first courses
            </div>
            <ul className="mt-2 space-y-1.5 text-[13.5px] text-nv-body">
              <li>Violence Prevention · 90 min</li>
              <li>Fire Safety · 40 min</li>
              <li>Hand Hygiene · 20 min</li>
            </ul>
          </div>
          <p className="text-[13.5px] leading-relaxed text-nv-muted">
            When you’ve finished, upload your certificate in New Vista Training and you’re done —
            nothing else to send anyone.
          </p>
          <a
            href="/staff/onboarding"
            className={cn(buttonVariants({ size: "lg" }), "w-fit")}
          >
            Accept invite & set password
          </a>
          <p className="text-[12px] leading-relaxed text-nv-muted">
            New Vista Society · Burnaby, BC
            <br />
            Questions? Reply to this email — it goes to training@newvista.ca.
          </p>
        </div>
      </FadeIn>
    </div>
  )
}
