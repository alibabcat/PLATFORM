"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-bl from-primary/10 to-secondary/10">
      <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl text-white">🎓</span>
          </div>
          <h1 className="text-2xl font-bold text-text">پلتفرم دانشجویی</h1>
          <p className="text-text-light mt-2">وارد حساب کاربری خود شوید</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-1">
              ایمیل
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              placeholder="ali@university.ac.ir"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1">
              رمز عبور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              <span className="text-text-light">مرا به خاطر بسپار</span>
            </label>
            <a href="#" className="text-primary hover:underline">
              فراموشی رمز عبور
            </a>
          </div>
          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
          >
            ورود
          </button>
        </form>
        <p className="text-center text-sm text-text-light mt-6">
          حساب کاربری ندارید؟{" "}
          <Link href="/register" className="text-primary hover:underline">
            ثبت‌نام
          </Link>
        </p>
      </div>
    </div>
  );
}
