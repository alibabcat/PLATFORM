"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { href: "/dashboard", label: "داشبورد", icon: "🏠" },
  { href: "/courses", label: "دروس من", icon: "📚" },
  { href: "/assignments", label: "تکالیف", icon: "📝" },
  { href: "/grades", label: "نمرات", icon: "📊" },
  { href: "/schedule", label: "برنامه هفتگی", icon: "📅" },
  { href: "/profile", label: "پروفایل", icon: "👤" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-card border-l border-border min-h-screen fixed right-0 top-0 flex flex-col shadow-sm">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-bold text-primary">پلتفرم دانشجویی</h1>
        <p className="text-sm text-text-light mt-1">سامانه آموزشی</p>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "text-text hover:bg-gray-100"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="p-4 border-t border-border">
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-danger hover:bg-red-50 transition-colors"
        >
          <span>🚪</span>
          <span>خروج</span>
        </Link>
      </div>
    </aside>
  );
}
