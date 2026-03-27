import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Clock, Calendar } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockClubs } from '../../data/mockClubs';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { MatchBadge } from '../../components/shared/MatchBadge';
import { ClubAvatar } from '../../components/shared/ClubAvatar';
import { NEXT_STEP_HINTS } from '../../utils/statusMachine';

const FILTER_TABS = ['全部', '进行中', '已结束'];

const IN_PROGRESS_STATUSES = ['已提交', '审核中', '待邀约面试', '待预约面试', '已预约', '面试完成'];
const FINISHED_STATUSES = ['已录取', '候补', '未通过', '已撤回', '已过期', '已失约'];

export const MyApplications: React.FC = () => {
  const navigate = useNavigate();
  const currentStudent = useAppStore((s) => s.currentStudent);
  const applications = useAppStore((s) => s.applications);

  const [activeTab, setActiveTab] = useState('全部');

  const myApps = useMemo(() => {
    return applications
      .filter((a) => a.studentId === currentStudent.id)
      .sort((a, b) => b.submitTime.localeCompare(a.submitTime));
  }, [applications, currentStudent.id]);

  const filteredApps = useMemo(() => {
    if (activeTab === '进行中') return myApps.filter((a) => IN_PROGRESS_STATUSES.includes(a.status));
    if (activeTab === '已结束') return myApps.filter((a) => FINISHED_STATUSES.includes(a.status));
    return myApps;
  }, [myApps, activeTab]);

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-0 sticky top-0 z-10 border-b border-gray-100">
        <h1 className="text-xl font-black text-gray-800 mb-4">我的申请</h1>
        <div className="flex gap-4">
          {FILTER_TABS.map((tab) => {
            const count =
              tab === '进行中'
                ? myApps.filter((a) => IN_PROGRESS_STATUSES.includes(a.status)).length
                : tab === '已结束'
                ? myApps.filter((a) => FINISHED_STATUSES.includes(a.status)).length
                : myApps.length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'text-indigo-600 border-indigo-600'
                    : 'text-gray-500 border-transparent'
                }`}
              >
                {tab}
                <span
                  className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Application list */}
      <div className="p-4 space-y-3">
        {filteredApps.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-gray-500 font-medium">暂无申请记录</p>
            <button
              onClick={() => navigate('/student/square')}
              className="mt-4 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium"
            >
              去浏览社团
            </button>
          </div>
        ) : (
          filteredApps.map((app) => {
            const club = mockClubs.find((c) => c.id === app.clubId);
            if (!club) return null;
            return (
              <button
                key={app.id}
                onClick={() => navigate(`/student/club/${club.id}`)}
                className="w-full bg-white rounded-2xl p-4 shadow-sm text-left hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <ClubAvatar
                    name={club.name}
                    avatar={club.avatar}
                    avatarColor={club.avatarColor}
                    size="md"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-gray-800">{club.name}</span>
                      <StatusBadge status={app.status} />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <MatchBadge score={app.matchScore} size="sm" />
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock size={11} />
                        {app.submitTime}
                      </span>
                    </div>
                    {/* Next step hint */}
                    <div className="bg-gray-50 rounded-lg px-3 py-2">
                      <p className="text-xs text-gray-600">{NEXT_STEP_HINTS[app.status]}</p>
                    </div>
                    {/* Interview info if scheduled */}
                    {app.interviewTime && (
                      <div className="mt-2 flex items-center gap-2 text-xs text-indigo-600 bg-indigo-50 rounded-lg px-3 py-2">
                        <Calendar size={12} />
                        <span>面试时间: {app.interviewTime}</span>
                        {app.interviewLocation && <span>· {app.interviewLocation}</span>}
                      </div>
                    )}
                  </div>
                  <ChevronRight size={16} className="text-gray-300 flex-shrink-0 mt-1" />
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
