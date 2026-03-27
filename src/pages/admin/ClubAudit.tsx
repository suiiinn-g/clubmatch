import React, { useState } from 'react';
import { Search, Eye, Check, X, AlertTriangle, RotateCcw } from 'lucide-react';
import { mockClubs } from '../../data/mockClubs';
import { ClubAvatar } from '../../components/shared/ClubAvatar';

type AuditStatus = '待审核' | '已通过' | '已驳回' | '已暂停';

interface AuditRecord {
  clubId: string;
  submitter: string;
  submitTime: string;
  status: AuditStatus;
  reason?: string;
}

const INITIAL_RECORDS: AuditRecord[] = mockClubs.map((club, i) => ({
  clubId: club.id,
  submitter: ['社联主席', '负责人', '会长'][i % 3],
  submitTime: `2026-08-${String(20 + (i % 10)).padStart(2, '0')} 10:00`,
  status: i < 2 ? '待审核' : i < 8 ? '已通过' : '已驳回',
}));

const STATUS_COLORS: Record<AuditStatus, string> = {
  待审核: 'bg-yellow-50 text-yellow-700',
  已通过: 'bg-green-50 text-green-700',
  已驳回: 'bg-red-50 text-red-700',
  已暂停: 'bg-gray-50 text-gray-600',
};

export const ClubAudit: React.FC = () => {
  const [records, setRecords] = useState<AuditRecord[]>(INITIAL_RECORDS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<AuditStatus | '全部'>('全部');
  const [selectedClubId, setSelectedClubId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectTargetId, setRejectTargetId] = useState<string | null>(null);

  const filtered = records.filter((r) => {
    const club = mockClubs.find((c) => c.id === r.clubId)!;
    const matchSearch = club.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === '全部' || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleApprove = (clubId: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.clubId === clubId ? { ...r, status: '已通过' } : r))
    );
  };

  const handleReject = () => {
    if (!rejectTargetId) return;
    setRecords((prev) =>
      prev.map((r) =>
        r.clubId === rejectTargetId ? { ...r, status: '已驳回', reason: rejectReason } : r
      )
    );
    setShowRejectModal(false);
    setRejectReason('');
    setRejectTargetId(null);
  };

  const handleSuspend = (clubId: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.clubId === clubId ? { ...r, status: '已暂停' } : r))
    );
  };

  const handleRestore = (clubId: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.clubId === clubId ? { ...r, status: '已通过' } : r))
    );
  };

  const selectedClub = selectedClubId ? mockClubs.find((c) => c.id === selectedClubId) : null;
  const selectedRecord = selectedClubId ? records.find((r) => r.clubId === selectedClubId) : null;

  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-6">
      {/* Main table */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">社团审核</h1>
            <p className="text-gray-500 text-sm mt-1">管理社团入驻申请</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4 space-y-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索社团名称..."
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-0.5">
            {(['全部', '待审核', '已通过', '已驳回', '已暂停'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`flex-shrink-0 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  statusFilter === s
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
         <div className="overflow-x-auto">
          <div className="min-w-[480px]">
          <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase">
            <div className="col-span-3">社团</div>
            <div className="col-span-2">负责人</div>
            <div className="col-span-3">提交时间</div>
            <div className="col-span-2">状态</div>
            <div className="col-span-2">操作</div>
          </div>
          {filtered.map(({ clubId, submitter, submitTime, status }) => {
            const club = mockClubs.find((c) => c.id === clubId)!;
            return (
              <div
                key={clubId}
                className={`grid grid-cols-12 gap-2 px-4 py-3 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors ${
                  selectedClubId === clubId ? 'bg-teal-50' : ''
                }`}
              >
                <div className="col-span-3 flex items-center gap-2">
                  <ClubAvatar name={club.name} avatar={club.avatar} avatarColor={club.avatarColor} size="sm" />
                  <span className="font-medium text-gray-800 text-sm">{club.name}</span>
                </div>
                <div className="col-span-2 text-sm text-gray-600">{submitter}</div>
                <div className="col-span-3 text-xs text-gray-500">{submitTime}</div>
                <div className="col-span-2">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[status]}`}>
                    {status}
                  </span>
                </div>
                <div className="col-span-2 flex gap-1">
                  <button
                    onClick={() => setSelectedClubId(selectedClubId === clubId ? null : clubId)}
                    className="p-1.5 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg"
                    title="查看详情"
                  >
                    <Eye size={15} />
                  </button>
                  {status === '待审核' && (
                    <>
                      <button
                        onClick={() => handleApprove(clubId)}
                        className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                        title="通过"
                      >
                        <Check size={15} />
                      </button>
                      <button
                        onClick={() => {
                          setRejectTargetId(clubId);
                          setShowRejectModal(true);
                        }}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                        title="驳回"
                      >
                        <X size={15} />
                      </button>
                    </>
                  )}
                  {status === '已通过' && (
                    <button
                      onClick={() => handleSuspend(clubId)}
                      className="p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg"
                      title="暂停"
                    >
                      <AlertTriangle size={15} />
                    </button>
                  )}
                  {status === '已暂停' && (
                    <button
                      onClick={() => handleRestore(clubId)}
                      className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"
                      title="恢复"
                    >
                      <RotateCcw size={15} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          </div>{/* min-w */}
         </div>{/* overflow-x-auto */}
        </div>
      </div>

      {/* Detail panel */}
      {selectedClub && selectedRecord && (
        <div className="w-full md:w-80 md:flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-6">
            <h2 className="font-bold text-gray-800 mb-4">社团详情</h2>
            <div className="flex items-center gap-3 mb-4">
              <ClubAvatar
                name={selectedClub.name}
                avatar={selectedClub.avatar}
                avatarColor={selectedClub.avatarColor}
                size="md"
              />
              <div>
                <p className="font-bold text-gray-800">{selectedClub.name}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[selectedRecord.status]}`}>
                  {selectedRecord.status}
                </span>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-gray-400 mb-0.5">社团简介</p>
                <p className="text-gray-700 text-xs">{selectedClub.description}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">成员规模</p>
                <p className="text-gray-700">{selectedClub.memberCount} 人</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">活动频率</p>
                <p className="text-gray-700">{selectedClub.activityFrequency}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">招新要求</p>
                <p className="text-gray-700 text-xs">{selectedClub.recruitRequirement}</p>
              </div>
            </div>
            {selectedRecord.status === '待审核' && (
              <div className="mt-4 space-y-2">
                <button
                  onClick={() => handleApprove(selectedClub.id)}
                  className="w-full py-2 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 flex items-center justify-center gap-2"
                >
                  <Check size={16} />
                  审核通过
                </button>
                <button
                  onClick={() => {
                    setRejectTargetId(selectedClub.id);
                    setShowRejectModal(true);
                  }}
                  className="w-full py-2 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 flex items-center justify-center gap-2"
                >
                  <X size={16} />
                  驳回申请
                </button>
              </div>
            )}
            {selectedRecord.status === '已暂停' && (
              <div className="mt-4">
                <button
                  onClick={() => handleRestore(selectedClub.id)}
                  className="w-full py-2 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 flex items-center justify-center gap-2"
                >
                  <RotateCcw size={16} />
                  恢复社团
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reject modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 shadow-xl w-96">
            <h3 className="font-bold text-gray-800 mb-3">驳回原因</h3>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={4}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-400 resize-none mb-4"
              placeholder="请输入驳回原因..."
            />
            <div className="flex gap-3">
              <button
                onClick={handleReject}
                className="flex-1 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600"
              >
                确认驳回
              </button>
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason('');
                  setRejectTargetId(null);
                }}
                className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
