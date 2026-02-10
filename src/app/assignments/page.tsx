"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { assignments } from "@/lib/mock-data";

export default function AssignmentsPage() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all" ? assignments : assignments.filter((a) => a.status === filter);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">تکالیف</h2>
          <div className="flex gap-2">
            {[
              { key: "all", label: "همه" },
              { key: "pending", label: "در انتظار" },
              { key: "submitted", label: "ارسال شده" },
              { key: "graded", label: "نمره‌دهی شده" },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  filter === f.key
                    ? "bg-primary text-white"
                    : "bg-card border border-border text-text hover:bg-gray-50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-border">
              <tr>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  عنوان
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  درس
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  مهلت تحویل
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  وضعیت
                </th>
                <th className="text-right px-6 py-3 text-sm font-medium text-text-light">
                  نمره
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((assignment) => (
                <tr
                  key={assignment.id}
                  className="border-b border-border last:border-0 hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium">{assignment.title}</p>
                    <p className="text-xs text-text-light mt-1">
                      {assignment.description}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-light">
                    {assignment.courseName}
                  </td>
                  <td className="px-6 py-4 text-sm text-text-light">
                    {assignment.dueDate}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={assignment.status} />
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {assignment.grade !== undefined ? (
                      <span className="font-medium">
                        {assignment.grade}/{assignment.maxGrade}
                      </span>
                    ) : (
                      <span className="text-text-light">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-text-light">
              تکلیفی یافت نشد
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
