import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockClubs } from '../../data/mockClubs';
import { calculateMatchScore, generateMatchReason } from '../../utils/matchEngine';
import { ClubAvatar } from '../../components/shared/ClubAvatar';
import { MatchBadge } from '../../components/shared/MatchBadge';

export const Apply: React.FC = () => {
  const { clubId } = useParams<{ clubId: string }>();
  const navigate = useNavigate();
  const { currentStudent, addApplication, addMessage } = useAppStore();

  const club = mockClubs.find((c) => c.id === clubId);
  const [answers, setAnswers] = useState<string[]>(
    club ? club.customQuestions.map(() => '') : []
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!club) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">社团不存在</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-indigo-600">返回</button>
      </div>
    );
  }

  const matchScore = calculateMatchScore(currentStudent, club);
  const matchReason = generateMatchReason(currentStudent, club);

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      const newApp = {
        id: `app-${Date.now()}`,
        studentId: currentStudent.id,
        clubId: club.id,
        status: '已提交' as const,
        matchScore,
        matchReason,
        submitTime: new Date().toLocaleString('zh-CN').replace(/\//g, '-'),
        customAnswers: answers,
      };
      addApplication(newApp);
      addMessage({
        id: `msg-${Date.now()}`,
        userId: currentStudent.id,
        type: 'apply_success',
        title: '报名成功',
        content: `您已成功报名 ${club.name}，请等待审核结果，我们将在3个工作日内回复。`,
        time: new Date().toLocaleString('zh-CN').replace(/\//g, '-'),
        read: false,
        clubId: club.id,
      });
      setSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-full bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-2xl p-8 shadow-sm text-center max-w-sm w-full">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-green-500" size={32} />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">报名成功！</h2>
          <p className="text-gray-500 text-sm mb-2">
            已成功报名 <span className="font-semibold text-gray-700">{club.name}</span>
          </p>
          <p className="text-gray-400 text-xs mb-6">
            社团将在1-3个工作日内审核您的申请
          </p>
          <div className="flex items-center justify-center mb-6">
            <MatchBadge score={matchScore} size="md" />
          </div>
          <button
            onClick={() => navigate('/student/my-applications')}
            className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700"
          >
            查看我的申请
          </button>
          <button
            onClick={() => navigate('/student/square')}
            className="w-full mt-2 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 text-sm"
          >
            继续浏览社团
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-full pb-28">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1">
          <ChevronLeft size={22} className="text-gray-600" />
        </button>
        <h1 className="text-base font-bold text-gray-800">报名申请</h1>
      </div>

      {/* Club info */}
      <div className="bg-white mx-4 mt-4 rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <ClubAvatar name={club.name} avatar={club.avatar} avatarColor={club.avatarColor} size="md" />
        <div className="flex-1">
          <p className="font-bold text-gray-800">{club.name}</p>
          <p className="text-xs text-gray-500">{club.description}</p>
        </div>
        <MatchBadge score={matchScore} size="sm" />
      </div>

      {/* Student info (auto-filled) */}
      <div className="mx-4 mt-4 bg-white rounded-2xl p-4 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-3">申请人信息（自动填充）</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">姓名</span>
            <span className="text-gray-800 font-medium">{currentStudent.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">学号</span>
            <span className="text-gray-800 font-medium">{currentStudent.studentId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">学院</span>
            <span className="text-gray-800 font-medium">{currentStudent.college}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">年级</span>
            <span className="text-gray-800 font-medium">{currentStudent.grade}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">联系方式</span>
            <span className="text-gray-800 font-medium">{currentStudent.phone}</span>
          </div>
        </div>
      </div>

      {/* Custom questions */}
      {club.customQuestions.length > 0 && (
        <div className="mx-4 mt-4 bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-1">社团提问</h3>
          <p className="text-xs text-gray-400 mb-4">请认真回答社团的问题，这将影响审核结果</p>
          <div className="space-y-4">
            {club.customQuestions.map((q, i) => (
              <div key={i}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Q{i + 1}. {q}
                </label>
                <textarea
                  value={answers[i]}
                  onChange={(e) => {
                    const newAnswers = [...answers];
                    newAnswers[i] = e.target.value;
                    setAnswers(newAnswers);
                  }}
                  rows={3}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  placeholder="请输入你的回答..."
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notice */}
      <div className="mx-4 mt-3 p-3 bg-yellow-50 rounded-xl flex items-start gap-2">
        <AlertCircle size={16} className="text-yellow-500 flex-shrink-0 mt-0.5" />
        <p className="text-yellow-700 text-xs">
          提交后等待社团审核，审核结果将通过消息通知您。请保持手机畅通。
        </p>
      </div>

      {/* Submit button */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-60 transition-colors"
        >
          {submitting ? '提交中...' : '确认提交申请'}
        </button>
      </div>
    </div>
  );
};
