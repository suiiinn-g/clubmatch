import { create } from 'zustand';
import type { Student, Application, Message } from '../types';
import { mockApplications, mockMessages } from '../data/mockApplications';
import { currentStudent } from '../data/mockStudents';

interface AppState {
  currentStudent: Student;
  currentRole: 'student' | 'club' | 'admin' | null;
  currentClubId: string;
  applications: Application[];
  messages: Message[];
  setRole: (role: 'student' | 'club' | 'admin') => void;
  setCurrentClubId: (id: string) => void;
  setCurrentStudent: (student: Student) => void;
  updateApplicationStatus: (appId: string, status: Application['status'], extra?: Partial<Application>) => void;
  addApplication: (app: Application) => void;
  markMessageRead: (msgId: string) => void;
  updateStudent: (updates: Partial<Student>) => void;
  addMessage: (msg: Message) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentStudent,
  currentRole: null,
  currentClubId: 'club-002',
  applications: mockApplications,
  messages: mockMessages,
  setRole: (role) => set({ currentRole: role }),
  setCurrentClubId: (id) => set({ currentClubId: id }),
  setCurrentStudent: (student) => set({ currentStudent: student }),
  updateApplicationStatus: (appId, status, extra = {}) =>
    set((state) => ({
      applications: state.applications.map((app) =>
        app.id === appId ? { ...app, status, ...extra } : app
      ),
    })),
  addApplication: (app) =>
    set((state) => ({
      applications: [...state.applications, app],
    })),
  markMessageRead: (msgId) =>
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === msgId ? { ...msg, read: true } : msg
      ),
    })),
  updateStudent: (updates) =>
    set((state) => ({
      currentStudent: { ...state.currentStudent, ...updates },
    })),
  addMessage: (msg) =>
    set((state) => ({
      messages: [msg, ...state.messages],
    })),
}));
