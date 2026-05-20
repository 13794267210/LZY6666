'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store';
import { X, Calendar } from 'lucide-react';
import { getPriorityColor } from '@/lib/utils';
import type { Task } from '@/types';

export default function EditTaskModal() {
  const { showEditTaskModal, toggleEditTaskModal, editingTask, updateTask, addTask } = useAppStore();
  const [form, setForm] = useState<Pick<Task, 'title' | 'dueDate' | 'priority' | 'notes'>>({
    title: '',
    dueDate: '',
    priority: 'medium',
    notes: '',
  });

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        dueDate: editingTask.dueDate,
        priority: editingTask.priority,
        notes: editingTask.notes || '',
      });
    } else {
      setForm({
        title: '',
        dueDate: new Date().toISOString().slice(0, 16),
        priority: 'medium',
        notes: '',
      });
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      updateTask(editingTask.id, form);
    } else {
      addTask({ ...form, completed: false });
    }
    toggleEditTaskModal();
  };

  if (!showEditTaskModal) return null;

  const priorityOptions = [
    { value: 'urgent', label: '紧急' },
    { value: 'high', label: '高' },
    { value: 'medium', label: '中' },
    { value: 'low', label: '低' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50">
      <div className="w-full max-w-md bg-white rounded-t-3xl animate-in slide-in-from-bottom">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {editingTask ? '编辑任务详情' : '新建任务'}
            </h2>
            {editingTask && (
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-gray-500">设置您的截止日期并关联相关日历事件。</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {editingTask && (
              <span className="px-2 py-1 bg-rose-100 text-rose-700 text-xs font-medium rounded-full">
                重要
              </span>
            )}
            <button
              onClick={() => toggleEditTaskModal()}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <input
              type="text"
              placeholder="准备季度回顾演示文稿"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">截止日期</label>
              <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-gray-200">
                <Calendar className="w-5 h-5 text-cyan-500" />
                <input
                  type="datetime-local"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                  className="bg-transparent outline-none flex-1 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">优先级</label>
              <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-gray-200">
                <div className="flex items-center gap-2 flex-1">
                  <div className={`w-3 h-3 rounded-full ${getPriorityColor(form.priority)}`} />
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value as Task['priority'] })}
                    className="bg-transparent outline-none text-sm flex-1"
                  >
                    {priorityOptions.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-2">关联至日历事件</label>
            <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-100 rounded-lg">
                  <Calendar className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">季度部门全体会议</div>
                  <div className="text-xs text-gray-500">下午 2:00 - 4:00 • 3号会议室</div>
                </div>
              </div>
              <button type="button" className="text-cyan-500 text-sm font-medium">
                更换
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-2">备注</label>
            <textarea
              placeholder="添加更详细的备注说明..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none"
            />
          </div>
          
          <div className="space-y-3 pt-4">
            <button
              type="submit"
              className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-white font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 transition-all"
            >
              {editingTask ? '保存更新' : '创建任务'}
            </button>
            <button
              type="button"
              onClick={() => toggleEditTaskModal()}
              className="w-full px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
