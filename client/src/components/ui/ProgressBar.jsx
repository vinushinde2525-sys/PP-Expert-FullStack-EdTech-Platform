import React from 'react';

export default function ProgressBar({ value = 0, label, size = 'md', showLabel = true, color }) {
  const heights = { sm: 'h-1', md: 'h-2', lg: 'h-3' };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-surface-400">{label || 'Progress'}</span>
          <span className="text-xs font-semibold text-brand-400">{value}%</span>
        </div>
      )}
      <div className={`progress-bar ${heights[size]}`}>
        <div
          className={`progress-fill ${color || ''}`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}
