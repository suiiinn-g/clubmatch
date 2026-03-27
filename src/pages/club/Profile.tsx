import React, { useState } from 'react';
import { Save, Plus, X, Check } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockClubs } from '../../data/mockClubs';

const TAG_OPTIONS = ['表演艺术', '音乐演奏', '视觉创意', '编程技术', '硬件开发', '体育运动', '文学阅读', '商业思维', '公益服务', '学术竞赛', '人工智能', '创意表达'];

export const Profile: React.FC = () => {
  const currentClubId = useAppStore((s) => s.currentClubId);
  const club = mockClubs.find((c) => c.id === currentClubId)!;

  const [form, setForm] = useState({
    name: club.name,
    description: club.description,
    fullDescription: club.fullDescription,
    recruitRequirement: club.recruitRequirement,
    recruitDeadline: club.recruitDeadline,
    maxRecruit: club.maxRecruit,
    needInterview: club.needInterview,
    activityFrequency: club.activityFrequency,
    timeDemand: club.timeDemand as '轻度' | '中度' | '重度',
    tags: [...club.tags],
    customQuestions: [...club.customQuestions],
  });
  const [saved, setSaved] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleTag = (tag: string) => {
    setForm((f) => ({
      ...f,
      tags: f.tags.includes(tag) ? f.tags.filter((t) => t !== tag) : [...f.tags, tag],
    }));
  };

  const addQuestion = () => {
    if (!newQuestion.trim() || form.customQuestions.length >= 3) return;
    setForm((f) => ({ ...f, customQuestions: [...f.customQuestions, newQuestion.trim()] }));
    setNewQuestion('');
  };

  const removeQuestion = (i: number) => {
    setForm((f) => ({ ...f, customQuestions: f.customQuestions.filter((_, idx) => idx !== i) }));
  };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">社团主页</h1>
          <p className="text-gray-500 text-sm mt-1">管理社团信息和招新设置</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
            saved ? 'bg-green-500 text-white' : 'bg-purple-600 text-white hover:bg-purple-700'
          }`}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? '已保存' : '保存更改'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Basic info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">基本信息</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">社团名称</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">简短描述</label>
              <input
                type="text"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="一句话介绍社团"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">社团详细介绍</label>
              <textarea
                value={form.fullDescription}
                onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
                rows={5}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">活动频率</label>
              <input
                type="text"
                value={form.activityFrequency}
                onChange={(e) => setForm({ ...form, activityFrequency: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">类型标签</h2>
          <div className="flex flex-wrap gap-2">
            {TAG_OPTIONS.map((tag) => {
              const selected = form.tags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-all ${
                    selected
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-200 text-gray-600 hover:border-purple-300'
                  }`}
                >
                  {selected && <Check size={12} className="inline mr-1" />}
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Recruit settings */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">招新设置</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">招新要求</label>
              <textarea
                value={form.recruitRequirement}
                onChange={(e) => setForm({ ...form, recruitRequirement: e.target.value })}
                rows={3}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="min-w-0 overflow-hidden">
                <label className="block text-sm font-medium text-gray-700 mb-1">招新截止日期</label>
                <input
                  type="date"
                  value={form.recruitDeadline}
                  onChange={(e) => setForm({ ...form, recruitDeadline: e.target.value })}
                  className="w-full max-w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
                />
              </div>
              <div className="min-w-0 overflow-hidden">
                <label className="block text-sm font-medium text-gray-700 mb-1">招募名额</label>
                <input
                  type="number"
                  value={form.maxRecruit}
                  onChange={(e) => setForm({ ...form, maxRecruit: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  min={1}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">时间投入要求</label>
              <div className="flex gap-3">
                {(['轻度', '中度', '重度'] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setForm({ ...form, timeDemand: level })}
                    className={`flex-1 py-2 rounded-xl text-sm font-medium border-2 transition-all ${
                      form.timeDemand === level
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 text-gray-600 hover:border-purple-300'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-700">需要面试</p>
                <p className="text-xs text-gray-500">开启后候选人需预约面试时间</p>
              </div>
              <button
                onClick={() => setForm((f) => ({ ...f, needInterview: !f.needInterview }))}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  form.needInterview ? 'bg-purple-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow ${
                    form.needInterview ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Custom questions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800">自定义问题</h2>
            <span className="text-xs text-gray-400">{form.customQuestions.length}/3</span>
          </div>
          <div className="space-y-2 mb-3">
            {form.customQuestions.map((q, i) => (
              <div key={i} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                <span className="text-xs text-gray-400 font-bold w-5">Q{i + 1}</span>
                <span className="flex-1 text-sm text-gray-700">{q}</span>
                <button
                  onClick={() => removeQuestion(i)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
          {form.customQuestions.length < 3 && (
            <div className="flex gap-2">
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addQuestion()}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="输入问题内容..."
              />
              <button
                onClick={addQuestion}
                className="px-4 py-2 bg-purple-600 text-white rounded-xl text-sm hover:bg-purple-700 flex items-center gap-1"
              >
                <Plus size={16} />
                添加
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
