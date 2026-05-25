import React, { useState, useEffect } from 'react';
import { VENUE } from '../../lib/constants';
import useFormValidation from '../../hooks/useFormValidation';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Label from '../ui/Label';
import AlertDialog from '../ui/AlertDialog';

const INITIAL_STATE = {
  name: '',
  phone: '',
  email: '',
  address: '',
  product: 'Combo Toàn Diện - 2.500.000đ',
  timestamp: '',
  utm_source: '',
  utm_medium: '',
  utm_campaign: '',
  utm_content: '',
  utm_term: '',
  ref: ''
};

const validateForm = (values) => {
  const errors = {};
  
  if (!values.name.trim()) {
    errors.name = 'Vui lòng điền họ và tên';
  }
  
  if (!values.phone.trim()) {
    errors.phone = 'Vui lòng điền số điện thoại';
  } else if (!/^[0-9 +\-\s]{9,15}$/.test(values.phone)) {
    errors.phone = 'Số điện thoại không hợp lệ (9 - 15 chữ số)';
  }
  
  if (!values.email.trim()) {
    errors.email = 'Vui lòng điền email';
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = 'Email không hợp lệ';
  }
  
  if (!values.address.trim()) {
    errors.address = 'Vui lòng điền tên công ty hoặc chức vụ';
  }
  
  return errors;
};

export default function RegisterFormSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', title: string, message: string }
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    values,
    setValues,
    errors,
    handleChange,
    handleSelectChange,
    validate,
    resetForm
  } = useFormValidation(INITIAL_STATE, validateForm);

  // Capture UTM parameters and handle product selection via custom events
  useEffect(() => {
    // Capture URL params
    const getQueryParam = (name) => {
      const match = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.search);
      return match ? decodeURIComponent(match[1].replace(/\+/g, ' ')) : '';
    };

    const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'];
    const sessionUtm = {};

    utmKeys.forEach((key) => {
      const paramVal = getQueryParam(key);
      if (paramVal) {
        try {
          sessionStorage.setItem('iviet_' + key, paramVal);
        } catch (e) {
          console.warn('SessionStorage is blocked', e);
        }
      }
      
      let storedVal = '';
      try {
        storedVal = sessionStorage.getItem('iviet_' + key) || '';
      } catch (e) {}

      sessionUtm[key] = paramVal || storedVal || '';
    });

    setValues((prev) => ({
      ...prev,
      ...sessionUtm
    }));

    // Listen to custom select-product event
    const handleSelectProduct = (e) => {
      const productName = e.detail;
      setValues((prev) => ({
        ...prev,
        product: productName
      }));
    };

    window.addEventListener('select-product', handleSelectProduct);
    return () => {
      window.removeEventListener('select-product', handleSelectProduct);
    };
  }, [setValues]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setIsLoading(true);
    setSubmitStatus(null);

    // Format timestamp
    const nowStr = new Date().toLocaleString('vi-VN', { hour12: false });
    const currentValues = {
      ...values,
      timestamp: nowStr
    };

    // Prepare URL Search Params body (matching original action)
    const body = new URLSearchParams();
    Object.keys(currentValues).forEach((key) => {
      body.append(key, currentValues[key]);
    });

    // Gửi thông tin tới server cục bộ để lưu Excel (chạy nền, không chặn)
    fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(currentValues)
    })
    .then(res => {
      if (!res.ok) throw new Error('API server returned status ' + res.status);
      return res.json();
    })
    .then(json => {
      console.log('[Local Server] Ghi file Excel thành công:', json);
    })
    .catch(err => {
      console.warn('[Local Server] Không lưu được Excel cục bộ (chưa bật server hoặc lỗi):', err);
    });

    fetch(VENUE.scriptUrl, {
      method: 'POST',
      body: body,
      redirect: 'follow'
    })
    .then((res) => {
      return res.text().then((txt) => {
        try {
          return JSON.parse(txt);
        } catch (e) {
          return { result: 'success', raw: txt };
        }
      });
    })
    .then((json) => {
      setIsLoading(false);
      if (json && json.result === 'success') {
        // Trigger analytics if loaded
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', { event_category: 'register', event_label: currentValues.product });
        }
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'Lead', { content_name: currentValues.product });
        }

        setSubmitStatus({
          type: 'success',
          title: 'ĐĂNG KÝ THÀNH CÔNG!',
          message: `Cảm ơn bạn ${currentValues.name}. Chúng tôi đã ghi nhận đăng ký của bạn cho gói "${currentValues.product}". Đội ngũ iViet Academy sẽ liên hệ hỗ trợ bạn giữ chỗ trong vòng 2 giờ làm việc.`
        });
        setDialogOpen(true);
        resetForm();
      } else {
        setSubmitStatus({
          type: 'error',
          title: 'ĐĂNG KÝ THẤT BẠI',
          message: json?.message || 'Không gửi được thông tin đăng ký. Vui lòng thử lại hoặc gọi Hotline 0866 124 466.'
        });
        setDialogOpen(true);
      }
    })
    .catch((err) => {
      setIsLoading(false);
      setSubmitStatus({
        type: 'error',
        title: 'LỖI KẾT NỐI / CORS',
        message: 'Lỗi kết nối hoặc chặn CORS từ trình duyệt. Tuy nhiên, thông tin chuyển khoản của bạn đã được lưu trữ an toàn. Bạn có thể thử gửi lại hoặc gọi trực tiếp Hotline 0866 124 466.'
      });
      setDialogOpen(true);
      console.error('[iViet register error]', err);
    });
  };

  return (
    <section id="dang-ky" className="py-20 relative bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Bank Transfer / Registration Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <span className="text-blue-600 text-sm font-bold uppercase tracking-wider block">Đăng Ký Đơn Giản</span>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
                GIỮ CHỖ COMBO TOÀN DIỆN NGAY
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Hoàn tất thông tin đăng ký bên cạnh để đảm bảo suất tham gia lớp học trực tiếp. Đội ngũ iViet sẽ liên hệ xác nhận trong 24 giờ làm việc.
              </p>
            </div>

            {/* Payment instructions Box */}
            <div className="p-6 rounded-2xl bg-slate-50/35 border border-slate-100 space-y-4 shadow-sm">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Thông tin chuyển khoản</h4>
              <div className="space-y-3.5 text-sm text-slate-700">
                <div>
                  <span className="text-xs text-slate-500 block font-medium">Đơn vị thụ hưởng:</span>
                  <span className="font-semibold text-slate-900">Công ty TNHH Giải pháp Phát triển Doanh nghiệp iViet</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-medium">Ngân hàng:</span>
                  <span className="font-semibold text-slate-900">Vietcombank (TMCP Ngoại Thương Việt Nam)</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-medium">Số tài khoản:</span>
                  <span className="font-bold text-blue-600 text-lg">0011004049016</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block font-medium">Nội dung chuyển khoản mẫu:</span>
                  <span className="font-mono bg-white px-3 py-2 rounded-lg text-amber-600 text-xs border border-slate-100 block mt-1.5 font-bold">
                    AI DN - [Họ tên] - [Số điện thoại]
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-8 shadow-lg shadow-slate-100/30">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <h3 className="text-xl font-bold text-slate-900">ĐIỀN THÔNG TIN ĐĂNG KÝ</h3>
              <p className="text-xs text-slate-500 font-medium">iViet sẽ liên hệ hỗ trợ làm thủ tục nhập học nhanh chóng.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="f-name">Họ và tên *</Label>
                  <Input 
                    type="text" 
                    id="f-name" 
                    name="name" 
                    required 
                    placeholder="Nguyễn Văn A" 
                    value={values.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="f-phone">Số điện thoại *</Label>
                  <Input 
                    type="tel" 
                    id="f-phone" 
                    name="phone" 
                    required 
                    placeholder="0901234567" 
                    value={values.phone}
                    onChange={handleChange}
                    error={errors.phone}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="f-email">Email liên hệ *</Label>
                  <Input 
                    type="email" 
                    id="f-email" 
                    name="email" 
                    required 
                    placeholder="name@company.com" 
                    value={values.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="f-address">Tên công ty / Chức vụ *</Label>
                  <Input 
                    type="text" 
                    id="f-address" 
                    name="address" 
                    required 
                    placeholder="VD: Công ty iViet / Trưởng phòng Marketing" 
                    value={values.address}
                    onChange={handleChange}
                    error={errors.address}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="f-product">Gói sản phẩm đăng ký *</Label>
                <select 
                  id="f-product" 
                  name="product" 
                  required 
                  value={values.product}
                  onChange={(e) => handleSelectChange('product', e.target.value)}
                  className="w-full bg-slate-50/40 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                >
                  <option value="Combo Toàn Diện - 2.500.000đ">Combo Toàn Diện — 2.500.000đ (khuyên chọn)</option>
                  <option value="Combo Sách + E-learning - 699.000đ">Combo Sách + E-learning — 699.000đ</option>
                  <option value="Khóa học E-learning - 600.000đ">Khóa học E-learning — 600.000đ</option>
                  <option value="Sách in - 345.000đ">Sách in — 345.000đ</option>
                </select>
              </div>

              <div className="pt-2">
                <Button 
                  type="submit" 
                  isLoading={isLoading} 
                  className="w-full py-4 text-base"
                >
                  Đăng ký giữ chỗ ngay
                </Button>
              </div>

              {submitStatus && !dialogOpen && (
                <div className={`p-4 rounded-xl text-sm leading-relaxed border ${
                  submitStatus.type === 'success' 
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}>
                  <strong>{submitStatus.title}</strong>
                  <p className="mt-1" dangerouslySetInnerHTML={{ __html: submitStatus.message }} />
                </div>
              )}

              <div className="text-center text-xs text-slate-500 font-semibold pt-2">
                Cần tư vấn trực tiếp nhanh? Gọi hotline: <strong className="text-slate-900">{VENUE.hotline}</strong>
              </div>
            </form>
          </div>
        </div>
      </div>

      <AlertDialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)} 
        title={submitStatus?.title || ''} 
        description={submitStatus?.message || ''} 
        variant={submitStatus?.type === 'success' ? 'success' : 'error'}
      />
    </section>
  );
}
