import { create } from 'zustand';
import { Schedule, Task, Settings, CalendarView } from '@/types';
import { mockSchedules } from '@/mock/schedules';
import { mockTasks } from '@/mock/tasks';

interface AppState {
  schedules: Schedule[];
  tasks: Task[];
  settings: Settings;
  selectedDate: string;
  currentView: CalendarView;
  currentMonth: Date;
  isLoggedIn: boolean;
  showNewScheduleModal: boolean;
  showEditTaskModal: boolean;
  editingTask: Task | null;
  
  addSchedule: (schedule: Omit<Schedule, 'id'>) => void;
  updateSchedule: (id: string, schedule: Partial<Schedule>) => void;
  deleteSchedule: (id: string) => void;
  
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  
  updateSettings: (settings: Partial<Settings>) => void;
  
  setSelectedDate: (date: string) => void;
  setCurrentView: (view: CalendarView) => void;
  setCurrentMonth: (date: Date) => void;
  login: () => void;
  guestMode: () => void;
  
  toggleNewScheduleModal: () => void;
  toggleEditTaskModal: (task?: Task) => void;
}

export const useAppStore = create<AppState>((set) => ({
  schedules: mockSchedules,
  tasks: mockTasks,
  settings: {
    showLunar: true,
    reminderEnabled: true,
    timezone: 'Asia/Shanghai',
    language: 'zh-CN',
  },
  selectedDate: '2024-06-06',
  currentView: 'month',
  currentMonth: new Date(2024, 5),
  isLoggedIn: false,
  showNewScheduleModal: false,
  showEditTaskModal: false,
  editingTask: null,
  
  addSchedule: (schedule) => set((state) => ({
    schedules: [...state.schedules, { ...schedule, id: Date.now().toString() }],
  })),
  
  updateSchedule: (id, schedule) => set((state) => ({
    schedules: state.schedules.map(s => s.id === id ? { ...s, ...schedule } : s),
  })),
  
  deleteSchedule: (id) => set((state) => ({
    schedules: state.schedules.filter(s => s.id !== id),
  })),
  
  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, { ...task, id: Date.now().toString() }],
  })),
  
  updateTask: (id, task) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, ...task } : t),
  })),
  
  toggleTask: (id) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t),
  })),
  
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(t => t.id !== id),
  })),
  
  updateSettings: (settings) => set((state) => ({
    settings: { ...state.settings, ...settings },
  })),
  
  setSelectedDate: (date) => set({ selectedDate: date }),
  setCurrentView: (view) => set({ currentView: view }),
  setCurrentMonth: (date) => set({ currentMonth: date }),
  login: () => set({ isLoggedIn: true }),
  guestMode: () => set({ isLoggedIn: true }),
  
  toggleNewScheduleModal: () => set((state) => ({
    showNewScheduleModal: !state.showNewScheduleModal,
  })),
  
  toggleEditTaskModal: (task) => set((state) => ({
    showEditTaskModal: !state.showEditTaskModal,
    editingTask: task || null,
  })),
}));
