'use client';

import { useState } from 'react';
import { CheckSquare, SortAsc, Filter, Plus } from 'lucide-react';
import { useAppStore } from '@/store';
import TaskCard from '@/components/Task/TaskCard';
import EditTaskModal from '@/components/Task/EditTaskModal';
import BottomNav from '@/components/Layout/BottomNav';

export default function TasksPage() {
  const { tasks, toggleEditTaskModal } = useAppStore();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-0">
      <div className="bg-white border-b border-gray-100 px-4 py-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <CheckSquare className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">我的任务</h1>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <SortAsc className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            {[
              { key: 'all' as const, label: '全部', count: tasks.length },
              { key: 'active' as const, label: '进行中', count: activeCount },
              { key: 'completed' as const, label: '已完成', count: completedCount },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all ${
                  filter === f.key
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
                }`}
              >
                {f.label}
                <span className={`ml-1 ${filter === f.key ? 'text-cyan-100' : 'text-gray-400'}`}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CheckSquare className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">暂无任务</h3>
            <p className="text-gray-500 text-sm">点击下方按钮创建您的第一个任务</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() => toggleEditTaskModal()}
        className="fixed bottom-28 right-6 w-14 h-14 bg-gradient-to-r from-cyan-400 to-cyan-500 text-white rounded-full shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 flex items-center justify-center transition-all active:scale-95 md:bottom-6"
      >
        <Plus className="w-7 h-7" />
      </button>

      <BottomNav />
      <EditTaskModal />
    </div>
  );
}
