import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp, ArrowUpDown } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockStudents } from '../../data/mockStudents';
import { mockClubs } from '../../data/mockClubs';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { MatchBadge } from '../../components/shared/MatchBadge';
import type { Application } from '../../types';

type SortKey = 'matchScore' | 'submitTime';

const STATUS_ACTIONS: Record<string, Array<{ label: string; status: Application['status']; color: string }>> = {
  '已提交': [
    { label: '开始审核', status: '审核中', color: 'bg-blue-500 text-white' },
  ],
  '审核中': [
    { label: '通过→待邀约', status: '待邀约面试', color: 'bg-purple-500 text-white' },
    { label: '候补', status: '候补', color: 'bg-orange-500 text-white' },
    { label: '淘汰', status: '未通过', color: 'bg-red-500 text-white' },
  ],
  '待邀约面试': [
    { label: '发起面试邀请', status: '待预约面试', color: 'bg-indigo-500 text-white' },
    { label: '候补', status: '候补', color: 'bg-orange-500 text-white' },
    { label: '淘汰', status: '未通过', color: 'bg-red-500 text-white' },
  ],
  '待预约面试': [],
  '已预约': [
    { label: '面试完成', status: '面试完成', color: 'bg-teal-500 text-white' },
    { label: '失约', status: '已失约', color: 'bg-gray-500 text-white' },
  ],
  '面试完成': [
    { label: '录取', status: '已录取', color: 'bg-green-500 text-white' },
    { label: '候补', status: '候补', color: 'bg-orange-500 text-white' },
    { label: '淘汰', status: '未通过', color: 'bg-red-500 text-white' },
  ],
  '候补': [
    { label: '录取', status: '已录取', color: 'bg-green-500 text-white' },
    { label: '淘汰', status: '未通过', color: 'bg-red-500 text-white' },
  ],
};

export const Candidates: React.FC = () => {
  const { currentClubId, applications, updateApplicationStatus } = useAppStore();
  const club = mockClubs.find((c) => c.id === currentClubId);

  const [search, setSearch] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('全部');
  const [statusFilter, setStatusFilter] = useState('全部');
  const [sortKey, setSortKey] = useState<SortKey>('matchScore');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const clubApps = useMemo(() => {
    return applications.filter((a) => a.clubId === currentClubId);
  }, [applications, currentClubId]);

  const colleges = useMemo(() => {
    const set = new Set(
      clubApps.map((a) => mockStudents.find((s) => s.id === a.studentId)?.college || '').filter(Boolean)
    );
    return ['全部', ...set];
  }, [clubApps]);

  const statuses = useMemo(() => {
    const set = new Set(clubApps.map((a) => a.status));
    return ['全部', ...set];
  }, [clubApps]);

  const filtered = useMemo(() => {
    let list = clubApps.map((app) => {
      const student = mockStudents.find((s) => s.id === app.studentId)!;
      return { app, student };
    });

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(({ student }) => student.name.toLowerCase().includes(q));
    }
    if (collegeFilter !== '全部') {
      list = list.filter(({ student }) => student.college === collegeFilter);
    }
    if (statusFilter !== '全部') {
      list = list.filter(({ app }) => app.status === statusFilter);
    }

    list.sort((a, b) => {
      let diff = 0;
      if (sortKey === 'matchScore') diff = a.app.matchScore - b.app.matchScore;
      else diff = a.app.submitTime.localeCompare(b.app.submitTime);
      return sortDir === 'desc' ? -diff : diff;
    });

    return list;
  }, [clubApps, search, collegeFilter, statusFilter, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleBatchAction = (status: Application['status']) => {
    selectedIds.forEach((id) => updateApplicationStatus(id, status));
    setSelectedIds(new Set());
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">候选人管理</h1>
          <p className="text-gray-500 text-sm mt-1">{club?.name} · 共 {clubApps.length} 位候选人</p>
        </div>
        <div className="flex gap-2 text-sm">
          <span className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg font-medium">
            招募名额：{club?.maxRecruit}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
        <div className="flex gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索姓名..."
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <select
            value={collegeFilter}
            onChange={(e) => setCollegeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {colleges.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Batch actions */}
      {selectedIds.size > 0 && (
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 mb-4 flex items-center gap-3">
          <span className="text-purple-700 text-sm font-medium">
            已选 {selectedIds.size} 人
          </span>
          <button
            onClick={() => handleBatchAction('审核中')}
            className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-medium"
          >
            批量审核
          </button>
          <button
            onClick={() => handleBatchAction('未通过')}
            className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-medium"
          >
            批量淘汰
          </button>
          <button onClick={() => setSelectedIds(new Set())} className="ml-auto text-gray-400 text-sm">
            取消
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
        <div className="min-w-[760px]">
        {/* Table header */}
        <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase">
          <div className="col-span-1">
            <input
              type="checkbox"
              onChange={(e) => {
                if (e.target.checked) setSelectedIds(new Set(filtered.map(({ app }) => app.id)));
                else setSelectedIds(new Set());
              }}
              checked={selectedIds.size === filtered.length && filtered.length > 0}
              className="accent-purple-600"
            />
          </div>
          <div className="col-span-2">姓名</div>
          <div className="col-span-2">学院</div>
          <div className="col-span-2">
            <button
              onClick={() => toggleSort('matchScore')}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              匹配度
              <ArrowUpDown size={12} />
            </button>
          </div>
          <div className="col-span-2">
            <button
              onClick={() => toggleSort('submitTime')}
              className="flex items-center gap-1 hover:text-purple-600"
            >
              报名时间
              <ArrowUpDown size={12} />
            </button>
          </div>
          <div className="col-span-2">状态</div>
          <div className="col-span-1">操作</div>
        </div>

        {/* Table rows */}
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-400">暂无候选人</div>
        ) : (
          filtered.map(({ app, student }) => {
            const isExpanded = expandedId === app.id;
            const actions = STATUS_ACTIONS[app.status] || [];
            return (
              <div key={app.id} className="border-b border-gray-50 last:border-0">
                <div className="grid grid-cols-12 gap-2 px-4 py-3 items-center hover:bg-gray-50 transition-colors">
                  <div className="col-span-1">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(app.id)}
                      onChange={() => toggleSelect(app.id)}
                      className="accent-purple-600"
                    />
                  </div>
                  <div className="col-span-2">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : app.id)}
                      className="flex items-center gap-1 font-medium text-gray-800 text-sm hover:text-purple-600"
                    >
                      {student?.name || '未知'}
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                    <p className="text-xs text-gray-400">{student?.grade}</p>
                  </div>
                  <div className="col-span-2 text-sm text-gray-600 truncate">{student?.college}</div>
                  <div className="col-span-2">
                    <MatchBadge score={app.matchScore} size="sm" />
                  </div>
                  <div className="col-span-2 text-xs text-gray-500">{app.submitTime}</div>
                  <div className="col-span-2">
                    <StatusBadge status={app.status} />
                  </div>
                  <div className="col-span-1 flex items-center">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : app.id)}
                      className="text-xs text-purple-600 underline-offset-2 hover:underline whitespace-nowrap"
                    >
                      {isExpanded ? '收起' : '操作'}
                    </button>
                  </div>
                </div>

                {/* Expanded detail */}
                {isExpanded && (
                  <div className="px-4 pb-4 bg-purple-50/30 border-t border-purple-100">
                    <div className="grid grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-1">学生兴趣</p>
                        <div className="flex flex-wrap gap-1">
                          {student?.interests.map((i) => (
                            <span key={i} className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                              {i}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500 mb-1">技能标签</p>
                        <div className="flex flex-wrap gap-1">
                          {student?.skills.map((s) => (
                            <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    {app.customAnswers.length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-semibold text-gray-500 mb-2">申请回答</p>
                        {app.customAnswers.map((ans, i) => (
                          <div key={i} className="mb-2">
                            <p className="text-xs text-gray-400">Q{i + 1}: {club?.customQuestions?.[i]}</p>
                            <p className="text-sm text-gray-700 bg-white rounded-lg p-2 mt-1">{ans || '(未填写)'}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="mt-3 p-2 bg-indigo-50 rounded-lg">
                      <p className="text-xs text-indigo-600 font-semibold">AI 匹配理由</p>
                      <p className="text-sm text-indigo-700 mt-0.5">{app.matchReason}</p>
                    </div>
                    {/* All actions */}
                    {actions.length > 0 && (
                      <div className="mt-3 flex gap-2">
                        {actions.map((action) => (
                          <button
                            key={action.status}
                            onClick={() => updateApplicationStatus(app.id, action.status)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${action.color}`}
                          >
                            {action.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
        </div>{/* min-w */}
        </div>{/* overflow-x-auto */}
      </div>
    </div>
  );
};
