import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Settings, GraduationCap, ArrowRight, Star, Sparkles, ClipboardList, Bell } from 'lucide-react';
import { useAppStore } from '../store/appStore';

const mgmtRoles = [
  {
    role: 'club' as const,
    path: '/club/candidates',
    icon: Users,
    title: '🎭我是社团负责人',
    features: '候选人管理 · 面试安排 · 数据分析',
    description: '新学期招新，谁适合我们',
  },
  {
    role: 'admin' as const,
    path: '/admin/dashboard',
    icon: Settings,
    title: '🏫我是老师',
    features: '社团审核 · 规则配置 · 数据大盘',
    description: '全校招新进展尽在掌握',
  },
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const setRole = useAppStore((s) => s.setRole);

  const handleEnter = (role: 'student' | 'club' | 'admin', path: string) => {
    setRole(role);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 flex flex-col">
      {/* Brand header */}
      <div className="text-center pt-14 pb-6 px-4">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Star className="text-yellow-300" size={24} fill="currentColor" />
          </div>
          <div className="text-left">
            <h1 className="text-3xl font-black text-white tracking-tight">社趣</h1>
            <p className="text-indigo-300 text-xs font-medium">ClubMatch</p>
          </div>
        </div>
        <p className="text-indigo-300 text-sm max-w-xs mx-auto leading-relaxed">
          AI 驱动的社团招新匹配平台<br />让每位同学找到真正适合自己的社团
        </p>
      </div>

      {/* ── 学生端主卡片 ── */}
      <div className="px-5 pb-4">
        <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* 渐变头部 */}
          <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-600 px-7 pt-8 pb-10 relative overflow-hidden">
            {/* 装饰圆 */}
            <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-12 -left-6 w-32 h-32 rounded-full bg-white/10" />

            <div className="relative">
              <div className="w-14 h-14 bg-white/25 rounded-2xl flex items-center justify-center mb-4">
                <GraduationCap size={30} className="text-white" />
              </div>
              <h2 className="text-2xl font-black text-white mb-1">🎒我是新生</h2>
              <p className="text-indigo-100 text-sm">百团大战挑花眼？让AI帮你一键锁定！</p>
            </div>
          </div>

          {/* 功能亮点 */}
          <div className="px-7 py-5">
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: Sparkles, label: 'AI 智能匹配', sub: '个性化推荐' },
                { icon: ClipboardList, label: '一键报名', sub: '全程追踪' },
                { icon: Bell, label: '实时通知', sub: '面试提醒' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="bg-indigo-50 rounded-2xl p-3 text-center">
                  <Icon size={20} className="text-indigo-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-gray-700 leading-tight">{label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => handleEnter('student', '/student/login')}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-base rounded-2xl hover:from-indigo-700 hover:to-purple-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
            >
              立即开始匹配
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* ── 管理端入口（弱化） ── */}
      <div className="px-5 pb-10 w-full max-w-xl mx-auto">
        <p className="text-center text-indigo-400/70 text-xs mb-3">管理员入口</p>
        <div className="grid grid-cols-2 gap-3">
          {mgmtRoles.map(({ role, path, icon: Icon, title, features, description }) => (
            <button
              key={role}
              onClick={() => handleEnter(role, path)}
              className="bg-white/8 hover:bg-white/15 border border-white/15 rounded-2xl p-4 text-left transition-colors group overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Icon size={15} className="text-indigo-200" />
                </div>
                <span className="text-white/90 text-sm font-semibold truncate">{title}</span>
              </div>
              <p className="text-indigo-300/60 text-xs whitespace-nowrap">{description}</p>
              <p className="text-indigo-200/80 text-xs mt-1 break-keep leading-relaxed">{features}</p>
              <div className="flex items-center gap-1 mt-3 text-indigo-300/60 text-xs group-hover:text-indigo-200 transition-colors">
                进入
                <ArrowRight size={12} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pb-6 mt-auto">
        <p className="text-indigo-500/60 text-xs">© 2026 社趣 ClubMatch · 让每一段青春遇见最好的社团</p>
      </div>
    </div>
  );
};
