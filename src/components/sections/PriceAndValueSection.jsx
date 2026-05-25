import React from 'react';
import { PACKAGES } from '../../lib/constants';

export default function PriceAndValueSection() {
  const selectProduct = (title, priceStr) => {
    const val = `${title} - ${priceStr}`;
    const event = new CustomEvent('select-product', { detail: val });
    window.dispatchEvent(event);
    
    // Scroll to form
    const formEl = document.getElementById('dang-ky');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sidePackages = PACKAGES.filter(p => !p.isCombo);
  const comboPackage = PACKAGES.find(p => p.isCombo);

  return (
    <section id="gia" className="py-20 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-amber-600 text-sm font-bold uppercase tracking-wider block">Lựa Chọn Chương Trình</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            CHỌN GÓI PHÙ HỢP – ĐỀ XUẤT COMBO TOÀN DIỆN
          </h2>
          <p className="text-slate-600">
            Combo trọn gói cung cấp đầy đủ tài sản học tập dài hạn giúp chuyển hóa vận hành doanh nghiệp của bạn bằng công nghệ trí tuệ nhân tạo.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Side cards (Sách, E-learning) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {sidePackages.map((pkg, idx) => (
              <div 
                key={pkg.id} 
                className="p-6 rounded-2xl bg-white border border-slate-100 flex flex-col justify-between hover:border-slate-200 hover:shadow-md transition-all duration-300"
              >
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block mb-2">Gói 0{idx + 1}</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{pkg.title}</h3>
                  <span className="text-2xl font-bold text-slate-900 block mb-4">{pkg.priceStr}</span>
                  <ul className="space-y-2 text-sm text-slate-500 mb-6">
                    {pkg.features.map((feature, fIdx) => {
                      const isNegative = feature.startsWith('Không');
                      return (
                        <li key={fIdx} className={`flex items-center space-x-2 ${isNegative ? 'text-slate-400' : ''}`}>
                          {isNegative ? (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-rose-400/80 flex-shrink-0">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-emerald-500 flex-shrink-0">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                          )}
                          <span>{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <button 
                  onClick={() => selectProduct(pkg.title, pkg.priceStr)} 
                  className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-sm transition-all text-center"
                >
                  {pkg.title.includes('Sách') ? 'Mua sách lẻ' : 'Đăng ký học Online'}
                </button>
              </div>
            ))}

            {/* Gói 3: Sách + E-learning */}
            {PACKAGES.find(p => p.id === 'pkg-3') && (() => {
              const pkg3 = PACKAGES.find(p => p.id === 'pkg-3');
              return (
                <div className="sm:col-span-2 p-6 rounded-2xl bg-white border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-slate-200 hover:shadow-md transition-all duration-300">
                  <div>
                    <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold block mb-1">Gói 03</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{pkg3.title}</h3>
                    <p className="text-xs text-slate-500 font-medium mb-2">Giải pháp ôn tập trực quan kết hợp cẩm nang thực chiến</p>
                    <span className="text-2xl font-bold text-slate-900">{pkg3.priceStr}</span>
                  </div>
                  <button 
                    onClick={() => selectProduct(pkg3.title, pkg3.priceStr)} 
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-sm transition-all text-center"
                  >
                    Chọn gói Combo Sách &amp; Online
                  </button>
                </div>
              );
            })()}
          </div>

          {/* Combo toàn diện Card */}
          {comboPackage && (
            <div className="lg:col-span-5 rounded-3xl bg-blue-50/15 border-2 border-blue-500 p-8 flex flex-col justify-between relative overflow-hidden shadow-xl shadow-blue-500/5">
              <div className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-extrabold uppercase px-3.5 py-1.5 rounded-full tracking-wider">
                Ưu đãi tốt nhất
              </div>

              <div>
                <span className="text-xs text-blue-600 uppercase tracking-widest font-bold block mb-2">Gói 04 - Khuyên chọn</span>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{comboPackage.title}</h3>
                
                <div className="space-y-1 mb-6">
                  <span className="text-sm text-slate-400 line-through block">Giá gốc thực tế: {comboPackage.originalPriceStr}</span>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">{comboPackage.priceStr}</span>
                    <span className="text-xs text-amber-600 font-bold">(Ngân sách nhà nước hỗ trợ)</span>
                  </div>
                </div>

                <div className="h-px bg-slate-100 w-full my-6"></div>

                <ul className="space-y-3.5 text-sm text-slate-700 mb-8">
                  {comboPackage.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75 6 6 9-13.5" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => selectProduct(comboPackage.title, comboPackage.priceStr)} 
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold text-base hover:from-amber-600 hover:to-orange-600 transition-all text-center shadow-lg shadow-orange-500/10"
              >
                Đăng ký Combo Toàn Diện
              </button>
            </div>
          )}
        </div>

        {/* COMBO DEEP DIVE (Bóc tách giá trị thực) */}
        <div className="max-w-4xl mx-auto border-t border-slate-100 pt-16">
          <div className="text-center space-y-4 mb-12">
            <span className="text-blue-600 text-sm font-bold uppercase tracking-wider">So Sánh Thực Tế</span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              TÍNH LẠI GIÁ TRỊ THỰC — TIẾT KIỆM ĐẾN 17.500.000đ
            </h2>
            <p className="text-slate-600 text-sm">
              Bảng so sánh chi phí bóc tách khi mua lẻ từng phần so với đăng ký tham gia chương trình Combo Toàn Diện.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Cột mua lẻ */}
            <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-slate-700 border-b border-slate-100 pb-3 mb-4">Nếu mua rời từng phần</h4>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li class="flex justify-between">
                    <span>6 ngày học trực tiếp (12 buổi)</span>
                    <span class="font-semibold text-slate-800">~ 18.000.000đ</span>
                  </li>
                  <li class="flex justify-between">
                    <span>E-learning cập nhật trọn đời</span>
                    <span class="font-semibold text-slate-800">600.000đ</span>
                  </li>
                  <li class="flex justify-between">
                    <span>Sách in chính thống độc quyền</span>
                    <span class="font-semibold text-slate-800">345.000đ</span>
                  </li>
                  <li class="flex justify-between text-slate-400">
                    <span>Bộ tài liệu &amp; Prompt mẫu</span>
                    <span class="italic text-xs">Không bán lẻ</span>
                  </li>
                  <li class="flex justify-between text-slate-400">
                    <span>Tư vấn Roadmap 30-60-90 ngày</span>
                    <span class="italic text-xs">Không bán lẻ</span>
                  </li>
                </ul>
              </div>
              <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-500">Tổng giá trị thực tế:</span>
                <span className="text-xl font-bold text-slate-800">20.000.000đ</span>
              </div>
            </div>

            {/* Cột combo */}
            <div className="p-6 rounded-2xl bg-blue-50/25 border border-blue-100/60 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-blue-600/5 rounded-full pointer-events-none"></div>
              <div>
                <h4 className="text-lg font-bold text-blue-800 border-b border-blue-100 pb-3 mb-4">Khi tham gia Combo Toàn Diện</h4>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li class="flex justify-between">
                    <span>6 ngày học trực tiếp (12 buổi)</span>
                    <span class="font-medium text-blue-700">Đã bao gồm</span>
                  </li>
                  <li class="flex justify-between">
                    <span>E-learning cập nhật trọn đời</span>
                    <span class="font-medium text-blue-700">Đã bao gồm</span>
                  </li>
                  <li class="flex justify-between">
                    <span>Sách in chính thống độc quyền</span>
                    <span class="font-medium text-blue-700">Đã bao gồm</span>
                  </li>
                  <li class="flex justify-between">
                    <span>Bộ tài liệu &amp; Prompt mẫu</span>
                    <span class="font-medium text-blue-700">Đã bao gồm</span>
                  </li>
                  <li class="flex justify-between">
                    <span>Tư vấn Roadmap 30-60-90 ngày</span>
                    <span class="font-medium text-blue-700">Đã bao gồm</span>
                  </li>
                </ul>
              </div>
              <div className="border-t border-blue-100 pt-4 mt-6 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-600">Bạn chỉ cần đóng:</span>
                  <span className="text-2xl font-extrabold text-blue-600">2.500.000đ</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold text-orange-600">
                  <span>Mức tiết kiệm thực tế:</span>
                  <span>TIẾT KIỆM 17.500.000đ</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button 
              onClick={() => selectProduct(comboPackage.title, comboPackage.priceStr)} 
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/10 transition-all"
            >
              Nhận học phí hỗ trợ ngay
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
