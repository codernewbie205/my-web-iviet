import React from 'react';

export default function Header() {
  return (
    <header className="sticky top-0 left-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#hero" className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
            iV
          </div>
          <div>
            <span class="text-base font-bold tracking-tight text-slate-900 block leading-none">iViet Academy</span>
            <span class="text-[10px] text-slate-500 font-medium">Giải pháp Phát triển Doanh nghiệp</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
          <a href="#doi-tuong" className="hover:text-blue-600 transition-colors">Đối tượng</a>
          <a href="#gia" className="hover:text-blue-600 transition-colors">Bảng giá</a>
          <a href="#chuong-trinh" className="hover:text-blue-600 transition-colors">Chương trình</a>
          <a href="#cam-ket" className="hover:text-blue-600 transition-colors">Cam kết</a>
        </nav>

        <div className="flex items-center space-x-4">
          <a href="tel:0866124466" className="hidden lg:flex items-center space-x-2 text-sm text-slate-600 hover:text-blue-600">
            <span>📞 0866 124 466</span>
          </a>
          <a href="#dang-ky" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-sm hover:from-amber-600 hover:to-orange-600 transition-all shadow-md">
            Đăng ký ngay
          </a>
        </div>
      </div>
    </header>
  );
}
