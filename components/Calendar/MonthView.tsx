'use client';

import { useAppStore } from '@/store';
import { getDaysInMonth, getFirstDayOfMonth, formatDate } from '@/lib/utils';
import { mockHolidays } from '@/mock/holidays';
import { getSchedulesByDate } from '@/mock/schedules';
import { useRouter } from 'next/navigation';

export default function MonthView() {
  const router = useRouter();
  const { currentMonth, selectedDate, setSelectedDate } = useAppStore();
  
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    days.push({ day: i, date: dateStr });
  }

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  return (
    <div className="px-4">
      <div className="grid grid-cols-7 mb-2">
        {weekDays.map((day, i) => (
          <div
            key={day}
            className={`text-center text-sm font-medium py-2 ${
              i === 0 ? 'text-red-500' : i === 6 ? 'text-red-500' : 'text-gray-500'
            }`}
          >
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((item, idx) => {
          if (!item) {
            return <div key={`empty-${idx}`} className="aspect-square" />;
          }
          
          const { day, date } = item;
          const isSelected = date === selectedDate;
          const isToday = date === formatDate(new Date());
          const holiday = mockHolidays.find(h => h.date === date);
          const schedules = getSchedulesByDate(date);
          const isWeekend = idx % 7 === 0 || idx % 7 === 6;
          
          return (
            <button
              key={date}
              onClick={() => {
                setSelectedDate(date);
                router.push(`/calendar/${date}`);
              }}
              className={`aspect-square flex flex-col items-center justify-center rounded-lg transition-all relative ${
                isSelected
                  ? 'bg-cyan-500 text-white'
                  : 'hover:bg-gray-100'
              }`}
            >
              <span className={`text-sm font-medium ${
                isSelected ? '' : isWeekend ? 'text-red-500' : 'text-gray-700'
              }`}>
                {day}
              </span>
              {holiday && !isSelected && (
                <span className={`text-xs ${
                  holiday.type === 'holiday' ? 'text-red-500' : 'text-cyan-600'
                }`}>
                  {holiday.name}
                </span>
              )}
              {schedules.length > 0 && (
                <div className="absolute bottom-1 flex gap-1">
                  {schedules.slice(0, 3).map((s) => (
                    <div
                      key={s.id}
                      className={`w-1.5 h-1.5 rounded-full ${
                        s.tag === 'work' ? 'bg-cyan-400' :
                        s.tag === 'personal' ? 'bg-rose-400' : 'bg-violet-400'
                      }`}
                    />
                  ))}
                </div>
              )}
              {isToday && !isSelected && (
                <div className="absolute bottom-0 w-1 h-1 bg-cyan-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
