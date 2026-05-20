'use client';

import { useState } from 'react';
import { useAppStore } from '@/store';
import { X, Clock, Calendar as CalendarIcon, Repeat, Bell } from 'lucide-react';

import type { Schedule } from '@/types';

export default function NewScheduleModal() {
  const { showNewScheduleModal, toggleNewScheduleModal, selectedDate, addSchedule } = useAppStore();
  const [form, setForm] = useState<Pick<Schedule, 'title' | 'startTime' | 'endTime' | 'location' | 'tag' | 'isAllDay'>>({
    title: '',
    startTime: '14:30',
    endTime: '15:30',
    location: '',
    tag: 'work',
    isAllDay: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addSchedule({
      ...form,
      date: selectedDate,
    });
    toggleNewScheduleModal();
  };

  if (!showNewScheduleModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50">
      <div className="w-full max-w-md bg-white rounded-t-3xl animate-in slide-in-from-bottom">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">新建日程</h2>
          <button
            onClick={toggleNewScheduleModal}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <input
              type="text"
              placeholder="例如：产品评审会议"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">开始时间</label>
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100">
                <Clock className="w-5 h-5 text-cyan-500" />
                <input
                  type="time"
                  value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                  className="bg-transparent outline-none flex-1"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">结束时间</label>
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100">
                <Clock className="w-5 h-5 text-gray-400" />
                <input
                  type="time"
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  className="bg-transparent outline-none flex-1"
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-orange-500" />
              <span className="text-gray-700">全天日程</span>
            </div>
            <button
              type="button"
              onClick={() => setForm({ ...form, isAllDay: !form.isAllDay })}
              className={`w-12 h-6 rounded-full transition-colors ${
                form.isAllDay ? 'bg-cyan-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                form.isAllDay ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>
          
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-2">
              <Repeat className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700">重复规则</span>
            </div>
            <span className="text-sm text-gray-400">每周</span>
          </div>
          
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700">提醒设置</span>
            </div>
            <span className="text-sm text-gray-400">15分钟前</span>
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-2">标签分类</label>
            <div className="flex gap-2">
              {[
                { value: 'work' as const, label: '工作', color: 'bg-cyan-100 text-cyan-700 border-cyan-300' },
                { value: 'personal' as const, label: '个人', color: 'bg-rose-100 text-rose-700 border-rose-300' },
                { value: 'social' as const, label: '社交', color: 'bg-violet-100 text-violet-700 border-violet-300' },
              ].map((tag) => (
                <button
                  key={tag.value}
                  type="button"
                  onClick={() => setForm({ ...form, tag: tag.value })}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                    form.tag === tag.value
                      ? tag.color + ' border-2'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {tag.label}
                </button>
              ))}
              <button
                type="button"
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:border-gray-300 transition-all"
              >
                +自定义
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4">
            <button
              type="button"
              onClick={toggleNewScheduleModal}
              className="px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-white font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 transition-all"
            >
              保存日程
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
