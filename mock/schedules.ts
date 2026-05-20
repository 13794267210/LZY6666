import { Schedule } from '@/types';

export const mockSchedules: Schedule[] = [
  {
    id: '1',
    title: '项目周会 - 季度复盘',
    startTime: '09:30',
    endTime: '11:00',
    location: '会议室 A',
    tag: 'work',
    isAllDay: false,
    date: '2024-06-06',
  },
  {
    id: '2',
    title: '端午聚餐 - 龙舟观礼',
    startTime: '18:30',
    endTime: '20:30',
    location: '江南春酒店',
    tag: 'personal',
    isAllDay: false,
    date: '2024-06-06',
  },
  {
    id: '3',
    title: '产品评审会议',
    startTime: '09:00',
    endTime: '10:30',
    location: '会议室',
    tag: 'work',
    isAllDay: false,
    date: '2024-06-10',
  },
  {
    id: '4',
    title: '健身房锻炼',
    startTime: '12:00',
    endTime: '13:00',
    location: '24h Fitness',
    tag: 'personal',
    isAllDay: false,
    date: '2024-06-10',
  },
  {
    id: '5',
    title: '与设计师咖啡',
    startTime: '15:30',
    endTime: '16:15',
    location: 'Starbucks',
    tag: 'social',
    isAllDay: false,
    date: '2024-06-10',
  },
];

export const getSchedulesByDate = (date: string): Schedule[] => {
  return mockSchedules.filter(s => s.date === date);
};
