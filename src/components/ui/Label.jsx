import React from 'react';
import { cn } from '../../lib/utils';

export default function Label({ children, className, ...props }) {
  return (
    <label 
      className={cn("block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2", className)} 
      {...props}
    >
      {children}
    </label>
  );
}
