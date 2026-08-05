"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/shared/motion"
import { Surface } from "@/components/shared/ui-blocks"
import { useAppStore } from "@/lib/store"

const first = [
  { n: "Provincial Violence Prevention Curriculum", p: "SWITCH BC", mins: "90 min" },
  { n: "Emergency Preparedness & Fire Safety", p: "New Vista Society", mins: "40 min" },
  { n: "Hand Hygiene", p: "Fraser Health", mins: "20 min" },
]
const later = [
  { n: "Safe Handling & MSI Prevention", p: "SafeCare BC", mins: "3 hrs" },
  { n: "WHMIS 2015", p: "WorkSafeBC", mins: "45 min" },
  { n: "San'yas Indigenous Cultural Safety — Core Health", p: "PHSA", mins: "8 hrs" },
]

export default function OnboardingPage() {
  const complete = useAppStore((s) => s.completeOnboarding)
  const router = useRouter()

  function start() {
    complete()
    toast.success("Welcome to New Vista Training")
    router.push("/staff/courses/c-violence")
  }

  function laterClick() {
    complete()
    router.push("/staff/training")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-nv-canvas p-8">
      <FadeIn className="w-full max-w-[520px]">
        <Surface className="flex flex-col gap-5 p-8">
          <Image
            src="/brand/logo.png"
            alt="New Vista"
            width={160}
            height={34}
            className="h-[34px] w-auto self-start"
          />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Welcome, Marisol</h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-nv-muted">
              Your Care Aide role comes with required training. Start with the first three —
              the rest can wait until after you’re settled.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-nv-border">
            <div className="bg-nv-blue-soft px-4 py-2 text-xs font-bold uppercase tracking-wide text-nv-blue">
              Start with these
            </div>
            {first.map((c, i) => (
              <div
                key={c.n}
                className={`flex items-center gap-2.5 px-4 py-3 ${
                  i < first.length - 1 ? "border-b border-[#F2F0EC]" : ""
                }`}
              >
                <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-nv-blue text-[10px] font-bold text-nv-blue">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold">{c.n}</div>
                  <div className="text-[11.5px] text-[#9A948B]">{c.p}</div>
                </div>
                <span className="text-xs font-semibold text-nv-muted">{c.mins}</span>
              </div>
            ))}
            <div className="border-t border-nv-border bg-nv-canvas px-4 py-2 text-xs font-bold uppercase tracking-wide text-nv-muted">
              Later
            </div>
            {later.map((c, i) => (
              <div
                key={c.n}
                className={`flex items-center gap-2.5 px-4 py-3 ${
                  i < later.length - 1 ? "border-b border-[#F2F0EC]" : ""
                }`}
              >
                <span className="size-[18px] shrink-0 rounded-full border-[1.5px] border-[#D8D5D0]" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold">{c.n}</div>
                  <div className="text-[11.5px] text-[#9A948B]">{c.p}</div>
                </div>
                <span className="text-xs font-semibold text-nv-muted">{c.mins}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button className="flex-1" size="lg" onClick={start}>
              Start my first course
            </Button>
            <Button variant="ghost" onClick={laterClick}>
              Later
            </Button>
          </div>
        </Surface>
      </FadeIn>
    </div>
  )
}
