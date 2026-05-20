'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Sparkles, Shield, CheckCircle2, Bell, Zap } from 'lucide-react';
import { useAppStore } from '@/store';

const features = [
  {
    icon: Sparkles,
    title: '智能排程优化',
    description: '通过 AI 自动分析您的空闲时间，为您推荐最佳的任务处理时段，告别日程冲突。',
    color: 'bg-cyan-500',
  },
  {
    icon: Zap,
    title: '极速响应',
    description: '毫秒级的应用响应，流畅的动画过渡，让您的每一次操作都赏心悦目。',
    color: 'bg-orange-500',
  },
  {
    icon: Shield,
    title: '隐私保护',
    description: '端到端加密存储，您的数据只属于您自己，我们提供最高级别的安全保障。',
    color: 'bg-violet-500',
  },
];

export default function WelcomePage() {
  const router = useRouter();
  const { login, guestMode } = useAppStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleLogin = () => {
    login();
    router.push('/calendar');
  };

  const handleGuest = () => {
    guestMode();
    router.push('/calendar');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-cyan-50/30 to-white">
      <div className="container max-w-md mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
            <Calendar className="w-10 h-10 text-white" />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-100 rounded-full mb-4">
            <span className="text-cyan-700 text-sm font-semibold">v2.4.0 稳定版</span>
          </div>
        </div>

        <div className="mb-12">
          <div className="relative h-80">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 ${
                  index === currentSlide
                    ? 'opacity-100 translate-x-0'
                    : index < currentSlide
                    ? 'opacity-0 -translate-x-full'
                    : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="p-8 bg-gray-50 rounded-3xl">
                  <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-center text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide ? 'w-8 bg-cyan-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-cyan-50 rounded-3xl p-6 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg">开启完整体验</h4>
              <p className="text-gray-600 text-sm mt-1">
                为了提供精准的日程提醒和同步功能，我们需要获取以下系统权限
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-white rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                  <Bell className="w-5 h-5 text-cyan-600" />
                </div>
                <span className="font-medium text-gray-700">系统通知</span>
              </div>
              <CheckCircle2 className="w-6 h-6 text-gray-800" />
            </div>

            <div className="flex items-center justify-between p-4 bg-white rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-cyan-600" />
                </div>
                <span className="font-medium text-gray-700">本地日历</span>
              </div>
              <CheckCircle2 className="w-6 h-6 text-gray-800" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleLogin}
            className="w-full py-4 bg-gradient-to-r from-cyan-400 to-cyan-500 text-white font-bold text-lg rounded-2xl shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 transition-all active:scale-[0.98]"
          >
            立即登录
          </button>

          <button
            onClick={handleGuest}
            className="w-full py-4 text-gray-600 font-medium hover:text-gray-900 transition-colors"
          >
            以访客身份继续
          </button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          点击登录即表示您同意我们的
          <span className="text-cyan-600 cursor-pointer">服务条款</span>
          和
          <span className="text-cyan-600 cursor-pointer">隐私政策</span>
        </p>
      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 text-gray-400">
        <span className="text-sm">Made with</span>
        <svg className="w-6 h-6 text-cyan-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z" />
        </svg>
        <span className="text-sm font-medium text-gray-700">Visily</span>
      </div>
    </div>
  );
}
