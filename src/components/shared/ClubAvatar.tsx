import React from 'react';

interface ClubAvatarProps {
  name: string;
  avatar: string;
  avatarColor: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const ClubAvatar: React.FC<ClubAvatarProps> = ({ avatar, avatarColor, size = 'md' }) => {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-xl',
    xl: 'w-24 h-24 text-3xl',
  };
  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}
      style={{ backgroundColor: avatarColor }}
    >
      {avatar.slice(0, 2)}
    </div>
  );
};
