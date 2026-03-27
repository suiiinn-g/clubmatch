import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ChevronLeft, Zap } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockStudents } from '../../data/mockStudents';

const DEMO_ACCOUNTS = [
  { email: 'zhangxm@university.edu.cn', name: '张晓明', note: '已完成测评' },
  { email: 'liuyy@university.edu.cn', name: '刘阳阳', note: '未认证·可体验测评' },
];

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const setCurrentStudent = useAppStore((s) => s.setCurrentStudent);
  const [email, setEmail] = useState('zhangxm@university.edu.cn');
  const [password, setPassword] = useState('password123');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    const matched = mockStudents.find((s) => s.email === email.trim());
    if (!matched) {
      setError('找不到该账号，请选择演示账号');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setCurrentStudent(matched);
      setLoading(false);
      if (!matched.isAuthenticated) {
        navigate('/student/auth');
      } else if (!matched.quizCompleted) {
        navigate('/student/quiz');
      } else {
        navigate('/student/dashboard');
      }
    }, 800);
  };

  const handleQuickExperience = () => {
    navigate('/student/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-600 to-purple-700 flex flex-col">
      {/* Back button */}
      <div className="p-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1 text-indigo-200 hover:text-white text-sm"
        >
          <ChevronLeft size={18} />
          返回
        </button>
      </div>

      {/* Logo */}
      <div className="text-center pt-6 pb-8 px-6">
        <div className="w-16 h-16 bg-white/20 rounded-2xl mx-auto flex items-center justify-center mb-3">
          <span className="text-3xl font-black text-white">社</span>
        </div>
        <h1 className="text-2xl font-black text-white">社趣 ClubMatch</h1>
        <p className="text-indigo-200 text-sm mt-1">学生登录</p>
      </div>

      {/* Card */}
      <div className="flex-1 bg-white rounded-t-3xl px-6 pt-8 pb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">欢迎回来</h2>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">邮箱</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                placeholder="your@university.edu.cn"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPwd ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                placeholder="输入密码"
              />
              <button
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-60 transition-colors mb-3"
        >
          {loading ? '登录中...' : '模拟登录'}
        </button>

        <button
          onClick={handleQuickExperience}
          className="w-full py-3 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
        >
          <Zap size={18} />
          直接体验（跳过登录）
        </button>

        {/* Demo accounts */}
        <div className="mt-6 p-4 bg-gray-50 rounded-xl">
          <p className="text-xs font-semibold text-gray-500 mb-2">演示账号</p>
          <div className="space-y-2">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                onClick={() => setEmail(acc.email)}
                className="w-full flex items-center justify-between p-2 bg-white rounded-lg border border-gray-100 hover:border-indigo-300 transition-colors text-left"
              >
                <div>
                  <span className="text-sm font-medium text-gray-700">{acc.name}</span>
                  <p className="text-xs text-gray-400">{acc.email}</p>
                </div>
                <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                  {acc.note}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
