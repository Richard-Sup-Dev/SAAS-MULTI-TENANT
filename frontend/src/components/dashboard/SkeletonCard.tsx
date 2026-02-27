import React from 'react';

interface SkeletonCardProps {
  dark?: boolean;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ dark }) => (
  <div className={`flex flex-col justify-between rounded-2xl shadow-lg p-5 min-w-[180px] h-32 animate-pulse border ${dark ? 'bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-white/10' : 'bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 border-white/30'}`}>
    <div className="flex items-center gap-3">
      <div className={`w-12 h-12 rounded-full ${dark ? 'bg-gray-800' : 'bg-gray-300'}`} />
      <div className={`h-7 w-20 rounded ${dark ? 'bg-gray-700' : 'bg-gray-300'}`} />
    </div>
    <div className="flex items-center justify-between mt-2">
      <div className={`h-5 w-24 rounded ${dark ? 'bg-gray-700' : 'bg-gray-300'}`} />
      <div className={`h-4 w-10 rounded ${dark ? 'bg-gray-800' : 'bg-gray-200'}`} />
    </div>
  </div>
);
