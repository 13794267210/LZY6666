'use client';

import { useRouter } from 'next/navigation';
import { Calendar as CalendarIcon, Search, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useAppStore } from '@/store';
import MonthView from '@/components/Calendar/MonthView';
import ScheduleCard from '@/components/Schedule/ScheduleCard';
import NewScheduleModal from '@/components/Schedule/NewScheduleModal';
import BottomNav from '@/components/Layout/BottomNav';
import { getSchedulesByDate } from '@/mock/schedules';
import { mockHolidays } from '@/mock/holidays';
import type { CalendarView } from '@/types';

export default function CalendarPage() {
  const router = useRouter();
  const { currentMonth, currentView, setCurrentView, setCurrentMonth, selectedDate, toggleNewScheduleModal } = useAppStore();

  const views: { key: CalendarView; label: string }[] = [
    { key: 'month', label: '月' },
    { key: 'week', label: '周' },
    { key: 'day', label: '日' },
    { key: 'agenda', label: '日程' },
  ];

  const holidays = mockHolidays.filter(h => 
    h.date.startsWith(`${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`)
  );

  const schedules = getSchedulesByDate(selectedDate);

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleToday = () => {
    setCurrentMonth(new Date());
  };

  const formatSelectedDate = () => {
    const date = new Date(selectedDate);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-0">
      <div className="bg-white border-b border-gray-100 px-4 py-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                <CalendarIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Search className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={handleToday}
                className="px-4 py-2 bg-cyan-500 text-white text-sm font-semibold rounded-xl hover:bg-cyan-600 transition-colors"
              >
                今天
              </button>
            </div>
          </div>

          <div className="flex bg-gray-100 rounded-xl p-1">
            {views.map((view) => (
              <button
                key={view.key}
                onClick={() => setCurrentView(view.key)}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  currentView === view.key
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>

          {holidays.length > 0 && (
            <div className="flex items-center gap-2 mt-4">
              {holidays.map((holiday, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    holiday.type === 'holiday'
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-cyan-100 text-cyan-700'
                  }`}
                >
                  {holiday.name}
                </span>
              ))}
              <div className="flex-1" />
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrevMonth}
                  className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-md mx-auto">
        <MonthView />

        {schedules.length > 0 && (
          <div className="px-4 mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-500 rounded-full" />
                {formatSelectedDate()}日程
              </h2>
              <button
                onClick={() => router.push(`/calendar/${selectedDate}`)}
                className="text-cyan-600 text-sm font-medium hover:text-cyan-700"
              >
                查看全部
              </button>
            </div>
            <div className="space-y-3">
              {schedules.map((schedule) => (
                <ScheduleCard key={schedule.id} schedule={schedule} />
              ))}
            </div>
          </div>
        )}
      </div>

      <button
        onClick={toggleNewScheduleModal}
        className="fixed bottom-28 right-6 w-14 h-14 bg-gradient-to-r from-cyan-400 to-cyan-500 text-white rounded-full shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 flex items-center justify-center transition-all active:scale-95 md:bottom-6"
      >
        <Plus className="w-7 h-7" />
      </button>

      <BottomNav />
      <NewScheduleModal />
    </div>
  );
}
