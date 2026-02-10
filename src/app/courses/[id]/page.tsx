"use client";

import { use } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import Link from "next/link";
import { courses, assignments } from "@/lib/mock-data";

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const course = courses.find((c) => c.id === id);
  const courseAssignments = assignments.filter((a) => a.courseId === id);

  if (!course) {
    return (
      <DashboardLayout>
        <div className="text-center py-20">
          <p className="text-xl text-text-light">درس مورد نظر یافت نشد</p>
          <Link href="/courses" className="text-primary hover:underline mt-4 inline-block">
            بازگشت به دروس
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm text-text-light">
          <Link href="/courses" className="hover:text-primary">
            دروس من
          </Link>
          <span>/</span>
          <span>{course.title}</span>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  {course.category}
                </span>
                <span className="text-xs text-text-light">
                  {course.credits} واحد
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-2">{course.title}</h2>
              <p className="text-text-light mb-1">{course.instructor}</p>
              <p className="text-sm text-text-light">{course.schedule}</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full border-4 border-primary flex items-center justify-center">
                <span className="text-xl font-bold text-primary">
                  {course.progress}%
                </span>
              </div>
              <p className="text-xs text-text-light mt-1">پیشرفت</p>
            </div>
          </div>
          <p className="mt-4 text-text-light leading-relaxed">
            {course.description}
          </p>
        </div>

        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold text-lg mb-4">تکالیف این درس</h3>
          {courseAssignments.length === 0 ? (
            <p className="text-text-light text-center py-8">
              تکلیفی برای این درس ثبت نشده است
            </p>
          ) : (
            <div className="space-y-3">
              {courseAssignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border"
                >
                  <div>
                    <p className="font-medium">{assignment.title}</p>
                    <p className="text-sm text-text-light mt-1">
                      {assignment.description}
                    </p>
                    <p className="text-xs text-text-light mt-1">
                      مهلت: {assignment.dueDate}
                    </p>
                  </div>
                  <div className="text-left">
                    <StatusBadge status={assignment.status} />
                    {assignment.grade !== undefined && (
                      <p className="text-sm font-medium mt-1">
                        {assignment.grade}/{assignment.maxGrade}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    submitted: "bg-blue-100 text-blue-700",
    graded: "bg-green-100 text-green-700",
  };
  const labels: Record<string, string> = {
    pending: "در انتظار",
    submitted: "ارسال شده",
    graded: "نمره‌دهی شده",
  };
  return (
    <span className={`text-xs px-2 py-1 rounded-full ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}
