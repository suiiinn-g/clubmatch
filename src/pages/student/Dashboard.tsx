import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, ChevronRight, Users, Clock } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockClubs } from '../../data/mockClubs';
import { getRecommendedClubs } from '../../utils/matchEngine';
import { MatchBadge } from '../../components/shared/MatchBadge';
import { ClubAvatar } from '../../components/shared/ClubAvatar';
import { Badge } from '../../components/ui/Badge';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const currentStudent = useAppStore((s) => s.currentStudent);
  const applications = useAppStore((s) => s.applications);

  const recommendedClubs = useMemo(
    () => getRecommendedClubs(currentStudent, mockClubs),
    [currentStudent]
  );

  const myAppsCount = applications.filter((a) => a.studentId === currentStudent.id).length;
  const topClubs = recommendedClubs.slice(0, 6);

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Banner */}
      <div
        className="px-4 pt-6 pb-8"
        style={{
          background: 'linear-gradient(135deg, #534AB7 0%, #7C3AED 100%)',
        }}
      >
        <p className="text-indigo-200 text-sm mb-1">
          你好，{currentStudent.name} 👋
        </p>
        <h2 className="text-white text-2xl font-bold mb-4">
          为你匹配了 <span className="text-yellow-300">{recommendedClubs.length}</span> 个社团
        </h2>
        {/* Search bar */}
        <button
          onClick={() => navigate('/student/square')}
          className="w-full bg-white/20 backdrop-blur-sm text-white/70 flex items-center gap-2 px-4 py-3 rounded-xl text-sm hover:bg-white/30 transition-colors"
        >
          <Search size={18} />
          搜索社团...
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 px-4 -mt-4">
        <div className="bg-white rounded-xl p-3 shadow-sm text-center">
          <p className="text-2xl font-bold text-indigo-600">{recommendedClubs.length}</p>
          <p className="text-xs text-gray-500">匹配社团</p>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm text-center">
          <p className="text-2xl font-bold text-green-600">{myAppsCount}</p>
          <p className="text-xs text-gray-500">已报名</p>
        </div>
        <div className="bg-white rounded-xl p-3 shadow-sm text-center">
          <p className="text-2xl font-bold text-purple-600">
            {recommendedClubs[0]?.matchScore || 0}%
          </p>
          <p className="text-xs text-gray-500">最高匹配</p>
        </div>
      </div>

      {/* Recommended section */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-indigo-600" />
            <h3 className="text-base font-bold text-gray-800">智能推荐</h3>
          </div>
          <button
            onClick={() => navigate('/student/square')}
            className="flex items-center gap-1 text-indigo-600 text-sm font-medium"
          >
            全部
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="space-y-3">
          {topClubs.map((club) => {
            const myApp = applications.find(
              (a) => a.clubId === club.id && a.studentId === currentStudent.id
            );
            return (
              <button
                key={club.id}
                onClick={() => navigate(`/student/club/${club.id}`)}
                className="w-full bg-white rounded-2xl p-4 shadow-sm flex items-start gap-3 text-left hover:shadow-md transition-shadow"
              >
                <ClubAvatar
                  name={club.name}
                  avatar={club.avatar}
                  avatarColor={club.avatarColor}
                  size="md"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-gray-800 text-sm">{club.name}</span>
                    <MatchBadge score={club.matchScore} size="sm" />
                  </div>
                  <p className="text-gray-500 text-xs line-clamp-1 mb-2">{club.description}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    {club.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="gray" size="sm">{tag}</Badge>
                    ))}
                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                      <Users size={11} />
                      {club.memberCount}人
                    </div>
                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                      <Clock size={11} />
                      {club.timeDemand}
                    </div>
                  </div>
                  {myApp && (
                    <div className="mt-2">
                      <Badge variant="info" size="sm">已报名 · {myApp.status}</Badge>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => navigate('/student/square')}
          className="w-full mt-4 py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 text-sm hover:border-indigo-400 hover:text-indigo-600 transition-colors"
        >
          查看全部 {recommendedClubs.length} 个推荐社团
        </button>
      </div>

      {/* Match reason tip */}
      {recommendedClubs[0] && (
        <div className="mx-4 mt-4 mb-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <p className="text-indigo-600 text-xs font-semibold mb-1">AI推荐理由</p>
          <p className="text-indigo-700 text-sm">{recommendedClubs[0].matchReason}</p>
        </div>
      )}
    </div>
  );
};
