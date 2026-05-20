import { Task } from '@/types';

export const mockTasks: Task[] = [
  {
    id: '1',
    title: '准备季度回顾演示文稿',
    dueDate: '2024-06-10T14:00:00',
    priority: 'urgent',
    completed: false,
    linkedScheduleId: '3',
    notes: '添加更详细的备注说明...',
  },
  {
    id: '2',
    title: '完成设计稿评审',
    dueDate: '2024-06-11T10:00:00',
    priority: 'high',
    completed: false,
  },
  {
    id: '3',
    title: '更新项目文档',
    dueDate: '2024-06-12T17:00:00',
    priority: 'medium',
    completed: true,
  },
  {
    id: '4',
    title: '预约牙医',
    dueDate: '2024-06-15T09:00:00',
    priority: 'low',
    completed: false,
  },
];
