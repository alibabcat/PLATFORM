"use client";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 mr-64">
        <Header />
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
