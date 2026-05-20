export interface Schedule {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  location?: string;
  description?: string;
  tag: 'work' | 'personal' | 'social' | 'custom';
  isAllDay: boolean;
  repeatRule?: string;
  reminder?: string;
  date: string;
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  completed: boolean;
  linkedScheduleId?: string;
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isPro: boolean;
}

export interface Settings {
  showLunar: boolean;
  reminderEnabled: boolean;
  timezone: string;
  language: string;
}

export interface Holiday {
  date: string;
  name: string;
  type: 'holiday' | 'solarterm';
}

export type CalendarView = 'month' | 'week' | 'day' | 'agenda';
