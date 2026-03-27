import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, User, Clock, Sparkles, Target, Zap, RotateCcw, GraduationCap } from 'lucide-react';
import { useAppStore } from '../../store/appStore';

const PERSONALITY_LABELS: Record<number, string> = {
  1: '深度内向',
  2: '偏内向',
  3: '均衡型',
  4: '偏外向',
  5: '热情外向',
};

const TIME_LABELS: Record<string, string> = {
  '轻度': '轻度参与 · 每月1-2次',
  '中度': '中度参与 · 每周1次',
  '重度': '深度投入 · 每周2次以上',
};

export const StudentProfile: React.FC = () => {
  const navigate = useNavigate();
  const { currentStudent, updateStudent } = useAppStore();

  const handleRetakeQuiz = () => {
    updateStudent({ quizCompleted: false });
    navigate('/student/quiz');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-36">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1">
          <ChevronLeft size={22} className="text-gray-600" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">个人中心</h1>
      </header>

      <div className="p-4 space-y-4 max-w-lg mx-auto">
        {/* Avatar card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #534AB7, #7C3AED)' }}
          >
            {currentStudent.name.slice(0, 1)}
          </div>
          <div>
            <p className="text-xl font-bold text-gray-800">{currentStudent.name}</p>
            <p className="text-sm text-gray-500">{currentStudent.college} · {currentStudent.grade}</p>
            <p className="text-xs text-gray-400 mt-0.5">学号：{currentStudent.studentId}</p>
          </div>
        </div>

        {/* Basic info */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <User size={15} className="text-indigo-500" />
            <h2 className="font-bold text-gray-800 text-sm">基本信息</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: '学院', value: currentStudent.college },
              { label: '年级', value: currentStudent.grade },
              { label: '学号', value: currentStudent.studentId },
              { label: '手机号', value: currentStudent.phone || '未填写' },
              { label: '实名认证', value: currentStudent.isAuthenticated ? '✓ 已认证' : '未认证' },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{label}</span>
                <span className={`text-sm font-medium ${label === '实名认证' && currentStudent.isAuthenticated ? 'text-green-600' : 'text-gray-800'}`}>
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment analysis */}
        {currentStudent.quizCompleted ? (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={15} className="text-indigo-500" />
              <h2 className="font-bold text-gray-800 text-sm">测评分析</h2>
            </div>

            {/* Interests */}
            {currentStudent.interests.length > 0 && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-400 mb-2 flex items-center gap-1">
                  <GraduationCap size={11} /> 兴趣方向
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {currentStudent.interests.map((i) => (
                    <span key={i} className="text-xs bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full font-medium">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Time */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-400 mb-2 flex items-center gap-1">
                <Clock size={11} /> 时间投入
              </p>
              <span className="text-xs font-medium text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full">
                {TIME_LABELS[currentStudent.timeAvailability] || currentStudent.timeAvailability}
              </span>
            </div>

            {/* Personality */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-400 mb-2">性格倾向</p>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-xs text-gray-400 w-6 text-right">内向</span>
                <div className="flex-1 flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div
                      key={n}
                      className={`flex-1 h-2 rounded-full transition-colors ${
                        n <= currentStudent.personality ? 'bg-indigo-500' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-400 w-6">外向</span>
              </div>
              <p className="text-xs text-indigo-600 font-medium text-center">
                {PERSONALITY_LABELS[currentStudent.personality] ?? '均衡型'}
              </p>
            </div>

            {/* Skills */}
            {currentStudent.skills.length > 0 && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-gray-400 mb-2 flex items-center gap-1">
                  <Zap size={11} /> 技能标签
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {currentStudent.skills.map((s) => (
                    <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Expectations */}
            {currentStudent.expectations.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-gray-400 mb-2 flex items-center gap-1">
                  <Target size={11} /> 期望收获
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {currentStudent.expectations.map((e) => (
                    <span key={e} className="text-xs bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full font-medium">
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-indigo-50 rounded-2xl p-5 border border-indigo-100 text-center">
            <Sparkles size={24} className="text-indigo-300 mx-auto mb-2" />
            <p className="text-indigo-700 font-medium text-sm">尚未完成偏好测评</p>
            <p className="text-indigo-400 text-xs mt-1">完成测评后可查看个人分析报告</p>
          </div>
        )}
      </div>

      {/* Retake quiz — fixed above bottom nav */}
      <div className="fixed bottom-16 left-0 right-0 px-4 pb-2">
        <button
          onClick={handleRetakeQuiz}
          className="w-full py-3.5 bg-white border-2 border-indigo-200 text-indigo-600 font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-indigo-50 active:scale-95 transition-all shadow-sm"
        >
          <RotateCcw size={17} />
          重新测评
        </button>
      </div>
    </div>
  );
};
