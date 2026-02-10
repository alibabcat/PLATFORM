"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { grades } from "@/lib/mock-data";

export default function GradesPage() {
  const totalCredits = grades.reduce((sum, g) => sum + g.credits, 0);
  const gpa =
    grades.reduce((sum, g) => sum + g.total * g.credits, 0) / totalCredits;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">نمرات</h2>

        {/* GPA Card */}
        <div className="bg-gradient-to-l from-primary to-primary-dark rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">معدل کل ترم</p>
              <p className="text-4xl font-bold mt-1">{gpa.toFixed(2)}</p>
              <p className="text-white/60 text-sm mt-1">
                از مجموع {totalCredits} واحد
              </p>
            </div>
            <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-bold">{totalCredits}</p>
                <p className="text-xs text-white/70">واحد</p>
              </div>
            </div>
          </div>
        </div>

        {/* Grades Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-border">
              <tr>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  درس
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  واحد
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  میان‌ترم
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  پایان‌ترم
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  تکالیف
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  نمره نهایی
                </th>
              </tr>
            </thead>
            <tbody>
              {grades.map((grade) => (
                <tr
                  key={grade.courseId}
                  className="border-b border-border last:border-0 hover:bg-gray-50"
                >
                  <td className="px-6 py-4 font-medium">{grade.courseName}</td>
                  <td className="px-6 py-4 text-sm text-text-light">
                    {grade.credits}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {grade.midterm ?? "-"}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {grade.final ?? "-"}
                  </td>
                  <td className="px-6 py-4 text-sm">{grade.assignments}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`font-bold ${
                        grade.total >= 17
                          ? "text-success"
                          : grade.total >= 14
                          ? "text-accent"
                          : "text-danger"
                      }`}
                    >
                      {grade.total}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
