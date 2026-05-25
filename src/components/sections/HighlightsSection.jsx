import React from 'react';
import { VENUE } from '../../lib/constants';

export default function HighlightsSection() {
  const percentFilled = (VENUE.registered / VENUE.max_seats) * 100;
  const seatsLeft = VENUE.max_seats - VENUE.registered;

  return (
    <section id="cam-ket" className="py-20 relative bg-slate-50/35 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-slate-100"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Timeline & Highlights */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-blue-600 text-sm font-bold uppercase tracking-wider block">Lợi Thế Đào Tạo</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                VÌ SAO CHỌN iVIET ACADEMY?
              </h2>
              <p className="text-slate-600">
                Chúng tôi giải quyết triệt để rào cản sợ công nghệ phức tạp bằng chương trình thiết thực và sát sườn doanh nghiệp nhất.
              </p>
            </div>

            {/* Steps Timeline */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold flex-shrink-0 shadow-sm">
                  1
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Không lý thuyết suông</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1">
                    Mỗi buổi học là một phiên thực hành trực tiếp trên máy tính cá nhân. Học viên dùng ngay các công cụ AI phổ thông, không yêu cầu viết mã nguồn.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold flex-shrink-0 shadow-sm">
                  2
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Đồng hành thực tế</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1">
                    Giảng viên Bùi Quang Cường và đội ngũ trợ giảng hỗ trợ học viên giải quyết bài toán của chính doanh nghiệp nghiệp vụ ngay trong lớp.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold flex-shrink-0 shadow-sm">
                  3
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Giá trị bền vững</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1">
                    Tặng sách in chính thống làm cẩm nang gối đầu giường và tài khoản E-learning để cập nhật kiến thức liên tục trọn đời.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Limit Warning Banner */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-white border border-slate-100 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="absolute -right-20 -top-20 w-48 h-48 bg-rose-500/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-3.5 h-3.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
                <span>Giới hạn số lượng học viên</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-snug">
                CHỈ CÒN {VENUE.max_seats} CHỖ CHO KHÓA HỌC KHAI GIẢNG THÁNG 6/2026
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Để bảo đảm tối đa chất lượng kèm cặp trực tiếp và tương tác thực hành, iViet quyết định giới hạn quy mô lớp học ở mức tối đa <strong>{VENUE.max_seats} học viên</strong>. 
              </p>
              
              {/* Dynamic Seats Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-500 font-semibold">
                  <span>Đã hoàn tất giữ chỗ: {VENUE.registered}/{VENUE.max_seats} học viên</span>
                  <span className="text-rose-600 font-bold">Chỉ còn {seatsLeft} chỗ trống</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-rose-500 rounded-full transition-all duration-500"
                    style={{ width: `${percentFilled}%` }}
                  ></div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/40 border border-slate-100/80 text-xs text-slate-600 space-y-1.5 shadow-sm">
                <span className="text-slate-900 font-bold block mb-1">Thời gian - Địa điểm học cụ thể:</span>
                <div className="flex items-start space-x-2">
                  <span className="text-slate-400">📅</span>
                  <span><strong>Khai giảng:</strong> Tháng 6/2026</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-slate-400">📅</span>
                  <span><strong>Lịch học K1:</strong> {VENUE.k1_dates}</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-slate-400">📅</span>
                  <span><strong>Lịch học K2:</strong> {VENUE.k2_dates}</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-slate-400">📍</span>
                  <span><strong>Địa điểm:</strong> {VENUE.name} ({VENUE.address})</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
