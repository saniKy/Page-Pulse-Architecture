import React from 'react';

interface SkeletonLoaderProps {
  lines?: number;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ lines = 4 }) => {
  return (
    <div className="w-full p-6 rounded-2xl bg-[#090d16] border border-slate-800 space-y-4 animate-pulse">
      {/* Title skeleton */}
      <div className="h-6 bg-slate-800 rounded-lg w-1/3" />

      {/* Subtitle skeleton */}
      <div className="h-4 bg-slate-800/60 rounded-lg w-2/3" />

      {/* Content lines */}
      <div className="space-y-3 pt-4">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className="h-3.5 bg-slate-800/40 rounded"
            style={{ width: `${100 - (i % 3) * 15}%` }}
          />
        ))}
      </div>

      {/* Code block skeleton */}
      <div className="h-28 bg-slate-900 rounded-xl border border-slate-800/60 mt-4" />
    </div>
  );
};
