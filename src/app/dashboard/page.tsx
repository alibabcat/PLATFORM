"use client";

import DashboardLayout from "@/components/DashboardLayout";
import Link from "next/link";
import { courses, assignments, notifications, grades } from "@/lib/mock-data";

export default function DashboardPage() {
  const pendingAssignments = assignments.filter((a) => a.status === "pending");
  const unreadNotifications = notifications.filter((n) => !n.read);
  const totalCredits = grades.reduce((sum, g) => sum + g.credits, 0);
  const gpa =
    grades.reduce((sum, g) => sum + g.total * g.credits, 0) / totalCredits;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="تعداد دروس"
            value={courses.length.toString()}
            subtitle="ترم جاری"
            color="bg-primary"
          />
          <StatCard
            title="تکالیف در انتظار"
            value={pendingAssignments.length.toString()}
            subtitle="نیاز به تحویل"
            color="bg-accent"
          />
          <StatCard
            title="معدل فعلی"
            value={gpa.toFixed(2)}
            subtitle={`از ${totalCredits} واحد`}
            color="bg-success"
          />
          <StatCard
            title="اعلان‌های جدید"
            value={unreadNotifications.length.toString()}
            subtitle="خوانده نشده"
            color="bg-secondary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Courses */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">دروس من</h3>
              <Link
                href="/courses"
                className="text-sm text-primary hover:underline"
              >
                مشاهده همه
              </Link>
            </div>
            <div className="space-y-3">
              {courses.slice(0, 4).map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.id}`}
                  className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{course.title}</span>
                    <span className="text-xs text-text-light">
                      {course.credits} واحد
                    </span>
                  </div>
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

          {/* Upcoming Assignments */}
          <div className="bg-card rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">تکالیف پیش‌رو</h3>
              <Link
                href="/assignments"
                className="text-sm text-primary hover:underline"
              >
                مشاهده همه
              </Link>
            </div>
            <div className="space-y-3">
              {pendingAssignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="p-3 rounded-lg border border-border"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{assignment.title}</span>
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
                      در انتظار
                    </span>
                  </div>
                  <p className="text-sm text-text-light">
                    {assignment.courseName}
                  </p>
                  <p className="text-xs text-text-light mt-1">
                    مهلت: {assignment.dueDate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold text-lg mb-4">آخرین اعلان‌ها</h3>
          <div className="space-y-3">
            {notifications.slice(0, 3).map((notif) => (
              <div
                key={notif.id}
                className={`flex items-start gap-3 p-3 rounded-lg ${
                  !notif.read ? "bg-blue-50" : "hover:bg-gray-50"
                }`}
              >
                <span className="text-lg mt-0.5">
                  {notif.type === "info"
                    ? "ℹ️"
                    : notif.type === "success"
                    ? "✅"
                    : "⚠️"}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-sm">{notif.title}</p>
                  <p className="text-xs text-text-light mt-1">
                    {notif.message}
                  </p>
                </div>
                <span className="text-xs text-text-light">{notif.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  color,
}: {
  title: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
          <span className="text-white font-bold text-lg">{value}</span>
        </div>
        <div>
          <p className="text-sm text-text-light">{title}</p>
          <p className="text-xs text-text-light mt-0.5">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
