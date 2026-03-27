import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, Users, Clock } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockClubs } from '../../data/mockClubs';
import { calculateMatchScore } from '../../utils/matchEngine';
import { MatchBadge } from '../../components/shared/MatchBadge';
import { ClubAvatar } from '../../components/shared/ClubAvatar';
import { Badge } from '../../components/ui/Badge';

const FILTERS = ['全部', '表演艺术', '音乐', '编程技术', '体育运动', '学术', '公益服务'];
const SORTS = [
  { value: 'match', label: '推荐度' },
  { value: 'member', label: '热门度' },
  { value: 'recruiting', label: '招新中优先' },
];

export const Square: React.FC = () => {
  const navigate = useNavigate();
  const currentStudent = useAppStore((s) => s.currentStudent);
  const applications = useAppStore((s) => s.applications);

  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('全部');
  const [sortBy, setSortBy] = useState('match');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const clubs = useMemo(() => {
    let list = mockClubs.map((club) => ({
      ...club,
      matchScore: calculateMatchScore(currentStudent, club),
    }));

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q)) ||
          c.description.toLowerCase().includes(q)
      );
    }

    if (activeFilter !== '全部') {
      list = list.filter(
        (c) =>
          c.tags.some((t) =>
            t.toLowerCase().includes(activeFilter.toLowerCase())
          ) ||
          c.name.includes(activeFilter)
      );
    }

    if (sortBy === 'match') {
      list.sort((a, b) => b.matchScore - a.matchScore);
    } else if (sortBy === 'member') {
      list.sort((a, b) => b.memberCount - a.memberCount);
    } else if (sortBy === 'recruiting') {
      list.sort((a, b) => {
        if (a.recruitStatus === '招新中' && b.recruitStatus !== '招新中') return -1;
        if (a.recruitStatus !== '招新中' && b.recruitStatus === '招新中') return 1;
        return b.matchScore - a.matchScore;
      });
    }

    return list;
  }, [search, activeFilter, sortBy, currentStudent]);

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Search bar */}
      <div className="bg-white px-4 py-3 sticky top-0 z-10 border-b border-gray-100">
        <div className="relative mb-3">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="搜索社团名称或标签..."
          />
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeFilter === f
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Sort bar */}
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-sm text-gray-500">共 {clubs.length} 个社团</span>
        <div className="relative">
          <button
            onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center gap-1 text-sm text-gray-600 hover:text-indigo-600"
          >
            <SlidersHorizontal size={16} />
            {SORTS.find((s) => s.value === sortBy)?.label}
          </button>
          {showSortMenu && (
            <div className="absolute right-0 top-8 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-20 min-w-32">
              {SORTS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => {
                    setSortBy(s.value);
                    setShowSortMenu(false);
                  }}
                  className={`w-full px-4 py-2 text-sm text-left hover:bg-gray-50 ${
                    sortBy === s.value ? 'text-indigo-600 font-medium' : 'text-gray-700'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Club list */}
      <div className="px-4 space-y-3 pb-4">
        {clubs.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-sm">没有找到相关社团</p>
          </div>
        ) : (
          clubs.map((club) => {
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
                    {club.recruitStatus === '招新中' ? (
                      <Badge variant="success" size="sm">招新中</Badge>
                    ) : (
                      <Badge variant="gray" size="sm">{club.recruitStatus}</Badge>
                    )}
                  </div>
                  {myApp && (
                    <div className="mt-2">
                      <Badge variant="info" size="sm">已报名 · {myApp.status}</Badge>
                    </div>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
