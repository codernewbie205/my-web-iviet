import React, { useState } from 'react';
import { MODULES } from '../../lib/constants';

export default function ContentSection() {
  const [activeTab, setActiveTab] = useState(1);

  const activeModule = MODULES.find((mod) => mod.id === activeTab) || MODULES[0];

  return (
    <section id="chuong-trinh" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-blue-600 text-sm font-bold uppercase tracking-wider block">Lộ Trình Đào Tạo</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            5 MODULE ĐÀO TẠO THỰC CHIẾN CHUYÊN SÂU
          </h2>
          <p className="text-slate-600">
            Nội dung chia chi tiết theo 5 phòng ban/nghiệp vụ doanh nghiệp. Chọn tab để xem chi tiết buổi học.
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-slate-100 pb-6">
          {MODULES.map((mod) => {
            const shortNames = ['Lãnh đạo', 'Nhân sự', 'Tài chính', 'Marketing & Sales', 'Tổng kết'];
            const name = shortNames[mod.id - 1] || mod.title;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveTab(mod.id)}
                className={`px-5 py-3 rounded-xl border text-sm font-semibold transition-all duration-300 ${
                  activeTab === mod.id
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                    : 'bg-white text-slate-600 hover:text-slate-900 border-slate-200/60 hover:border-slate-300 shadow-sm'
                }`}
              >
                Module {mod.id}: {name}
              </button>
            );
          })}
        </div>

        {/* Tabs Content */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm hover:shadow-md/5 min-h-[400px] transition-all duration-300">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-4 gap-4">
              <div>
                <span className="text-xs text-blue-600 uppercase tracking-widest font-bold block">Module 0{activeModule.id}</span>
                <h3 className="text-2xl font-bold text-slate-900">{activeModule.title}</h3>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold self-start md:self-auto">
                Thời lượng: {activeModule.duration}
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              {activeModule.desc}
            </p>

            <div className={`grid grid-cols-1 ${activeModule.sessions.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-6 pt-4`}>
              {activeModule.sessions.map((session, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50/40 border border-slate-100 hover:border-blue-100 hover:bg-slate-50/70 hover:shadow-sm transition-all duration-300">
                  <span className="text-xs text-slate-400 font-bold block mb-2 uppercase">Buổi {session.num || idx + 1}</span>
                  <h4 className="text-base font-bold text-slate-900 mb-2">{session.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{session.desc}</p>
                </div>
              ))}
            </div>

            {activeModule.deliverable && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50/20 to-indigo-50/20 border border-blue-100 flex items-center space-x-3 mt-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-5 h-5 text-amber-600 flex-shrink-0">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25A1.5 1.5 0 0 1 3 19.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-13.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5a1.125 1.125 0 0 0-1.125-1.125H3.375A1.125 1.125 0 0 0 2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125Z" />
                </svg>
                <span className="text-sm text-slate-700">
                  <strong>Kết quả bàn giao:</strong> {activeModule.deliverable}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
