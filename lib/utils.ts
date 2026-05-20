import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getTagColor = (tag: string) => {
  switch (tag) {
    case 'work':
      return 'bg-cyan-100 text-cyan-700 border-cyan-200';
    case 'personal':
      return 'bg-rose-100 text-rose-700 border-rose-200';
    case 'social':
      return 'bg-violet-100 text-violet-700 border-violet-200';
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const getTagBorderColor = (tag: string) => {
  switch (tag) {
    case 'work':
      return 'border-l-cyan-400 bg-cyan-50';
    case 'personal':
      return 'border-l-rose-400 bg-rose-50';
    case 'social':
      return 'border-l-violet-400 bg-violet-50';
    default:
      return 'border-l-gray-400 bg-gray-50';
  }
};

export const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'urgent':
      return 'bg-red-500';
    case 'high':
      return 'bg-orange-500';
    case 'medium':
      return 'bg-yellow-500';
    case 'low':
      return 'bg-green-500';
    default:
      return 'bg-gray-500';
  }
};

export const formatDate = (date: Date) => {
  return date.toISOString().split('T')[0];
};

export const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate();
};

export const getFirstDayOfMonth = (year: number, month: number) => {
  return new Date(year, month, 1).getDay();
};
