"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { currentUser } from "@/lib/mock-data";
import { grades } from "@/lib/mock-data";

export default function ProfilePage() {
  const totalCredits = grades.reduce((sum, g) => sum + g.credits, 0);
  const gpa =
    grades.reduce((sum, g) => sum + g.total * g.credits, 0) / totalCredits;

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        <h2 className="text-2xl font-bold">پروفایل</h2>

        {/* Profile Header */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-bold">{currentUser.name}</h3>
              <p className="text-text-light mt-1">{currentUser.department}</p>
              <p className="text-sm text-text-light mt-1">
                شماره دانشجویی: {currentUser.studentId}
              </p>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoCard label="ایمیل" value={currentUser.email} />
          <InfoCard label="رشته تحصیلی" value={currentUser.department} />
          <InfoCard label="ترم" value={`ترم ${currentUser.semester}`} />
          <InfoCard label="شماره دانشجویی" value={currentUser.studentId} />
          <InfoCard label="معدل فعلی" value={gpa.toFixed(2)} />
          <InfoCard label="واحدهای ترم جاری" value={`${totalCredits} واحد`} />
        </div>

        {/* Edit Form */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold text-lg mb-4">ویرایش اطلاعات</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-1">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  defaultValue={currentUser.name}
                  className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-1">
                  ایمیل
                </label>
                <input
                  type="email"
                  defaultValue={currentUser.email}
                  className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-1">
                رمز عبور جدید
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              />
            </div>
            <button
              type="button"
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              ذخیره تغییرات
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <p className="text-sm text-text-light">{label}</p>
      <p className="font-medium mt-1">{value}</p>
    </div>
  );
}
