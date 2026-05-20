'use client';

import { Settings as SettingsIcon, Cloud, Calendar, Moon, Bell, Sun, Clock, Globe, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useAppStore } from '@/store';
import BottomNav from '@/components/Layout/BottomNav';

export default function SettingsPage() {
  const { settings, updateSettings } = useAppStore();

  const user = {
    name: '陈子昂',
    email: 'alex.chen@timewise.com',
    isPro: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  };

  const handleToggle = (key: keyof typeof settings) => {
    updateSettings({ [key]: !settings[key] });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-0">
      <div className="bg-white border-b border-gray-100 px-4 py-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center">
              <SettingsIcon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">应用设置</h1>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Image
                src={user.avatar}
                alt={user.name}
                width={64}
                height={64}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
                <span className="px-2 py-0.5 bg-cyan-100 text-cyan-700 text-xs font-bold rounded-full">
                  专业版
                </span>
              </div>
              <p className="text-gray-500 text-sm">{user.email}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1 text-gray-400 text-xs">
                <Cloud className="w-4 h-4" />
                <span>已云端加密</span>
              </div>
              <button className="text-cyan-600 text-sm font-medium">
                管理账户
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-100">
            <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Cloud className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold text-gray-900">云端同步</div>
                <div className="text-sm text-gray-500">Google, iCloud & Outlook</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold text-gray-900">日历数据源</div>
                <div className="text-sm text-gray-500">管理第三方日历订阅</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-3 px-1">偏好设置</h4>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-100">
              <div className="flex items-center gap-4 p-5">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Moon className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">显示农历</div>
                  <div className="text-sm text-gray-500">在日历视图中显示阴历与节气</div>
                </div>
                <button
                  onClick={() => handleToggle('showLunar')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    settings.showLunar ? 'bg-cyan-500' : 'bg-gray-300'
                  }`}
                >
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    settings.showLunar ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              <div className="flex items-center gap-4 p-5">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Bell className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">提醒偏好</div>
                  <div className="text-sm text-gray-500">管理事件通知与智能提醒</div>
                </div>
                <button
                  onClick={() => handleToggle('reminderEnabled')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    settings.reminderEnabled ? 'bg-cyan-500' : 'bg-gray-300'
                  }`}
                >
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    settings.reminderEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Sun className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900">节假日设置</div>
                  <div className="text-sm text-gray-500">中国法定节假日调休显示</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900">时区设置</div>
                  <div className="text-sm text-gray-500">当前: 北京时间 (GMT+8)</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-3 px-1">系统</h4>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-100">
              <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900">小组件配置</div>
                  <div className="text-sm text-gray-500">自定义桌面小组件样式</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Globe className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900">语言</div>
                  <div className="text-sm text-gray-500">简体中文</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>

              <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <SettingsIcon className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold text-gray-900">辅助功能</div>
                  <div className="text-sm text-gray-500">高对比度与字体大小调整</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        <div className="text-center py-8">
          <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mb-2">
            <Calendar className="w-4 h-4" />
            <span className="font-semibold">TIMEWISE CALENDAR</span>
          </div>
          <p className="text-gray-400 text-xs">Version 2.4.0 (Build 882)</p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
