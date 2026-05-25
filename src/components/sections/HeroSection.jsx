import React from 'react';

export default function HeroSection() {
  return (
    <section id="hero" className="relative pt-20 pb-16 md:pt-24 md:pb-20 overflow-hidden bg-gradient-to-tr from-blue-50/30 via-white to-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50/60 border border-blue-100/70 text-blue-600 text-xs font-semibold uppercase tracking-wider">
              <span>Hỗ trợ ngân sách nhà nước</span>
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              AI TRONG <br className="hidden sm:inline" />
              <span className="text-blue-600">DOANH NGHIỆP</span>
            </h1>
            <p className="text-xl md:text-2xl font-bold text-slate-700 tracking-wide">
              Từ Chiến Lược Đến Thực Thi
            </p>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Chương trình đào tạo thực chiến <strong>6 ngày – 12 buổi</strong> giúp chủ doanh nghiệp, ban lãnh đạo và các trưởng bộ phận <strong>HIỂU ĐÚNG – DÙNG ĐÚNG – TRIỂN KHAI ĐÚNG</strong> AI vào vận hành thực tế. Không yêu cầu nền tảng kỹ thuật.
            </p>
            
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-md mx-auto lg:mx-0 text-left">
              <div className="p-4 rounded-xl bg-white border border-slate-100/80 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-2xl font-extrabold text-slate-900 block">6 Ngày</span>
                <span className="text-xs text-slate-500 font-medium">Học trực tiếp</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-100/80 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-2xl font-extrabold text-blue-600 block">12 Buổi</span>
                <span className="text-xs text-slate-500 font-medium">Thực chiến</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-100/80 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-2xl font-extrabold text-amber-600 block">5 Module</span>
                <span className="text-xs text-slate-500 font-medium">Trọng điểm</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a href="#dang-ky" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold text-base hover:from-amber-600 hover:to-orange-600 transition-all text-center shadow-lg shadow-orange-500/10">
                Giữ chỗ ngay với 2.500.000đ
              </a>
              <a href="#chuong-trinh" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-base transition-all text-center border border-slate-200/60">
                Xem chi tiết 12 buổi
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative w-72 sm:w-80 mx-auto aspect-square rounded-3xl bg-gradient-to-tr from-blue-50/50 to-indigo-50/40 border border-slate-100 flex items-center justify-center p-8 overflow-hidden">
              <div className="relative text-center space-y-6">
                <div className="w-48 h-64 mx-auto bg-gradient-to-b from-blue-600 to-indigo-900 rounded-lg shadow-2xl border-l-8 border-blue-500 flex flex-col justify-between p-4 transform -rotate-6">
                  <div className="text-left">
                    <span className="text-[9px] font-bold text-blue-300 uppercase tracking-widest block">Sách Độc Quyền</span>
                    <span className="text-sm font-extrabold text-white block mt-1">AI TRONG</span>
                    <span className="text-xs font-bold text-slate-200 block">DOANH NGHIỆP</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-300 block">Tác giả</span>
                    <span className="text-[10px] font-bold text-white block">Bùi Quang Cường</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
