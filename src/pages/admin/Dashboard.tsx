import React from 'react';
import { Users, FileText, Building2, TrendingUp, Activity } from 'lucide-react';
import { mockClubs } from '../../data/mockClubs';
import { mockStudents } from '../../data/mockStudents';
import { mockApplications } from '../../data/mockApplications';
import { ClubAvatar } from '../../components/shared/ClubAvatar';

const KPI_CARDS = [
  {
    label: '注册学生数',
    value: mockStudents.length,
    icon: Users,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    trend: '+12%',
  },
  {
    label: '报名总量',
    value: mockApplications.length,
    icon: FileText,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    trend: '+28%',
  },
  {
    label: '入驻社团数',
    value: mockClubs.length,
    icon: Building2,
    color: 'text-teal-600',
    bg: 'bg-teal-50',
    trend: '+3',
  },
  {
    label: '活跃招新社团',
    value: mockClubs.filter((c) => c.recruitStatus === '招新中').length,
    icon: TrendingUp,
    color: 'text-green-600',
    bg: 'bg-green-50',
    trend: '100%',
  },
];

const clubTypeData = [
  { label: '艺术类', count: 3, color: 'bg-purple-500' },
  { label: '技术类', count: 3, color: 'bg-blue-500' },
  { label: '体育类', count: 1, color: 'bg-orange-500' },
  { label: '学术类', count: 2, color: 'bg-teal-500' },
  { label: '公益类', count: 1, color: 'bg-green-500' },
];
const maxCount = Math.max(...clubTypeData.map((d) => d.count));

const RECENT_ACTIVITIES = [
  { time: '09:23', content: '张晓明 报名了 ACM竞赛队', type: 'apply' },
  { time: '09:15', content: '话剧社 更新了招新要求', type: 'update' },
  { time: '08:50', content: '机器人社 向3名候选人发起面试邀约', type: 'interview' },
  { time: '08:31', content: '志愿者协会 新增面试时间段', type: 'slot' },
  { time: '昨天 22:10', content: '陈思思 完成了偏好测试', type: 'quiz' },
  { time: '昨天 21:30', content: '吉他社 发布了招新公告', type: 'announce' },
  { time: '昨天 20:15', content: '辩论队 录取了2名新成员', type: 'admit' },
];

const ACTIVITY_COLORS: Record<string, string> = {
  apply: 'bg-blue-400',
  update: 'bg-gray-400',
  interview: 'bg-purple-400',
  slot: 'bg-teal-400',
  quiz: 'bg-yellow-400',
  announce: 'bg-orange-400',
  admit: 'bg-green-400',
};

export const Dashboard: React.FC = () => {
  // Apps per club
  const clubAppCounts = mockClubs
    .map((club) => ({
      club,
      count: mockApplications.filter((a) => a.clubId === club.id).length,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // Status distribution
  const statusCounts: Record<string, number> = {};
  mockApplications.forEach((app) => {
    statusCounts[app.status] = (statusCounts[app.status] || 0) + 1;
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">数据大盘</h1>
        <p className="text-gray-500 text-sm mt-1">招新季整体概览 · 2026-03-27</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {KPI_CARDS.map(({ label, value, icon: Icon, color, bg, trend }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
                <Icon size={20} className={color} />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                {trend}
              </span>
            </div>
            <p className="text-3xl font-black text-gray-900">{value}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar chart: club types */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">社团类型分布</h2>
          <div className="space-y-3">
            {clubTypeData.map(({ label, count, color }) => (
              <div key={label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">{label}</span>
                  <span className="font-bold text-gray-800">{count}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className={`${color} h-2.5 rounded-full transition-all`}
                    style={{ width: `${(count / maxCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most popular clubs */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">热门社团 Top 5</h2>
          <div className="space-y-3">
            {clubAppCounts.map(({ club, count }, i) => (
              <div key={club.id} className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    i === 0
                      ? 'bg-yellow-400 text-white'
                      : i === 1
                      ? 'bg-gray-400 text-white'
                      : i === 2
                      ? 'bg-orange-400 text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {i + 1}
                </span>
                <ClubAvatar name={club.name} avatar={club.avatar} avatarColor={club.avatarColor} size="sm" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{club.name}</p>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1">
                    <div
                      className="bg-teal-500 h-1.5 rounded-full"
                      style={{
                        width: `${(count / Math.max(...clubAppCounts.map((c) => c.count))) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <span className="text-sm font-bold text-gray-700">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={18} className="text-teal-600" />
            <h2 className="font-bold text-gray-800">最近动态</h2>
          </div>
          <div className="space-y-3">
            {RECENT_ACTIVITIES.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${ACTIVITY_COLORS[item.type]}`} />
                  {i < RECENT_ACTIVITIES.length - 1 && (
                    <div className="w-0.5 bg-gray-100 flex-1 mt-1" style={{ minHeight: '16px' }} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-400">{item.time}</p>
                  <p className="text-sm text-gray-700">{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Application status distribution */}
      <div className="mt-6 bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="font-bold text-gray-800 mb-4">申请状态分布</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {Object.entries(statusCounts).map(([status, count]) => (
            <div key={status} className="text-center bg-gray-50 rounded-xl p-3">
              <p className="text-2xl font-black text-gray-800">{count}</p>
              <p className="text-xs text-gray-500 mt-0.5">{status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
