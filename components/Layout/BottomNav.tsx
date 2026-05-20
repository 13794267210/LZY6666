'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Calendar, CheckSquare, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { path: '/calendar', icon: Calendar, label: '日历' },
    { path: '/tasks', icon: CheckSquare, label: '待办' },
    { path: '/settings', icon: Settings, label: '设置' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 z-50 md:hidden">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.path);
          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className={cn(
                'flex flex-col items-center gap-1 transition-colors',
                isActive ? 'text-cyan-500' : 'text-gray-500 hover:text-gray-700'
              )}
            >
              <item.icon className={cn('w-6 h-6', isActive && 'fill-current')} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
