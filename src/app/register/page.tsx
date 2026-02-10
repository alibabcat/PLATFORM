"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    studentId: "",
    email: "",
    department: "",
    password: "",
    confirmPassword: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/dashboard");
  }

  function updateField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-bl from-primary/10 to-secondary/10 py-8">
      <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl text-white">🎓</span>
          </div>
          <h1 className="text-2xl font-bold text-text">ثبت‌نام</h1>
          <p className="text-text-light mt-2">حساب کاربری جدید بسازید</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-1">
              نام و نام خانوادگی
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              placeholder="علی احمدی"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1">
              شماره دانشجویی
            </label>
            <input
              type="text"
              value={form.studentId}
              onChange={(e) => updateField("studentId", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              placeholder="98101234"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1">
              ایمیل دانشگاهی
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              placeholder="ali@university.ac.ir"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1">
              رشته تحصیلی
            </label>
            <select
              value={form.department}
              onChange={(e) => updateField("department", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
            >
              <option value="">انتخاب رشته...</option>
              <option value="ce">مهندسی کامپیوتر</option>
              <option value="ee">مهندسی برق</option>
              <option value="me">مهندسی مکانیک</option>
              <option value="civil">مهندسی عمران</option>
              <option value="math">ریاضی</option>
              <option value="physics">فیزیک</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1">
              رمز عبور
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => updateField("password", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1">
              تکرار رمز عبور
            </label>
            <input
              type="password"
              value={form.confirmPassword}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
          >
            ثبت‌نام
          </button>
        </form>
        <p className="text-center text-sm text-text-light mt-6">
          قبلا ثبت‌نام کرده‌اید؟{" "}
          <Link href="/login" className="text-primary hover:underline">
            ورود
          </Link>
        </p>
      </div>
    </div>
  );
}
