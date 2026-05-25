import React from 'react';
import { AUDIENCES } from '../../lib/constants';

export default function AudienceSection() {
  return (
    <section id="doi-tuong" className="py-20 bg-slate-50/35 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-blue-600 text-sm font-bold uppercase tracking-wider">Chương Trình Chuyên Biệt</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            ĐỐI TƯỢNG PHÙ HỢP NHẤT VỚI KHÓA HỌC
          </h2>
          <p className="text-slate-600">
            Chương trình được thiết kế chuyên biệt cho những người đang trực tiếp vận hành doanh nghiệp thực tế.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUDIENCES.map((aud) => (
            <div key={aud.id} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-blue-300 hover:shadow-md hover:scale-[1.01] transition-all duration-300">
              <h3 className="text-lg font-bold text-slate-900 mb-2">{aud.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{aud.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
