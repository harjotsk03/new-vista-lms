"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FadeIn } from "@/components/shared/motion"
import { Surface } from "@/components/shared/ui-blocks"
import { useAppStore } from "@/lib/store"
import { PERSONAS } from "@/lib/data/seed"

export default function LoginPage() {
  const setRole = useAppStore((s) => s.setRole)
  const router = useRouter()

  function enterAs(role: "staff" | "admin") {
    setRole(role)
    toast.message(`Signed in as ${PERSONAS[role].name}`)
    router.push(role === "admin" ? "/admin/overview" : "/staff/training")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-nv-canvas p-8">
      <FadeIn className="w-full max-w-[420px]">
        <Surface className="flex flex-col gap-6 p-8">
          <Image
            src="/brand/logo.png"
            alt="New Vista"
            width={180}
            height={38}
            className="h-[38px] w-auto self-start"
          />
          <div>
            <h1 className="text-xl font-bold">Sign in to Training</h1>
            <p className="mt-1.5 text-[13.5px] text-nv-muted">
              Prototype demo — pick a persona to continue.
            </p>
          </div>
          <div className="grid gap-3">
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input defaultValue="marisol.reyes@newvista.ca" />
            </div>
            <div className="grid gap-2">
              <Label>Password</Label>
              <Input type="password" defaultValue="••••••••" />
            </div>
          </div>
          <Button size="lg" onClick={() => enterAs("staff")}>
            Continue as Marisol (Staff)
          </Button>
          <Button size="lg" variant="outline" onClick={() => enterAs("admin")}>
            Continue as Janice (Admin)
          </Button>
        </Surface>
      </FadeIn>
    </div>
  )
}
