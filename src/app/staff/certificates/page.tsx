"use client"

import { useMemo } from "react"
import Link from "next/link"
import { FileText } from "lucide-react"
import { TopBar } from "@/components/layout/shell"
import { FadeIn, StaggerIn } from "@/components/shared/motion"
import { PageBody, PageHeader, Surface } from "@/components/shared/ui-blocks"
import { STAFF_ID } from "@/lib/data/seed"
import { formatExpiryLabel } from "@/lib/status"
import { useAppStore } from "@/lib/store"

export default function StaffCertificatesPage() {
  const courses = useAppStore((s) => s.courses)
  const allAssignments = useAppStore((s) => s.assignments)
  const certs = useMemo(
    () =>
      allAssignments.filter(
        (a) =>
          a.memberId === STAFF_ID && a.certificateName && a.status !== "not_started"
      ),
    [allAssignments]
  )

  return (
    <>
      <TopBar title="My certificates" />
      <PageBody>
        <FadeIn>
          <PageHeader
            title="My certificates"
            description={`${certs.length} certificate${certs.length !== 1 ? "s" : ""} on file. Download or view any time.`}
          />
        </FadeIn>
        <StaggerIn className="grid grid-cols-3 gap-3.5">
          {certs.map((a) => {
            const course = courses.find((c) => c.id === a.courseId)
            if (!course) return null
            return (
              <Link key={a.id} href={`/staff/courses/${course.id}`} data-stagger>
                <Surface className="flex h-full flex-col gap-2.5 p-3.5 transition hover:border-nv-blue/40 hover:shadow-sm">
                  <div className="flex h-20 items-center justify-center rounded-md border border-[#DCE6F0] bg-[#F4F7FA]">
                    <div className="flex flex-col items-center gap-1">
                      <FileText className="size-5 text-[#7C93AC]" />
                      <span className="font-mono text-[9.5px] font-semibold text-[#7C93AC]">
                        PDF
                      </span>
                    </div>
                  </div>
                  <div className="text-[13px] font-semibold leading-snug">{course.short}</div>
                  <div className="text-[11.5px] font-medium text-nv-green-text">
                    {formatExpiryLabel(a.status, a.expiresAt)}
                  </div>
                  <div className="truncate text-[11px] text-nv-muted">
                    {a.certificateName}
                  </div>
                </Surface>
              </Link>
            )
          })}
        </StaggerIn>
      </PageBody>
    </>
  )
}
