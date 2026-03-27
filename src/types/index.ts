export interface Club {
  id: string;
  name: string;
  avatar: string;
  avatarColor: string;
  description: string;
  fullDescription: string;
  tags: string[];
  memberCount: number;
  activityFrequency: string;
  recruitStatus: '招新中' | '已截止' | '未开始';
  recruitRequirement: string;
  recruitDeadline: string;
  maxRecruit: number;
  needInterview: boolean;
  customQuestions: string[];
  skillTags: string[];
  timeDemand: '轻度' | '中度' | '重度';
  personalityType: 'outgoing' | 'mixed' | 'introverted';
  college?: string;
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
  college: string;
  grade: string;
  phone: string;
  email: string;
  interests: string[];
  skills: string[];
  timeAvailability: '轻度' | '中度' | '重度';
  personality: number;
  expectations: string[];
  isAuthenticated: boolean;
  quizCompleted: boolean;
}

export interface Application {
  id: string;
  studentId: string;
  clubId: string;
  status: '已提交' | '审核中' | '待邀约面试' | '待预约面试' | '已预约' | '面试完成' | '已录取' | '候补' | '未通过' | '已撤回' | '已过期' | '已失约';
  matchScore: number;
  matchReason: string;
  submitTime: string;
  customAnswers: string[];
  notes?: string;
  interviewTime?: string;
  interviewLocation?: string;
}

export interface Message {
  id: string;
  userId: string;
  type: 'apply_success' | 'status_change' | 'interview_invite' | 'result' | 'audit_result';
  title: string;
  content: string;
  time: string;
  read: boolean;
  clubId?: string;
}

export interface InterviewSlot {
  id: string;
  clubId: string;
  date: string;
  timeRange: string;
  location: string;
  capacity: number;
  booked: number;
}
