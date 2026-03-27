import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Zap, Check } from 'lucide-react';
import { useAppStore } from '../../store/appStore';

const INTEREST_OPTIONS = [
  '表演艺术', '音乐演奏', '视觉创意', '编程技术',
  '硬件开发', '体育运动', '文学阅读', '商业思维',
  '公益服务', '学术竞赛', '人工智能', '创意表达',
];

const TIME_OPTIONS = [
  { value: '轻度' as const, label: '轻度参与', desc: '每月1-2次，轻松无负担' },
  { value: '中度' as const, label: '中度参与', desc: '每周1次，保持活跃' },
  { value: '重度' as const, label: '深度投入', desc: '每周2次以上，全力以赴' },
];

const EXPECTATION_OPTIONS = [
  '提升专业技能', '结交朋友', '展示才华', '参加竞赛',
  '拓展人脉', '积累实践经验', '丰富精神生活',
];

const SKILL_OPTIONS = [
  'C++', 'Python', 'Java', 'JavaScript',
  '表演', '舞蹈', '吉他', '摄影',
  '写作', '设计', '电路', '机械', '运动',
];

const TOTAL_STEPS = 5;

export const Quiz: React.FC = () => {
  const navigate = useNavigate();
  const { updateStudent } = useAppStore();

  const [step, setStep] = useState(1);
  const [interests, setInterests] = useState<string[]>([]);
  const [timeAvailability, setTimeAvailability] = useState<'轻度' | '中度' | '重度'>('中度');
  const [personality, setPersonality] = useState(3);
  const [expectations, setExpectations] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);

  const toggleItem = (arr: string[], setArr: (v: string[]) => void, item: string) => {
    setArr(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  const handleComplete = () => {
    updateStudent({
      interests,
      timeAvailability,
      personality,
      expectations,
      skills,
      quizCompleted: true,
    });
    navigate('/student/dashboard');
  };

  const handleQuickMode = () => {
    setStep(5);
  };

  const canNext = () => {
    if (step === 1) return interests.length >= 1;
    if (step === 4) return expectations.length >= 1;
    return true;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="p-1">
              <ChevronLeft size={22} className="text-gray-600" />
            </button>
          )}
          <h1 className="text-lg font-bold text-gray-800">偏好测试</h1>
        </div>
        <button
          onClick={handleQuickMode}
          className="flex items-center gap-1 text-indigo-600 text-sm font-medium"
        >
          <Zap size={16} />
          快速模式
        </button>
      </div>

      {/* Progress bar */}
      <div className="bg-white px-4 pb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500">步骤 {step}/{TOTAL_STEPS}</span>
          <span className="text-xs text-gray-500">{Math.round((step / TOTAL_STEPS) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-4 pb-24 max-w-lg mx-auto">
        {/* Step 1: Interests */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">你的兴趣方向</h2>
            <p className="text-gray-500 text-sm mb-4">选择你感兴趣的领域（可多选，至少1个）</p>
            <div className="grid grid-cols-3 gap-2">
              {INTEREST_OPTIONS.map((opt) => {
                const selected = interests.includes(opt);
                return (
                  <button
                    key={opt}
                    onClick={() => toggleItem(interests, setInterests, opt)}
                    className={`py-2.5 px-2 rounded-xl text-sm font-medium border-2 transition-all ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-indigo-300'
                    }`}
                  >
                    {selected && <Check size={12} className="inline mr-1" />}
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Time */}
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">时间投入意愿</h2>
            <p className="text-gray-500 text-sm mb-4">你能接受多大的时间投入？</p>
            <div className="space-y-3">
              {TIME_OPTIONS.map((opt) => {
                const selected = timeAvailability === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setTimeAvailability(opt.value)}
                    className={`w-full flex items-center p-4 rounded-xl border-2 transition-all text-left ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 ${
                        selected ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                      }`}
                    >
                      {selected && (
                        <div className="w-full h-full rounded-full bg-white scale-50 block" />
                      )}
                    </div>
                    <div>
                      <p className={`font-semibold text-sm ${selected ? 'text-indigo-700' : 'text-gray-700'}`}>
                        {opt.label}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">{opt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Personality */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">性格倾向</h2>
            <p className="text-gray-500 text-sm mb-6">你的性格更接近哪一端？</p>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>内向</span>
                <span>外向</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={personality}
                onChange={(e) => setPersonality(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
              <div className="flex justify-between mt-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <span
                    key={n}
                    className={`text-xs font-bold ${n === personality ? 'text-indigo-600' : 'text-gray-300'}`}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="mt-4 p-3 bg-indigo-50 rounded-xl">
                <p className="text-indigo-700 text-sm text-center font-medium">
                  {personality === 1 && '深度内向 - 喜欢独处和深度思考'}
                  {personality === 2 && '偏内向 - 享受小圈子的深度交流'}
                  {personality === 3 && '均衡型 - 内外向适度融合'}
                  {personality === 4 && '偏外向 - 乐于社交和表达'}
                  {personality === 5 && '热情外向 - 爱热闹善社交'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Expectations */}
        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">期望收获</h2>
            <p className="text-gray-500 text-sm mb-4">加入社团你最希望获得什么？（可多选）</p>
            <div className="grid grid-cols-2 gap-2">
              {EXPECTATION_OPTIONS.map((opt) => {
                const selected = expectations.includes(opt);
                return (
                  <button
                    key={opt}
                    onClick={() => toggleItem(expectations, setExpectations, opt)}
                    className={`py-3 px-3 rounded-xl text-sm font-medium border-2 transition-all text-left ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-indigo-300'
                    }`}
                  >
                    {selected && <Check size={12} className="inline mr-1" />}
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 5: Skills */}
        {step === 5 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">技能标签</h2>
            <p className="text-gray-500 text-sm mb-4">选择你掌握的技能（可选择多个或跳过）</p>
            <div className="flex flex-wrap gap-2">
              {SKILL_OPTIONS.map((opt) => {
                const selected = skills.includes(opt);
                return (
                  <button
                    key={opt}
                    onClick={() => toggleItem(skills, setSkills, opt)}
                    className={`py-2 px-4 rounded-full text-sm font-medium border-2 transition-all ${
                      selected
                        ? 'border-indigo-500 bg-indigo-500 text-white'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-indigo-300'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        {step < TOTAL_STEPS ? (
          <button
            onClick={() => setStep(step + 1)}
            disabled={!canNext()}
            className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors ${
              canNext()
                ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                : 'bg-gray-200 text-gray-400'
            }`}
          >
            下一步
            <ChevronRight size={18} />
          </button>
        ) : (
          <button
            onClick={handleComplete}
            className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
          >
            <Check size={18} />
            完成测试，开始匹配！
          </button>
        )}
      </div>
    </div>
  );
};
