import React, { useState } from 'react';
import { Plus, Calendar, MapPin, Users, Clock, Check, X } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockStudents } from '../../data/mockStudents';
import { mockInterviewSlots } from '../../data/mockApplications';
import { StatusBadge } from '../../components/shared/StatusBadge';
import type { InterviewSlot } from '../../types';

export const Interview: React.FC = () => {
  const { currentClubId, applications, updateApplicationStatus } = useAppStore();

  const [slots, setSlots] = useState<InterviewSlot[]>(
    mockInterviewSlots.filter((s) => s.clubId === currentClubId)
  );
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSlot, setNewSlot] = useState({
    date: '',
    timeRange: '',
    location: '',
    capacity: 10,
  });

  // Candidates waiting to be invited to interview
  const pendingCandidates = applications.filter(
    (a) => a.clubId === currentClubId && (a.status === '待邀约面试' || a.status === '待预约面试' || a.status === '已预约' || a.status === '面试完成')
  );

  const handleAddSlot = () => {
    if (!newSlot.date || !newSlot.timeRange || !newSlot.location) return;
    const slot: InterviewSlot = {
      id: `slot-${Date.now()}`,
      clubId: currentClubId,
      ...newSlot,
      booked: 0,
    };
    setSlots([...slots, slot]);
    setNewSlot({ date: '', timeRange: '', location: '', capacity: 10 });
    setShowAddForm(false);
  };

  const handleMarkResult = (appId: string, result: '已录取' | '未通过' | '候补') => {
    updateApplicationStatus(appId, result);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">面试管理</h1>
          <p className="text-gray-500 text-sm mt-1">管理面试时间段和面试结果</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700"
        >
          <Plus size={16} />
          添加时间段
        </button>
      </div>

      {/* Add slot form */}
      {showAddForm && (
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6 border-2 border-purple-200">
          <h2 className="font-bold text-gray-800 mb-4">新建面试时间段</h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">面试日期</label>
              <input
                type="date"
                value={newSlot.date}
                onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">时间段</label>
              <input
                type="text"
                value={newSlot.timeRange}
                onChange={(e) => setNewSlot({ ...newSlot, timeRange: e.target.value })}
                placeholder="如：14:00-18:00"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">面试地点</label>
              <input
                type="text"
                value={newSlot.location}
                onChange={(e) => setNewSlot({ ...newSlot, location: e.target.value })}
                placeholder="如：计算机学院A201"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">容纳人数</label>
              <input
                type="number"
                value={newSlot.capacity}
                onChange={(e) => setNewSlot({ ...newSlot, capacity: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                min={1}
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAddSlot}
              className="px-5 py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700 flex items-center gap-2"
            >
              <Check size={16} />
              确认添加
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-5 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <X size={16} />
              取消
            </button>
          </div>
        </div>
      )}

      {/* Time slots */}
      <div className="mb-6">
        <h2 className="font-bold text-gray-700 mb-3">面试时间段</h2>
        {slots.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 shadow-sm text-center text-gray-400">
            <Calendar size={32} className="mx-auto mb-2 text-gray-300" />
            <p>暂无面试时间段，点击右上角添加</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {slots.map((slot) => {
              const remaining = slot.capacity - slot.booked;
              const isFull = remaining <= 0;
              return (
                <div key={slot.id} className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-gray-800 text-sm">{slot.date}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        isFull ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                      }`}
                    >
                      {isFull ? '已满' : `余 ${remaining} 位`}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-gray-400" />
                      {slot.timeRange}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-gray-400" />
                      {slot.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={14} className="text-gray-400" />
                      {slot.booked}/{slot.capacity} 人
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-3 w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${isFull ? 'bg-red-500' : 'bg-purple-500'}`}
                      style={{ width: `${(slot.booked / slot.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Candidate interview tracking */}
      <div>
        <h2 className="font-bold text-gray-700 mb-3">候选人面试进度</h2>
        {pendingCandidates.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 shadow-sm text-center text-gray-400">
            <p>暂无处于面试流程中的候选人</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
            <div className="min-w-[560px]">
            <div className="grid grid-cols-10 gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase">
              <div className="col-span-2">姓名</div>
              <div className="col-span-2">学院</div>
              <div className="col-span-2">状态</div>
              <div className="col-span-2">面试时间</div>
              <div className="col-span-2">操作</div>
            </div>
            {pendingCandidates.map((app) => {
              const student = mockStudents.find((s) => s.id === app.studentId);
              return (
                <div key={app.id} className="grid grid-cols-10 gap-2 px-4 py-3 border-b border-gray-50 items-center hover:bg-gray-50">
                  <div className="col-span-2 font-medium text-gray-800 text-sm">{student?.name || '未知'}</div>
                  <div className="col-span-2 text-sm text-gray-500">{student?.college}</div>
                  <div className="col-span-2">
                    <StatusBadge status={app.status} />
                  </div>
                  <div className="col-span-2 text-xs text-gray-500">
                    {app.interviewTime || '-'}
                    {app.interviewLocation && <div>{app.interviewLocation}</div>}
                  </div>
                  <div className="col-span-2 flex gap-1">
                    {app.status === '面试完成' && (
                      <>
                        <button
                          onClick={() => handleMarkResult(app.id, '已录取')}
                          className="px-2 py-1 bg-green-500 text-white rounded-lg text-xs font-medium"
                        >
                          录取
                        </button>
                        <button
                          onClick={() => handleMarkResult(app.id, '候补')}
                          className="px-2 py-1 bg-orange-500 text-white rounded-lg text-xs font-medium"
                        >
                          候补
                        </button>
                        <button
                          onClick={() => handleMarkResult(app.id, '未通过')}
                          className="px-2 py-1 bg-red-500 text-white rounded-lg text-xs font-medium"
                        >
                          淘汰
                        </button>
                      </>
                    )}
                    {app.status === '已预约' && (
                      <button
                        onClick={() => updateApplicationStatus(app.id, '面试完成')}
                        className="px-2 py-1 bg-teal-500 text-white rounded-lg text-xs font-medium"
                      >
                        标记完成
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            </div>{/* min-w */}
            </div>{/* overflow-x-auto */}
          </div>
        )}
      </div>
    </div>
  );
};
