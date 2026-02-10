"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { courses } from "@/lib/mock-data";

const days = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه"];
const timeSlots = ["۸:۰۰", "۱۰:۰۰", "۱۲:۰۰", "۱۳:۰۰", "۱۴:۰۰"];

interface ScheduleEntry {
  course: string;
  instructor: string;
  time: string;
}

const scheduleMap: Record<string, ScheduleEntry[]> = {
  "شنبه": [
    { course: "برنامه‌نویسی پیشرفته", instructor: "دکتر محمدی", time: "۱۰:۰۰-۱۱:۳۰" },
    { course: "شبکه‌های کامپیوتری", instructor: "دکتر رضایی", time: "۱۴:۰۰-۱۵:۳۰" },
  ],
  "یکشنبه": [
    { course: "ریاضی مهندسی", instructor: "دکتر کریمی", time: "۱۰:۰۰-۱۱:۳۰" },
    { course: "پایگاه داده", instructor: "دکتر حسینی", time: "۱۳:۰۰-۱۴:۳۰" },
  ],
  "دوشنبه": [
    { course: "هوش مصنوعی", instructor: "دکتر نوری", time: "۸:۰۰-۹:۳۰" },
    { course: "برنامه‌نویسی پیشرفته", instructor: "دکتر محمدی", time: "۱۰:۰۰-۱۱:۳۰" },
    { course: "شبکه‌های کامپیوتری", instructor: "دکتر رضایی", time: "۱۴:۰۰-۱۵:۳۰" },
  ],
  "سه‌شنبه": [
    { course: "ریاضی مهندسی", instructor: "دکتر کریمی", time: "۱۰:۰۰-۱۱:۳۰" },
    { course: "پایگاه داده", instructor: "دکتر حسینی", time: "۱۳:۰۰-۱۴:۳۰" },
  ],
  "چهارشنبه": [
    { course: "هوش مصنوعی", instructor: "دکتر نوری", time: "۸:۰۰-۹:۳۰" },
    { course: "زبان تخصصی", instructor: "استاد عباسی", time: "۱۰:۰۰-۱۲:۰۰" },
  ],
};

const colors = [
  "bg-primary/10 border-primary/30 text-primary-dark",
  "bg-secondary/10 border-secondary/30 text-blue-800",
  "bg-accent/10 border-accent/30 text-amber-800",
  "bg-success/10 border-success/30 text-green-800",
  "bg-purple-100 border-purple-300 text-purple-800",
  "bg-pink-100 border-pink-300 text-pink-800",
];

function getCourseColor(courseName: string): string {
  const idx = courses.findIndex((c) => c.title === courseName);
  return colors[idx % colors.length];
}

export default function SchedulePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">برنامه هفتگی</h2>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="grid grid-cols-6 border-b border-border">
            <div className="p-4 bg-gray-50 border-l border-border"></div>
            {days.map((day) => (
              <div
                key={day}
                className="p-4 bg-gray-50 border-l border-border last:border-0 text-center font-medium"
              >
                {day}
              </div>
            ))}
          </div>

          {timeSlots.map((time) => (
            <div key={time} className="grid grid-cols-6 border-b border-border last:border-0 min-h-[100px]">
              <div className="p-4 bg-gray-50 border-l border-border text-sm text-text-light flex items-center justify-center">
                {time}
              </div>
              {days.map((day) => {
                const entries = (scheduleMap[day] || []).filter((e) =>
                  e.time.startsWith(time)
                );
                return (
                  <div key={day} className="p-2 border-l border-border last:border-0">
                    {entries.map((entry, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-lg border text-xs ${getCourseColor(entry.course)}`}
                      >
                        <p className="font-medium">{entry.course}</p>
                        <p className="mt-1 opacity-70">{entry.instructor}</p>
                        <p className="mt-0.5 opacity-60">{entry.time}</p>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
