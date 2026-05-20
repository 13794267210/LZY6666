'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ChevronLeft, Plus } from 'lucide-react';
import { useAppStore } from '@/store';
import DayTimeline from '@/components/Schedule/DayTimeline';
import NewScheduleModal from '@/components/Schedule/NewScheduleModal';
import BottomNav from '@/components/Layout/BottomNav';
import { getSchedulesByDate } from '@/mock/schedules';

export default function DateDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { selectedDate, setSelectedDate, toggleNewScheduleModal } = useAppStore();
  const date = params.date as string;

  useEffect(() => {
    if (date) {
      setSelectedDate(date);
    }
  }, [date, setSelectedDate]);

  const schedules = getSchedulesByDate(selectedDate || date);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-0">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-md mx-auto">
          <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
            <button
              onClick={() => router.back()}
              className="absolute top-4 left-4 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
          </div>
          
          <div className="px-4 py-6 -mt-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h1 className="text-xl font-bold text-gray-900">{formatDate(selectedDate || date)}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto">
        <div className="px-4 py-6">
          <DayTimeline schedules={schedules} />
        </div>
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
