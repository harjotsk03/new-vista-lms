"use client"

import { TopBar } from "@/components/layout/shell"
import { FadeIn } from "@/components/shared/motion"
import { PageBody, PageHeader, Surface } from "@/components/shared/ui-blocks"
import { useAppStore } from "@/lib/store"

export default function AdminCoursesPage() {
  const courses = useAppStore((s) => s.courses)
  const assignments = useAppStore((s) => s.assignments)

  return (
    <>
      <TopBar title="Courses" />
      <PageBody>
        <FadeIn>
          <PageHeader
            title="Courses"
            description={`${courses.length} courses in the training catalogue.`}
          />
          <Surface>
            <div className="grid grid-cols-[1.6fr_1.1fr_1fr_80px_70px] gap-3 border-b border-nv-border bg-nv-canvas/60 px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-nv-muted">
              <span>Course</span>
              <span>Provider</span>
              <span>Renewal</span>
              <span>Assigned</span>
              <span>Length</span>
            </div>
            {courses.map((c, i) => {
              const assigned = new Set(
                assignments.filter((a) => a.courseId === c.id).map((a) => a.memberId)
              ).size
              return (
                <div
                  key={c.id}
                  className={`grid grid-cols-[1.6fr_1.1fr_1fr_80px_70px] items-center gap-3 px-4 py-3.5 ${
                    i < courses.length - 1 ? "border-b border-[#F0EEEB]" : ""
                  }`}
                >
                  <span className="text-sm font-semibold leading-snug">{c.name}</span>
                  <span className="text-[13px] text-nv-body">{c.provider}</span>
                  <span className="text-[13px] text-nv-muted">{c.renewalLabel}</span>
                  <span className="text-[13px] font-semibold">{assigned}</span>
                  <span className="text-[13px] text-nv-muted">{c.mins} min</span>
                </div>
              )
            })}
          </Surface>
        </FadeIn>
      </PageBody>
    </>
  )
}
