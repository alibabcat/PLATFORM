"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Link from "next/link";
import { courses } from "@/lib/mock-data";

export default function CoursesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">دروس من</h2>
          <div className="flex gap-2">
            <select className="px-3 py-2 rounded-lg border border-border text-sm">
              <option value="">همه دسته‌ها</option>
              <option value="تخصصی">تخصصی</option>
              <option value="پایه">پایه</option>
              <option value="عمومی">عمومی</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="bg-card rounded-xl border border-border p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  {course.category}
                </span>
                <span className="text-xs text-text-light">
                  {course.credits} واحد
                </span>
              </div>
              <h3 className="font-semibold text-lg mb-1">{course.title}</h3>
              <p className="text-sm text-text-light mb-2">
                {course.instructor}
              </p>
              <p className="text-xs text-text-light mb-4">{course.schedule}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary rounded-full h-2 transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <span className="text-xs text-text-light">
                  {course.progress}%
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
