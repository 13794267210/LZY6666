import { Schedule } from '@/types';
import { getTagBorderColor, getTagColor } from '@/lib/utils';
import { Clock, MapPin } from 'lucide-react';

interface ScheduleCardProps {
  schedule: Schedule;
}

export default function ScheduleCard({ schedule }: ScheduleCardProps) {
  return (
    <div className={`p-4 rounded-xl border-l-4 ${getTagBorderColor(schedule.tag)}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800">{schedule.title}</h3>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{schedule.startTime} - {schedule.endTime}</span>
            </div>
            {schedule.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{schedule.location}</span>
              </div>
            )}
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getTagColor(schedule.tag)}`}>
          {schedule.tag === 'work' ? '工作' : 
           schedule.tag === 'personal' ? '生活' : 
           schedule.tag === 'social' ? '社交' : '自定义'}
        </span>
      </div>
    </div>
  );
}
