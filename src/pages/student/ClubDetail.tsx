import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft, Users, Calendar, Clock, CheckCircle,
  XCircle, Tag, Zap,
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockClubs } from '../../data/mockClubs';
import { calculateMatchScore, generateMatchReason } from '../../utils/matchEngine';
import { MatchBadge } from '../../components/shared/MatchBadge';
import { ClubAvatar } from '../../components/shared/ClubAvatar';
import { Badge } from '../../components/ui/Badge';
import { StatusBadge } from '../../components/shared/StatusBadge';

export const ClubDetail: React.FC = () => {
  const { clubId } = useParams<{ clubId: string }>();
  const navigate = useNavigate();
  const currentStudent = useAppStore((s) => s.currentStudent);
  const applications = useAppStore((s) => s.applications);

  const club = mockClubs.find((c) => c.id === clubId);

  const matchScore = useMemo(
    () => (club ? calculateMatchScore(currentStudent, club) : 0),
    [club, currentStudent]
  );
  const matchReason = useMemo(
    () => (club ? generateMatchReason(currentStudent, club) : ''),
    [club, currentStudent]
  );

  const myApp = applications.find(
    (a) => a.clubId === clubId && a.studentId === currentStudent.id
  );

  const similarClubs = useMemo(() => {
    if (!club) return [];
    return mockClubs
      .filter((c) => c.id !== club.id)
      .map((c) => ({
        ...c,
        matchScore: calculateMatchScore(currentStudent, c),
        tagOverlap: c.tags.filter((t) => club.tags.includes(t)).length,
      }))
      .sort((a, b) => b.tagOverlap - a.tagOverlap || b.matchScore - a.matchScore)
      .slice(0, 3);
  }, [club, currentStudent]);

  if (!club) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">社团不存在</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-indigo-600">返回</button>
      </div>
    );
  }

  const canApply = club.recruitStatus === '招新中' && !myApp;

  return (
    <div className="bg-gray-50 min-h-full pb-28">
      {/* Back button */}
      <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1">
          <ChevronLeft size={22} className="text-gray-600" />
        </button>
        <h1 className="text-base font-bold text-gray-800">社团详情</h1>
      </div>

      {/* Header */}
      <div className="bg-white px-4 py-6 border-b border-gray-100">
        <div className="flex items-start gap-4">
          <ClubAvatar
            name={club.name}
            avatar={club.avatar}
            avatarColor={club.avatarColor}
            size="lg"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-black text-gray-800">{club.name}</h2>
              {club.recruitStatus === '招新中' ? (
                <Badge variant="success">招新中</Badge>
              ) : (
                <Badge variant="gray">{club.recruitStatus}</Badge>
              )}
            </div>
            <p className="text-gray-500 text-sm mb-2">{club.description}</p>
            <MatchBadge score={matchScore} size="md" />
          </div>
        </div>

        {/* Match reason */}
        <div className="mt-4 p-3 bg-indigo-50 rounded-xl">
          <p className="text-xs text-indigo-600 font-semibold mb-1 flex items-center gap-1">
            <Zap size={12} />
            AI 匹配理由
          </p>
          <p className="text-indigo-700 text-sm">{matchReason}</p>
        </div>

        {/* My application status */}
        {myApp && (
          <div className="mt-3 p-3 bg-blue-50 rounded-xl flex items-center justify-between">
            <p className="text-blue-700 text-sm font-medium">你已报名此社团</p>
            <StatusBadge status={myApp.status} />
          </div>
        )}
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-2 gap-3 px-4 mt-4">
        <div className="bg-white rounded-xl p-3 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <Users size={16} className="text-indigo-500" />
            <span className="text-xs text-gray-500">成员规模</span>
          </div>
          <p className="font-bold text-gray-800">{club.memberCount} 人</p>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <Clock size={16} className="text-indigo-500" />
            <span className="text-xs text-gray-500">时间投入</span>
          </div>
          <p className="font-bold text-gray-800">{club.timeDemand}</p>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <Calendar size={16} className="text-indigo-500" />
            <span className="text-xs text-gray-500">活动频率</span>
          </div>
          <p className="text-sm font-medium text-gray-800">{club.activityFrequency}</p>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            {club.needInterview ? (
              <CheckCircle size={16} className="text-yellow-500" />
            ) : (
              <XCircle size={16} className="text-green-500" />
            )}
            <span className="text-xs text-gray-500">面试要求</span>
          </div>
          <p className="text-sm font-medium text-gray-800">
            {club.needInterview ? '需要面试' : '无需面试'}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="mx-4 mt-4 bg-white rounded-2xl p-4 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-2">社团简介</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{club.fullDescription}</p>
      </div>

      {/* Requirements */}
      <div className="mx-4 mt-3 bg-white rounded-2xl p-4 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-2">招新要求</h3>
        <p className="text-gray-600 text-sm">{club.recruitRequirement}</p>
        <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
          <Calendar size={14} />
          <span>截止日期：{club.recruitDeadline}</span>
        </div>
        <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
          <Users size={14} />
          <span>招募名额：{club.maxRecruit} 人</span>
        </div>
      </div>

      {/* Tags */}
      <div className="mx-4 mt-3 bg-white rounded-2xl p-4 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
          <Tag size={16} />
          社团标签
        </h3>
        <div className="flex flex-wrap gap-2">
          {club.tags.map((tag) => (
            <Badge key={tag} variant="purple">{tag}</Badge>
          ))}
          {club.skillTags.map((tag) => (
            <Badge key={tag} variant="gray">{tag}</Badge>
          ))}
        </div>
      </div>

      {/* Similar clubs */}
      {similarClubs.length > 0 && (
        <div className="mx-4 mt-4">
          <h3 className="font-bold text-gray-800 mb-3">相似社团推荐</h3>
          <div className="space-y-2">
            {similarClubs.map((c) => (
              <button
                key={c.id}
                onClick={() => navigate(`/student/club/${c.id}`)}
                className="w-full bg-white rounded-xl p-3 shadow-sm flex items-center gap-3 text-left hover:shadow-md transition-shadow"
              >
                <ClubAvatar name={c.name} avatar={c.avatar} avatarColor={c.avatarColor} size="sm" />
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">{c.name}</p>
                  <p className="text-gray-500 text-xs">{c.description}</p>
                </div>
                <MatchBadge score={c.matchScore} size="sm" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Fixed bottom bar */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4">
        {myApp ? (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">申请状态</p>
              <StatusBadge status={myApp.status} />
            </div>
            <button
              onClick={() => navigate('/student/my-applications')}
              className="px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl text-sm hover:bg-gray-200"
            >
              查看申请
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate(`/student/apply/${club.id}`)}
            disabled={!canApply}
            className={`w-full py-3.5 font-semibold rounded-xl text-base transition-colors ${
              canApply
                ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                : 'bg-gray-200 text-gray-400'
            }`}
          >
            {club.recruitStatus === '招新中' ? '立即报名' : club.recruitStatus}
          </button>
        )}
      </div>
    </div>
  );
};
