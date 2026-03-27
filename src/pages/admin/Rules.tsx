import React, { useState } from 'react';
import { Save, Check, Info } from 'lucide-react';

interface RulesConfig {
  recruitStartDate: string;
  recruitEndDate: string;
  maxApplicationsPerStudent: number;
  requireStrictAuth: boolean;
  allowWithdraw: boolean;
  matchWeightInterest: number;
  matchWeightTime: number;
  matchWeightSkill: number;
  matchWeightPersonality: number;
}

const DEFAULT_CONFIG: RulesConfig = {
  recruitStartDate: '2026-09-01',
  recruitEndDate: '2026-10-15',
  maxApplicationsPerStudent: 5,
  requireStrictAuth: true,
  allowWithdraw: true,
  matchWeightInterest: 40,
  matchWeightTime: 20,
  matchWeightSkill: 20,
  matchWeightPersonality: 10,
};

export const Rules: React.FC = () => {
  const [config, setConfig] = useState<RulesConfig>(DEFAULT_CONFIG);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const totalWeight =
    config.matchWeightInterest +
    config.matchWeightTime +
    config.matchWeightSkill +
    config.matchWeightPersonality;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">规则配置</h1>
          <p className="text-gray-500 text-sm mt-1">全局招新规则与匹配算法配置</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
            saved ? 'bg-green-500 text-white' : 'bg-teal-600 text-white hover:bg-teal-700'
          }`}
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? '已保存' : '保存配置'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Recruit time window */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">招新时间窗口</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="min-w-0 overflow-hidden">
              <label className="block text-sm font-medium text-gray-700 mb-1">招新开始时间</label>
              <input
                type="date"
                value={config.recruitStartDate}
                onChange={(e) => setConfig({ ...config, recruitStartDate: e.target.value })}
                className="w-full max-w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none"
              />
            </div>
            <div className="min-w-0 overflow-hidden">
              <label className="block text-sm font-medium text-gray-700 mb-1">招新结束时间</label>
              <input
                type="date"
                value={config.recruitEndDate}
                onChange={(e) => setConfig({ ...config, recruitEndDate: e.target.value })}
                className="w-full max-w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none"
              />
            </div>
          </div>
          {config.recruitStartDate && config.recruitEndDate && (
            <div className="mt-3 p-3 bg-teal-50 rounded-xl flex items-start gap-2">
              <Info size={16} className="text-teal-500 flex-shrink-0 mt-0.5" />
              <p className="text-teal-700 text-xs">
                招新窗口期：{config.recruitStartDate} 至 {config.recruitEndDate}，共{' '}
                {Math.ceil(
                  (new Date(config.recruitEndDate).getTime() -
                    new Date(config.recruitStartDate).getTime()) /
                    (1000 * 60 * 60 * 24)
                )}{' '}
                天
              </p>
            </div>
          )}
        </div>

        {/* Application rules */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-gray-800 mb-4">报名规则</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                单人最大报名社团数
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={config.maxApplicationsPerStudent}
                  onChange={(e) =>
                    setConfig({ ...config, maxApplicationsPerStudent: Number(e.target.value) })
                  }
                  className="flex-1 accent-teal-600"
                />
                <span className="w-12 text-center font-bold text-teal-600 text-lg">
                  {config.maxApplicationsPerStudent}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">每位学生最多可同时报名 {config.maxApplicationsPerStudent} 个社团</p>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-700">强制实名认证</p>
                <p className="text-xs text-gray-500">开启后学生必须完成实名认证才能报名</p>
              </div>
              <button
                onClick={() => setConfig({ ...config, requireStrictAuth: !config.requireStrictAuth })}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  config.requireStrictAuth ? 'bg-teal-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow ${
                    config.requireStrictAuth ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-sm font-medium text-gray-700">允许撤回申请</p>
                <p className="text-xs text-gray-500">学生可在审核前撤回报名</p>
              </div>
              <button
                onClick={() => setConfig({ ...config, allowWithdraw: !config.allowWithdraw })}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  config.allowWithdraw ? 'bg-teal-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow ${
                    config.allowWithdraw ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Match algorithm weights */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800">匹配算法权重</h2>
            <span
              className={`text-sm font-bold ${
                totalWeight === 100 ? 'text-green-600' : 'text-red-500'
              }`}
            >
              总计: {totalWeight}%
              {totalWeight === 100 ? ' ✓' : ' (应为100%)'}
            </span>
          </div>
          <div className="space-y-4">
            {[
              { key: 'matchWeightInterest' as keyof RulesConfig, label: '兴趣匹配', desc: '学生兴趣与社团标签的重合度' },
              { key: 'matchWeightTime' as keyof RulesConfig, label: '时间匹配', desc: '时间投入意愿与社团要求的匹配' },
              { key: 'matchWeightSkill' as keyof RulesConfig, label: '技能匹配', desc: '技能标签的重合度' },
              { key: 'matchWeightPersonality' as keyof RulesConfig, label: '性格匹配', desc: '性格类型与社团风格的契合' },
            ].map(({ key, label, desc }) => (
              <div key={key}>
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="text-sm font-medium text-gray-700">{label}</span>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                  <span className="font-bold text-teal-600 text-sm w-12 text-right">
                    {config[key]}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  value={config[key] as number}
                  onChange={(e) => setConfig({ ...config, [key]: Number(e.target.value) })}
                  className="w-full accent-teal-600"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Current active config display */}
        <div className="bg-teal-50 rounded-2xl p-5 border border-teal-200">
          <h3 className="font-bold text-teal-800 mb-3">当前激活配置摘要</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3 col-span-2">
              <p className="text-xs text-gray-400">招新窗口</p>
              <p className="text-sm font-semibold text-gray-800 break-all">
                {config.recruitStartDate} ~ {config.recruitEndDate}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3">
              <p className="text-xs text-gray-400">报名上限</p>
              <p className="text-sm font-semibold text-gray-800">
                每人最多 {config.maxApplicationsPerStudent} 个
              </p>
            </div>
            <div className="bg-white rounded-xl p-3">
              <p className="text-xs text-gray-400">实名认证</p>
              <p className="text-sm font-semibold text-gray-800">
                {config.requireStrictAuth ? '强制开启' : '可选'}
              </p>
            </div>
            <div className="bg-white rounded-xl p-3">
              <p className="text-xs text-gray-400">最高权重</p>
              <p className="text-sm font-semibold text-gray-800">
                兴趣匹配 {config.matchWeightInterest}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
