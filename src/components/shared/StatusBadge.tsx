import React from 'react';
import { STATUS_LABELS } from '../../utils/statusMachine';
import type { Application } from '../../types';

interface StatusBadgeProps {
  status: Application['status'];
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = STATUS_LABELS[status] || { label: status, color: 'text-gray-600', bg: 'bg-gray-50' };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${config.color} ${config.bg}`}
    >
      {config.label}
    </span>
  );
};
