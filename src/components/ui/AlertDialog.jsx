import React from 'react';

export default function AlertDialog({ 
  open, 
  onClose, 
  title, 
  description, 
  variant = 'info' 
}) {
  if (!open) return null;

  const styleVariants = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-rose-50 border-rose-200 text-rose-800'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="max-w-md w-full rounded-2xl border border-slate-200 p-6 shadow-xl bg-white text-slate-800">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-slate-900">{title}</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">{description}</p>
          <div className="flex justify-end pt-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
            >
              Đồng ý
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
