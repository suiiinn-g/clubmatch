import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { CheckSquare, Settings, BarChart2, ChevronLeft } from 'lucide-react';

const navItems = [
  { path: '/admin/dashboard', icon: BarChart2, label: '数据大盘' },
  { path: '/admin/audit', icon: CheckSquare, label: '社团审核' },
  { path: '/admin/rules', icon: Settings, label: '规则配置' },
];

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-56 bg-teal-900 text-white flex flex-col fixed h-full z-10">
        <div className="p-4 border-b border-teal-700">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1 text-teal-300 hover:text-white text-sm mb-3"
          >
            <ChevronLeft size={16} />
            返回主页
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-sm">
              管
            </div>
            <div>
              <p className="font-bold text-white text-sm">学校管理端</p>
              <p className="text-xs text-teal-300">系统管理员</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-600 text-white'
                    : 'text-teal-200 hover:bg-teal-800 hover:text-white'
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-teal-700">
          <p className="text-xs text-teal-500">社趣 ClubMatch 管理系统</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-56 flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
