"use client"

import Image from "next/image"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { FadeIn } from "@/components/shared/motion"
import { cn } from "@/lib/utils"

export default function ExpiryEmailPreview() {
  return (
    <div className="min-h-screen bg-[#EFEDE9] p-10">
      <div className="mx-auto mb-6 flex max-w-[560px] items-center justify-between">
        <Link href="/admin/notifications" className={cn(buttonVariants({ variant: "outline" }))}>
          ← Back
        </Link>
        <span className="text-xs font-semibold text-nv-muted">Email preview · Expiry</span>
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
            <div className="mb-2 inline-flex rounded-full bg-nv-amber-soft px-2.5 py-1 text-xs font-semibold text-nv-amber-text">
              Expires in 14 days
            </div>
            <h1 className="text-xl font-bold">N95 Fit Test is due for renewal</h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-nv-muted">
              Hi Marisol — your N95 Respirator Fit Test expires on 18 Aug 2026. Complete the
              renewal on SafeCare BC, then upload the new certificate here.
            </p>
          </div>
          <a
            href="/staff/courses/c-n95"
            className={cn(buttonVariants({ size: "lg" }), "w-fit")}
          >
            Renew & upload certificate
          </a>
          <p className="text-[12px] leading-relaxed text-nv-muted">
            New Vista Society · Burnaby, BC
            <br />
            You’re getting this because a course on your record is expiring.
          </p>
        </div>
      </FadeIn>
    </div>
  )
}
