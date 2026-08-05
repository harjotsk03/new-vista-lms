"use client"

import { useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { format, parseISO } from "date-fns"
import { ExternalLink, FileText, Upload } from "lucide-react"
import { toast } from "sonner"
import { TopBar } from "@/components/layout/shell"
import { StatusBadge } from "@/components/shared/status-badge"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, PageHeader, Surface } from "@/components/shared/ui-blocks"
import { Button, buttonVariants } from "@/components/ui/button"
import { STAFF_ID } from "@/lib/data/seed"
import { computeExpiry, formatExpiryLabel } from "@/lib/status"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"

export default function StaffCourseDetailPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const courses = useAppStore((s) => s.courses)
  const allAssignments = useAppStore((s) => s.assignments)
  const course = useMemo(
    () => courses.find((c) => c.id === params.id),
    [courses, params.id]
  )
  const assignment = useMemo(
    () =>
      allAssignments.find(
        (a) => a.memberId === STAFF_ID && a.courseId === params.id
      ),
    [allAssignments, params.id]
  )
  const uploadCertificate = useAppStore((s) => s.uploadCertificate)
  const fileRef = useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  const isComplete = assignment?.status === "valid"
  const hasCert = Boolean(assignment?.certificateName)

  const nextExpiry = useMemo(() => {
    if (!course) return null
    const done = format(new Date(), "yyyy-MM-dd")
    return computeExpiry(done, course.renewal)
  }, [course])

  if (!course) {
    return (
      <>
        <TopBar title="Course" />
        <PageBody>
          <p className="text-sm text-nv-muted">Course not found.</p>
          <Link href="/staff/training" className={cn(buttonVariants({ variant: "outline" }))}>
            Back to training
          </Link>
        </PageBody>
      </>
    )
  }

  async function onPick(file: File | null) {
    if (!file || !course) return
    setFileName(file.name)
    setUploading(true)
    await new Promise((r) => setTimeout(r, 700))
    uploadCertificate(STAFF_ID, course.id, file.name)
    setUploading(false)
    toast.success("Certificate uploaded", {
      description: `${course.short} marked complete`,
    })
  }

  const step1Done = true
  const step2Done = isComplete || hasCert
  const step3Done = isComplete

  return (
    <>
      <TopBar title={course.short} />
      <PageBody className="max-w-3xl">
        <FadeIn>
          <Link href="/staff/training" className="mb-1 inline-block text-[12.5px] font-medium text-[#A8A29E] hover:text-[#0E5AA7]">
            ← My training
          </Link>
          <PageHeader
            title={course.name}
            description={`${course.provider} · ${course.mins} · ${course.renewalLabel}`}
          />
          {assignment && (
            <div className="mt-3">
              <StatusBadge
                status={assignment.status}
                label={formatExpiryLabel(assignment.status, assignment.expiresAt, assignment.assignedAt)}
                className="self-start"
              />
            </div>
          )}
          <div className="mb-6" />

          <div className="flex flex-col gap-5">
            {/* Step 1 */}
            <div className="flex gap-3">
              <StepNum n={1} active={!step2Done} done={step1Done && step2Done} />
              <div className="flex flex-1 flex-col gap-2.5">
                <div className="text-[14.5px] font-semibold">Do the training</div>
                <p className="max-w-[520px] text-[13.5px] leading-relaxed text-nv-muted">
                  This course is delivered on the {course.provider.split("·")[0].trim()} site.
                  Sign in with your own account — if you don’t have one, register with your New
                  Vista email.
                </p>
                {course.trainingUrl ? (
                  <a
                    href={course.trainingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-fit gap-2"
                    )}
                  >
                    Open {course.provider.split("·")[0].trim()}
                    <ExternalLink className="size-3.5" />
                  </a>
                ) : (
                  <Button
                    size="lg"
                    className="w-fit"
                    onClick={() =>
                      toast.message("Training opens externally", {
                        description: "In production this links to the provider site.",
                      })
                    }
                  >
                    Open training site
                    <ExternalLink className="size-3.5" />
                  </Button>
                )}
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-3">
              <StepNum n={2} active={!step3Done} done={step3Done} />
              <div className="flex flex-1 flex-col gap-2.5">
                <div className="text-[14.5px] font-semibold">Upload your certificate</div>
                {isComplete && assignment?.certificateName ? (
                  <Surface className="flex items-center gap-3 p-4">
                    <div className="flex size-12 items-center justify-center rounded-md border border-[#DCE6F0] bg-[#F4F7FA]">
                      <FileText className="size-5 text-[#7C93AC]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">
                        {assignment.certificateName}
                      </div>
                      <div className="text-xs text-nv-muted">
                        Uploaded{" "}
                        {assignment.certificateUploadedAt
                          ? format(
                              parseISO(assignment.certificateUploadedAt),
                              "d MMM yyyy"
                            )
                          : "—"}
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileRef.current?.click()}
                    >
                      Replace
                    </Button>
                  </Surface>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    disabled={uploading}
                    className="flex flex-col items-center gap-2.5 rounded-xl border-[1.5px] border-dashed border-[#CFCBC4] bg-[#FAF9F7] px-4 py-8 transition hover:border-nv-blue hover:bg-nv-blue-soft/40"
                  >
                    <Upload className="size-5 text-nv-muted" />
                    <span className="font-mono text-[11px] text-[#9A948B]">
                      {fileName ?? "certificate.pdf / photo"}
                    </span>
                    <span className="rounded-lg border border-[#D8D5D0] bg-white px-5 py-2.5 text-[13.5px] font-semibold">
                      {uploading ? "Uploading…" : "Choose file"}
                    </span>
                  </button>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,image/*"
                  className="hidden"
                  onChange={(e) => onPick(e.target.files?.[0] ?? null)}
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-3">
              <StepNum n={3} active={false} done={step3Done} muted={!step3Done} />
              <div className="flex flex-1 flex-col gap-1">
                <div
                  className={cn(
                    "text-[14.5px] font-semibold",
                    !step3Done && "text-[#98A0A8]"
                  )}
                >
                  Marked complete
                </div>
                <p
                  className={cn(
                    "text-[13px] leading-relaxed",
                    step3Done ? "text-nv-muted" : "text-[#98A0A8]"
                  )}
                >
                  Happens automatically once the certificate is uploaded.
                  {nextExpiry
                    ? ` Expiry will be set to ${format(parseISO(nextExpiry), "d MMM yyyy")}.`
                    : " This course does not require renewal."}
                </p>
                {step3Done && (
                  <Button
                    className="mt-3 w-fit"
                    variant="outline"
                    onClick={() => router.push("/staff/training")}
                  >
                    Back to My training
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-2 text-[12.5px] font-bold uppercase tracking-wide text-nv-muted">
              Course details
            </div>
            <Surface className="divide-y divide-[#F0EEEB]">
              <DetailRow label="Provider" value={course.provider} />
              <DetailRow label="Duration" value={course.mins} />
              <DetailRow label="Renewal" value={course.renewalLabel} />
              {assignment?.source === "manual" && assignment.assignedBy && (
                <DetailRow
                  label="Assigned by"
                  value={`${assignment.assignedBy} · ${assignment.assignedAt}`}
                />
              )}
            </Surface>
          </div>
        </FadeIn>
      </PageBody>
    </>
  )
}

function StepNum({
  n,
  active,
  done,
  muted,
}: {
  n: number
  active?: boolean
  done?: boolean
  muted?: boolean
}) {
  return (
    <span
      className={cn(
        "flex size-[26px] shrink-0 items-center justify-center rounded-full text-[12.5px] font-bold",
        done || active
          ? "bg-nv-blue text-white"
          : muted
            ? "bg-[#EDEBE7] text-nv-muted"
            : "bg-[#EDEBE7] text-nv-muted"
      )}
    >
      {n}
    </span>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 text-sm">
      <span className="text-nv-muted">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}
