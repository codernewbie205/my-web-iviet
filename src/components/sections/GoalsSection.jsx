import React from 'react';

export default function GoalsSection() {
  return (
    <section id="muc-tieu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">MỤC TIÊU & GIÁ TRỊ CAM KẾT</h2>
        <p className="text-slate-600 max-w-2xl mx-auto mb-12">
          Giúp doanh nghiệp tiếp cận AI một cách bài bản, dễ hiểu, thực hành được ngay để tối ưu hóa hiệu quả vận hành.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
            <span className="text-2xl mb-4 block">🎯</span>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Thực hành 100%</h3>
            <p className="text-sm text-slate-600">Học viên thao tác trực tiếp trên máy tính cá nhân, làm quen ngay với các prompt và dashboard nghiệp vụ thực tế.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
            <span className="text-2xl mb-4 block">⚡</span>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Không yêu cầu kỹ thuật</h3>
            <p className="text-sm text-slate-600">Chương trình không đòi hỏi kiến thức lập trình hay viết code, phù hợp với mọi nhân sự hành chính, quản lý.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
            <span className="text-2xl mb-4 block">📘</span>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Độc quyền iViet</h3>
            <p className="text-sm text-slate-600">Được biên soạn bởi chuyên gia Bùi Quang Cường, nạp đầy đủ tri thức đúc kết từ hàng trăm dự án tư vấn thực tiễn.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
