export interface User {
  id: string;
  name: string;
  email: string;
  studentId: string;
  avatar?: string;
  department: string;
  semester: number;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  credits: number;
  schedule: string;
  description: string;
  progress: number;
  category: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  courseName: string;
  title: string;
  dueDate: string;
  status: "pending" | "submitted" | "graded";
  grade?: number;
  maxGrade: number;
  description: string;
}

export interface Grade {
  courseId: string;
  courseName: string;
  midterm?: number;
  final?: number;
  assignments: number;
  total: number;
  credits: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: "info" | "warning" | "success";
}
