import React from 'react';
import { cn } from '../../lib/utils';

export default function Textarea({ className, error, rows = 3, ...props }) {
  return (
    <div className="w-full">
      <textarea
        rows={rows}
        className={cn(
          "w-full bg-slate-50/40 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all",
          error && "border-rose-450 focus:border-rose-500 focus:ring-rose-100",
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-rose-600 mt-1 block font-medium">{error}</span>}
    </div>
  );
}
