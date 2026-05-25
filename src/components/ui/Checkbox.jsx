import React from 'react';
import { cn } from '../../lib/utils';

export default function Checkbox({ className, label, id, ...props }) {
  return (
    <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        id={id}
        className={cn(
          "w-4 h-4 text-blue-600 bg-slate-50 border-slate-300 rounded focus:ring-blue-500 focus:ring-2",
          className
        )}
        {...props}
      />
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-600 select-none">
          {label}
        </label>
      )}
    </div>
  );
}
