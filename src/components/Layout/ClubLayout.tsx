import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Users, Calendar, Home, ChevronLeft, Menu } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockClubs } from '../../data/mockClubs';

const navItems = [
  { path: '/club/profile', icon: Home, label: '社团主页' },
  { path: '/club/candidates', icon: Users, label: '候选人管理' },
  { path: '/club/interview', icon: Calendar, label: '面试管理' },
];

export const ClubLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentClubId = useAppStore((s) => s.currentClubId);
  const club = mockClubs.find((c) => c.id === currentClubId);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNav = (path: string) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`w-56 bg-gray-900 text-white flex flex-col fixed h-full z-30 transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className="p-4 border-b border-gray-700">
          <button
            onClick={() => { navigate('/'); setSidebarOpen(false); }}
            className="flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-3"
          >
            <ChevronLeft size={16} />
            返回主页
          </button>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
              style={{ backgroundColor: club?.avatarColor || '#534AB7' }}
            >
              {club?.avatar.slice(0, 2) || '社'}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-white text-sm truncate">{club?.name || '社团管理'}</p>
              <p className="text-xs text-gray-400">社团管理端</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => handleNav(path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <p className="text-xs text-gray-500">社趣 ClubMatch 管理端</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-56 min-w-0 flex flex-col">
        {/* Mobile top bar */}
        <div className="sticky top-0 z-10 flex items-center gap-3 px-4 py-3 bg-gray-900 shadow md:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-white p-1 -ml-1"
            aria-label="打开菜单"
          >
            <Menu size={22} />
          </button>
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
            style={{ backgroundColor: club?.avatarColor || '#534AB7' }}
          >
            {club?.avatar.slice(0, 2) || '社'}
          </div>
          <span className="text-white font-semibold text-sm truncate">
            {club?.name || '社团管理'}
          </span>
        </div>

        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
