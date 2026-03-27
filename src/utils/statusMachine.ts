import type { Application } from '../types';

type ApplicationStatus = Application['status'];

export const STATUS_TRANSITIONS: Record<ApplicationStatus, ApplicationStatus[]> = {
  '已提交': ['审核中', '已撤回'],
  '审核中': ['待邀约面试', '未通过', '候补', '已撤回'],
  '待邀约面试': ['待预约面试', '未通过', '候补'],
  '待预约面试': ['已预约', '已过期'],
  '已预约': ['面试完成', '已失约'],
  '面试完成': ['已录取', '候补', '未通过'],
  '已录取': [],
  '候补': ['已录取', '未通过'],
  '未通过': [],
  '已撤回': [],
  '已过期': [],
  '已失约': ['未通过'],
};

export const STATUS_LABELS: Record<ApplicationStatus, { label: string; color: string; bg: string }> = {
  '已提交': { label: '已提交', color: 'text-blue-700', bg: 'bg-blue-50' },
  '审核中': { label: '审核中', color: 'text-yellow-700', bg: 'bg-yellow-50' },
  '待邀约面试': { label: '待邀约面试', color: 'text-purple-700', bg: 'bg-purple-50' },
  '待预约面试': { label: '待预约面试', color: 'text-indigo-700', bg: 'bg-indigo-50' },
  '已预约': { label: '已预约', color: 'text-cyan-700', bg: 'bg-cyan-50' },
  '面试完成': { label: '面试完成', color: 'text-teal-700', bg: 'bg-teal-50' },
  '已录取': { label: '已录取', color: 'text-green-700', bg: 'bg-green-50' },
  '候补': { label: '候补', color: 'text-orange-700', bg: 'bg-orange-50' },
  '未通过': { label: '未通过', color: 'text-red-700', bg: 'bg-red-50' },
  '已撤回': { label: '已撤回', color: 'text-gray-700', bg: 'bg-gray-50' },
  '已过期': { label: '已过期', color: 'text-gray-500', bg: 'bg-gray-50' },
  '已失约': { label: '已失约', color: 'text-red-500', bg: 'bg-red-50' },
};

export const NEXT_STEP_HINTS: Record<ApplicationStatus, string> = {
  '已提交': '等待社团审核，通常1-3个工作日',
  '审核中': '社团正在审核您的申请',
  '待邀约面试': '通过初审！等待面试邀约',
  '待预约面试': '已收到面试邀请，请及时预约时间',
  '已预约': '请按时参加面试',
  '面试完成': '等待最终结果公布',
  '已录取': '恭喜录取！请关注后续入社通知',
  '候补': '您在候补名单中，如有空缺将优先通知',
  '未通过': '本次未能通过，欢迎下次报名',
  '已撤回': '您已撤回此申请',
  '已过期': '申请已过期',
  '已失约': '面试已失约',
};

export function canTransition(from: ApplicationStatus, to: ApplicationStatus): boolean {
  return STATUS_TRANSITIONS[from]?.includes(to) ?? false;
}
