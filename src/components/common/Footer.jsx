import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-white">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold">iV</div>
            <span className="font-bold text-base">iViet Education</span>
          </div>
          <p className="text-xs leading-relaxed max-w-sm">
            Đồng hành cùng cộng đồng doanh nghiệp Việt Nam trong hành trình ứng dụng các giải pháp công nghệ AI thực chiến để nâng cao năng lực cạnh tranh và tối ưu hóa hiệu quả vận hành.
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest">Đường dẫn nhanh</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#doi-tuong" className="hover:text-blue-400 transition-colors">Đối tượng phù hợp</a></li>
            <li><a href="#gia" className="hover:text-blue-400 transition-colors">Bảng giá Combo</a></li>
            <li><a href="#chuong-trinh" className="hover:text-blue-400 transition-colors">5 Module thực chiến</a></li>
          </ul>
        </div>
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest">Liên hệ</h4>
          <p className="text-xs">📞 Hotline: 0866 124 466</p>
          <p className="text-xs">📍 Địa điểm: Tầng 6, Tòa nhà NIC, số 7 Tôn Thất Thuyết, Cầu Giấy, Hà Nội</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-slate-800 text-center text-xs">
        <p>&copy; 2026 iViet Education. All rights reserved.</p>
      </div>
    </footer>
  );
}
