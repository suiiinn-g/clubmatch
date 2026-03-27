import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle } from 'lucide-react';
import { useAppStore } from '../../store/appStore';

const COLLEGES = [
  '计算机学院', '艺术学院', '工学院', '文学院', '商学院',
  '医学院', '法学院', '理学院', '教育学院', '外国语学院',
];
const GRADES = ['大一', '大二', '大三', '大四', '研一', '研二', '研三'];

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const { currentStudent, updateStudent } = useAppStore();

  const [form, setForm] = useState({
    name: currentStudent.name || '',
    studentId: currentStudent.studentId || '',
    college: currentStudent.college || '',
    grade: currentStudent.grade || '',
    phone: currentStudent.phone || '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = '请输入姓名';
    if (!form.studentId.trim()) errs.studentId = '请输入学号';
    else if (!/^\d{10}$/.test(form.studentId)) errs.studentId = '学号应为10位数字';
    if (!form.college) errs.college = '请选择学院';
    if (!form.grade) errs.grade = '请选择年级';
    if (!form.phone.trim()) errs.phone = '请输入手机号';
    else if (!/^1\d{10}$/.test(form.phone)) errs.phone = '请输入正确的手机号';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitted(true);
    updateStudent({ ...form, isAuthenticated: true });
    setTimeout(() => {
      navigate('/student/quiz');
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <CheckCircle className="text-green-500" size={32} />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">认证成功！</h2>
        <p className="text-gray-500 text-sm">正在前往偏好测试...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1">
          <ChevronLeft size={22} className="text-gray-600" />
        </button>
        <h1 className="text-lg font-bold text-gray-800">实名认证</h1>
      </div>

      <div className="p-4 max-w-lg mx-auto">
        {/* Info banner */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-6">
          <p className="text-indigo-700 text-sm font-medium">为什么需要实名认证？</p>
          <p className="text-indigo-600 text-xs mt-1">
            实名认证帮助社团确认申请者的真实身份，提高招新可信度。您的信息将受到严格保护。
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              真实姓名 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.name ? 'border-red-300' : 'border-gray-200'
              }`}
              placeholder="请输入真实姓名"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Student ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              学号 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.studentId ? 'border-red-300' : 'border-gray-200'
              }`}
              placeholder="10位学号"
            />
            {errors.studentId && <p className="text-red-500 text-xs mt-1">{errors.studentId}</p>}
          </div>

          {/* College */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              所属学院 <span className="text-red-500">*</span>
            </label>
            <select
              value={form.college}
              onChange={(e) => setForm({ ...form, college: e.target.value })}
              className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white ${
                errors.college ? 'border-red-300' : 'border-gray-200'
              }`}
            >
              <option value="">请选择学院</option>
              {COLLEGES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.college && <p className="text-red-500 text-xs mt-1">{errors.college}</p>}
          </div>

          {/* Grade */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              年级 <span className="text-red-500">*</span>
            </label>
            <select
              value={form.grade}
              onChange={(e) => setForm({ ...form, grade: e.target.value })}
              className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white ${
                errors.grade ? 'border-red-300' : 'border-gray-200'
              }`}
            >
              <option value="">请选择年级</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            {errors.grade && <p className="text-red-500 text-xs mt-1">{errors.grade}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              手机号 <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                errors.phone ? 'border-red-300' : 'border-gray-200'
              }`}
              placeholder="11位手机号"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full mt-6 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
        >
          提交认证
        </button>

        <p className="text-xs text-gray-400 text-center mt-3">
          您的信息将仅用于社团招新认证，不会对外公开
        </p>
      </div>
    </div>
  );
};
