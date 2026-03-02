import { Key } from "react";

export type Role = 'STUDENT' | 'TEACHER';
export type ContentCategory = '10th' | '11th' | '12th' | 'JEE' | 'NEET' | 'MHTCET';

export interface User {
  _id: string;
  category: string;
  // classLevel: string;
  id: string;
  name: string;
  email: string;
  role: Role;
  grade?: string;
  targetExam?: string;
  phone?: string;
  avatar?: string;
}

export interface Lecture {
  // _id: string;
  _id: Key | null | undefined;
  classLevel: any;
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  notesUrl?: string;
  subject: string;
  category: ContentCategory;
  teacherName: string;
  createdAt: string;
}

export interface Test {
  id: string;
  title: string;
  subject: string;
  category: ContentCategory;
  duration: string;
  totalQuestions: number;
  testUrl: string;
}

export interface GurukulNotification {
  _id: Key | null | undefined;
  id: string;
  title: string;
  message: string;
  type: 'HOLIDAY' | 'TIMING' | 'GENERAL';
  createdAt: string;
  teacherName: string;
  category?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
