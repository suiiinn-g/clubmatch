import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCircle, AlertCircle, Calendar, Trophy, ChevronRight } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { mockClubs } from '../../data/mockClubs';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  apply_success: <CheckCircle size={20} className="text-green-500" />,
  status_change: <AlertCircle size={20} className="text-yellow-500" />,
  interview_invite: <Calendar size={20} className="text-indigo-500" />,
  result: <Trophy size={20} className="text-purple-500" />,
  audit_result: <Bell size={20} className="text-blue-500" />,
};

const TYPE_COLORS: Record<string, string> = {
  apply_success: 'bg-green-50',
  status_change: 'bg-yellow-50',
  interview_invite: 'bg-indigo-50',
  result: 'bg-purple-50',
  audit_result: 'bg-blue-50',
};

export const Messages: React.FC = () => {
  const navigate = useNavigate();
  const { messages, markMessageRead, currentStudent } = useAppStore();

  const myMessages = messages
    .filter((m) => m.userId === currentStudent.id)
    .sort((a, b) => b.time.localeCompare(a.time));

  const unreadCount = myMessages.filter((m) => !m.read).length;

  const handleClick = (msgId: string, clubId?: string) => {
    markMessageRead(msgId);
    if (clubId) navigate(`/student/club/${clubId}`);
  };

  const markAllRead = () => {
    myMessages.filter((m) => !m.read).forEach((m) => markMessageRead(m.id));
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white px-4 pt-4 pb-3 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-gray-800">消息中心</h1>
          {unreadCount > 0 && (
            <p className="text-xs text-gray-500 mt-0.5">{unreadCount} 条未读</p>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-xs text-indigo-600 font-medium hover:text-indigo-700"
          >
            全部已读
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="p-4 space-y-3">
        {myMessages.length === 0 ? (
          <div className="text-center py-16">
            <Bell size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">暂无消息</p>
          </div>
        ) : (
          myMessages.map((msg) => {
            const club = msg.clubId ? mockClubs.find((c) => c.id === msg.clubId) : null;
            return (
              <button
                key={msg.id}
                onClick={() => handleClick(msg.id, msg.clubId)}
                className={`w-full rounded-2xl p-4 shadow-sm text-left relative transition-shadow hover:shadow-md ${
                  msg.read ? 'bg-white' : 'bg-white border-l-4 border-indigo-500'
                }`}
              >
                {!msg.read && (
                  <div className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full" />
                )}
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      TYPE_COLORS[msg.type] || 'bg-gray-50'
                    }`}
                  >
                    {TYPE_ICONS[msg.type] || <Bell size={20} className="text-gray-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm font-bold ${msg.read ? 'text-gray-700' : 'text-gray-900'}`}>
                        {msg.title}
                      </span>
                      <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{msg.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2">{msg.content}</p>
                    {club && (
                      <div className="mt-2 flex items-center gap-1 text-xs text-indigo-600">
                        <span>{club.name}</span>
                        <ChevronRight size={12} />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
