import React from 'react';

export default function LoadingSpinner({ fullPage = true, size = 'lg' }) {
  const sizes = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-14 h-14' };

  const spinner = (
    <div className="flex flex-col items-center gap-4">
      <div className={`${sizes[size]} rounded-full border-2 border-surface-700 border-t-brand-500 animate-spin`} />
      {size === 'lg' && <p className="text-sm text-surface-400 animate-pulse">Loading...</p>}
    </div>
  );

  if (!fullPage) return spinner;

  return (
    <div className="min-h-screen flex items-center justify-center mesh-bg">
      {spinner}
    </div>
  );
}
