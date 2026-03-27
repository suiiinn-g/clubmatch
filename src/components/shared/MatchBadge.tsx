import React from 'react';

interface MatchBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export const MatchBadge: React.FC<MatchBadgeProps> = ({ score, size = 'md' }) => {
  const color =
    score >= 80
      ? 'bg-green-500'
      : score >= 60
      ? 'bg-blue-500'
      : score >= 40
      ? 'bg-yellow-500'
      : 'bg-gray-400';
  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };
  return (
    <span className={`${color} text-white rounded-full font-bold ${sizes[size]}`}>
      {score}% 匹配
    </span>
  );
};
