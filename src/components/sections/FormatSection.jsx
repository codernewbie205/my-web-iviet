import React, { useState } from 'react';
import { VENUE } from '../../lib/constants';

const FAQS = [
  {
    id: 1,
    q: 'Vì sao học phí combo giảm từ 20.000.000đ xuống chỉ còn 2.500.000đ?',
    a: 'Chương trình đào tạo này nằm trong kế hoạch hỗ trợ chuyển đổi số của nhà nước, tài trợ ngân sách nhằm phát triển và ứng dụng AI thực tế cho khối doanh nghiệp vừa và nhỏ Việt Nam. Do đó, học viên được hỗ trợ phần lớn kinh phí học tập và chỉ cần tự đóng 2.500.000đ cho trọn bộ combo sản phẩm học.'
  },
  {
    id: 2,
    q: 'Tôi không có nền tảng công nghệ thông tin (IT) thì có học được không?',
    a: 'Hoàn toàn có thể. Khóa học được thiết kế chuyên biệt cho chủ doanh nghiệp và nhân sự nghiệp vụ không chuyên kỹ thuật. Chúng tôi tập trung đào tạo tư duy ứng dụng và cách thao tác trên các giao diện phần mềm AI trực quan, phổ thông như ChatGPT, Gemini, v.v., hoàn toàn không yêu cầu biết lập trình hay viết code.'
  },
  {
    id: 3,
    q: 'Lịch học cụ thể diễn ra thế nào?',
    a: 'Khóa học được khai giảng vào tháng 6/2026 với 2 sự lựa chọn: Lớp K1 (học ngày 9, 10, 11, 16, 17, 18 tháng 6) và Lớp K2 (học ngày 12, 13, 14, 19, 20, 21 tháng 6). Địa điểm học trực tiếp tại Tòa nhà NIC Cầu Giấy, Hà Nội.'
  },
  {
    id: 4,
    q: 'Tài khoản E-learning trọn đời là gì?',
    a: 'Khi đăng ký Combo Toàn Diện, học viên được cấp một tài khoản học tập trực tuyến riêng. Tài khoản này không giới hạn thời gian sử dụng, giúp bạn dễ dàng xem lại các bài giảng, đồng thời nhận cập nhật miễn phí các module kỹ năng AI mới nhất mỗi khi công nghệ nâng cấp.'
  },
  {
    id: 5,
    q: 'Công ty tôi có thể cử nhiều nhân viên cùng học không?',
    a: 'Được. Rất nhiều doanh nghiệp cử nguyên ekip điều hành tham gia (từ Ban giám đốc cho đến trưởng phòng ban) để đồng bộ hóa tư duy ứng dụng ngay sau khóa học. Vì số lượng giới hạn 50 chỗ, bạn hãy đăng ký giữ chỗ sớm hoặc liên hệ hotline để nhận hỗ trợ ưu tiên.'
  },
  {
    id: 6,
    q: 'Doanh nghiệp của tôi có được hỗ trợ tư vấn triển khai sau khóa không?',
    a: 'Có. Ngoài Module 5 hướng dẫn lộ trình ứng dụng 30-60-90 ngày, iViet sẽ định kỳ tổ chức các phiên Q&A trực tuyến dành riêng cho cựu học viên để đồng hành tháo gỡ vướng mắc phát sinh trong quá trình chuyển hóa vận hành thực tế.'
  },
  {
    id: 7,
    q: 'iViet có hỗ trợ xuất hóa đơn tài chính (VAT) không?',
    a: 'Có. iViet hỗ trợ xuất hóa đơn điện tử VAT hợp pháp cho tất cả các tổ chức/doanh nghiệp tham gia khóa học. Vui lòng cung cấp đầy đủ thông tin xuất hóa đơn (MST, tên công ty, địa chỉ) cho tư vấn viên khi hoàn tất thủ tục giữ chỗ.'
  }
];

export default function FormatSection() {
  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (id) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div className="bg-slate-50/20 border-t border-slate-100">
      {/* Learning Format & Venue Section */}
      <section id="dia-diem" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-blue-600 text-sm font-bold uppercase tracking-wider block">Hình Thức & Không Gian</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              MÔ HÌNH HỌC TẬP HYBRID HIỆN ĐẠI
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Kết hợp hoàn hảo giữa <strong>học trực tiếp thực chiến</strong> tại hội trường tiêu chuẩn quốc tế và <strong>hệ thống E-learning học tập suốt đời</strong> để đảm bảo hiệu quả tối đa.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md/5 transition-shadow duration-300">
                <span className="text-2xl mb-3 block">🏢</span>
                <h3 className="text-base font-bold text-slate-900 mb-1">NIC Cầu Giấy</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Không gian sáng tạo quốc gia thuộc Bộ Kế hoạch và Đầu tư, trang bị hiện đại bậc nhất.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md/5 transition-shadow duration-300">
                <span className="text-2xl mb-3 block">💻</span>
                <h3 className="text-base font-bold text-slate-900 mb-1">E-learning Trọn Đời</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Học mọi lúc mọi nơi trên hệ thống quản lý học tập số, liên tục cập nhật công nghệ mới.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            {/* Visual map representation or address detail card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-4">
              <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4 flex items-center space-x-3 text-blue-600">
                <span className="text-xl">📍</span>
                <div className="text-left text-sm">
                  <span className="font-bold block text-slate-900">{VENUE.name}</span>
                  <span className="text-slate-500 text-xs">{VENUE.address}</span>
                </div>
              </div>
              
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Đường đi & Đưa đón:</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Nằm tại vị trí trung tâm Cầu Giấy, thuận tiện đỗ xe ô tô và xe máy. Có khu vực teabreak phục vụ miễn phí trà, cà phê và bánh ngọt giữa giờ học.
                </p>
              </div>

              {/* Mock map layout */}
              <div className="w-full h-48 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 font-medium text-xs flex-col relative overflow-hidden group">
                <div className="absolute inset-0 bg-blue-50/10 pointer-events-none"></div>
                <span className="text-lg mb-1">🗺️</span>
                <span>NIC Cầu Giấy, Hà Nội</span>
                <a 
                  href="https://maps.google.com/?q=NIC+Cau+Giay" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="mt-3 px-4 py-2 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/10"
                >
                  Mở bản đồ Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100">
        <div className="text-center space-y-4 mb-16">
          <span className="text-blue-600 text-sm font-bold uppercase tracking-wider block">Hỗ Trợ Học Viên</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
            CÂU HỎI THƯỜNG GẶP
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => (
            <div key={faq.id} className="border border-slate-100 rounded-2xl bg-white overflow-hidden shadow-sm transition-all duration-300">
              <button 
                onClick={() => toggleFaq(faq.id)} 
                className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-slate-900 hover:bg-slate-50/50 transition-colors"
              >
                <span>{faq.q}</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth="2" 
                  stroke="currentColor" 
                  className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${activeFaq === faq.id ? 'rotate-180 text-blue-600' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              {activeFaq === faq.id && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4 bg-slate-50/30">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
