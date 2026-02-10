"use client";

import { useState } from "react";
import { currentUser, notifications } from "@/lib/mock-data";

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h2 className="text-lg font-semibold text-text">
          سلام، {currentUser.name}
        </h2>
        <p className="text-sm text-text-light">
          {currentUser.department} - ترم {currentUser.semester}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span className="text-xl">🔔</span>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -left-1 bg-danger text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          {showNotifications && (
            <div className="absolute left-0 top-full mt-2 w-80 bg-card rounded-xl shadow-lg border border-border z-50">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold">اعلان‌ها</h3>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-4 border-b border-border last:border-0 ${
                      !notif.read ? "bg-blue-50" : ""
                    }`}
                  >
                    <p className="font-medium text-sm">{notif.title}</p>
                    <p className="text-xs text-text-light mt-1">
                      {notif.message}
                    </p>
                    <p className="text-xs text-text-light mt-2">{notif.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
          {currentUser.name.charAt(0)}
        </div>
      </div>
    </header>
  );
}
