import { Schedule } from '@/types';
import { getTagBorderColor } from '@/lib/utils';
import { MapPin } from 'lucide-react';

interface DayTimelineProps {
  schedules: Schedule[];
}

export default function DayTimeline({ schedules }: DayTimelineProps) {
  const hours = Array.from({ length: 15 }, (_, i) => i + 8);
  const currentHour = new Date().getHours();

  const getSchedulePosition = (schedule: Schedule) => {
    const [startHour] = schedule.startTime.split(':').map(Number);
    const [endHour] = schedule.endTime.split(':').map(Number);
    const top = (startHour - 8) * 60;
    const height = (endHour - startHour) * 60;
    return { top, height };
  };

  return (
    <div className="relative h-[900px] px-4">
      {hours.map((hour) => (
        <div
          key={hour}
          className="absolute left-0 right-0 border-t border-gray-100"
          style={{ top: `${(hour - 8) * 60}px` }}
        >
          <span className="text-xs text-gray-400 -mt-3 block">
            {hour.toString().padStart(2, '0')}:00
          </span>
        </div>
      ))}
      
      {currentHour >= 8 && currentHour <= 22 && (
        <div
          className="absolute left-0 right-0 border-t-2 border-red-500 z-10"
          style={{ top: `${(currentHour - 8) * 60}px` }}
        >
          <div className="absolute -top-1.5 left-0 w-3 h-3 bg-red-500 rounded-full" />
        </div>
      )}

      <div className="absolute left-12 right-4">
        {schedules.map((schedule) => {
          const { top, height } = getSchedulePosition(schedule);
          return (
            <div
              key={schedule.id}
              className={`absolute left-0 right-0 rounded-lg border-l-4 p-3 ${getTagBorderColor(schedule.tag)}`}
              style={{ top: `${top}px`, height: `${height}px` }}
            >
              <div className="font-medium text-sm">{schedule.title}</div>
              {schedule.location && (
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{schedule.location}</span>
                </div>
              )}
              <div className="text-xs text-gray-500 mt-1">
                {schedule.startTime} ({Math.round(height / 60)}m)
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
