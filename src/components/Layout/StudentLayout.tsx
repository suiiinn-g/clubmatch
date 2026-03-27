import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Home, Grid, FileText, Bell } from 'lucide-react';
import { useAppStore } from '../../store/appStore';

const tabs = [
  { path: '/student/dashboard', icon: Home, label: '首页' },
  { path: '/student/square', icon: Grid, label: '广场' },
  { path: '/student/my-applications', icon: FileText, label: '我的申请' },
  { path: '/student/messages', icon: Bell, label: '消息' },
];

export const StudentLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const messages = useAppStore((s) => s.messages);
  const currentStudent = useAppStore((s) => s.currentStudent);
  const unreadCount = messages.filter((m) => !m.read && m.userId === currentStudent.id).length;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Top header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
            style={{ background: 'linear-gradient(135deg, #534AB7, #7C3AED)' }}
          >
            社
          </div>
          <span className="font-bold text-gray-800 text-lg">社趣</span>
          <span className="text-xs text-gray-400">ClubMatch</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/student/messages')}
            className="relative p-2 rounded-full hover:bg-gray-100"
          >
            <Bell size={20} className="text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
            style={{ backgroundColor: '#534AB7' }}
          >
            {currentStudent.name.slice(0, 1)}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10">
        <div className="flex items-center justify-around py-2">
          {tabs.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path || location.pathname.startsWith(path + '/');
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex flex-col items-center gap-1 px-4 py-1 ${
                  isActive ? 'text-indigo-600' : 'text-gray-400'
                }`}
              >
                {label === '消息' ? (
                  <div className="relative">
                    <Icon size={22} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                ) : (
                  <Icon size={22} />
                )}
                <span className="text-xs">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
