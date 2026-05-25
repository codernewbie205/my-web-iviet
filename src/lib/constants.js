export const AUDIENCES = [
  {
    id: 'owner',
    title: 'Chủ doanh nghiệp',
    desc: 'Cần nắm bắt xu hướng vĩ mô, xây dựng chiến lược AI, phân bổ ngân sách tối ưu và dẫn dắt sự thay đổi trong toàn tổ chức.'
  },
  {
    id: 'manager',
    title: 'Quản lý cấp trung',
    desc: 'Các Trưởng/Phó phòng ban cần giải pháp số hóa quy trình nghiệp vụ, nâng cao hiệu suất làm việc của đội nhóm thực tế.'
  },
  {
    id: 'finance',
    title: 'Phụ trách tài chính',
    desc: 'Kế toán trưởng, kiểm soát dòng tiền muốn ứng dụng AI để đọc số nhanh, phân tích báo cáo và tối ưu hóa chi phí vận hành.'
  },
  {
    id: 'sales-marketing',
    title: 'Marketing & Sales',
    desc: 'Chuyên viên, quản lý kinh doanh muốn ứng dụng AI tự động sản xuất content, thiết kế phễu và tối ưu hóa quảng cáo đa kênh.'
  }
];

export const PACKAGES = [
  {
    id: 'pkg-1',
    title: 'Sách in độc quyền',
    price: 345000,
    priceStr: '345.000đ',
    features: [
      'Sách in bản quyền giao tận tay',
      'Không có khóa học trực tiếp',
      'Không bao gồm e-learning'
    ],
    isPopular: false
  },
  {
    id: 'pkg-2',
    title: 'Khóa học E-learning',
    price: 600000,
    priceStr: '600.000đ',
    features: [
      'Học trực tuyến trọn đời trên hệ thống',
      'Cập nhật video bài giảng định kỳ',
      'Không có sách in đi kèm'
    ],
    isPopular: false
  },
  {
    id: 'pkg-3',
    title: 'Sách + Khóa học E-learning',
    price: 699000,
    priceStr: '699.000đ',
    features: [
      'Sách in bản quyền giao tận tay',
      'Học trực tuyến trọn đời trên hệ thống',
      'Cập nhật video bài giảng định kỳ'
    ],
    isPopular: false
  },
  {
    id: 'pkg-4',
    title: 'Combo Toàn Diện',
    price: 2500000,
    priceStr: '2.500.000đ',
    originalPriceStr: '20.000.000đ',
    isCombo: true,
    isPopular: true,
    features: [
      '6 ngày học trực tiếp (12 buổi) thực chiến chất lượng cao tại Hà Nội.',
      'Tài khoản E-learning cập nhật trọn đời.',
      'Tặng kèm sách in chính thống của Bùi Quang Cường.',
      'Bộ tài liệu & hướng dẫn thao tác (Prompt HR, dashboard tài chính).',
      'Cam kết đồng hành định hướng Roadmap 30-60-90 ngày.'
    ]
  }
];

export const MODULES = [
  {
    id: 1,
    title: 'TỔNG QUAN AI CHO BAN LÃNH ĐẠO',
    duration: '3 buổi học trực tiếp',
    desc: 'Đặt nền móng tư duy ứng dụng AI cho người đứng đầu tổ chức. Giúp ban lãnh đạo hiểu rõ bức tranh công nghệ vĩ mô để phân bổ ngân sách, định hướng chính xác và quản trị hiệu quả tiến trình chuyển đổi số.',
    sessions: [
      { num: 1, title: 'Xu hướng AI & Ứng dụng doanh nghiệp', desc: 'Bức tranh toàn cảnh AI 2026, phân loại công cụ và cơ hội thực chiến của doanh nghiệp Việt Nam.' },
      { num: 2, title: 'Nguyên lý quản trị & điều hành', desc: 'Gắn AI vào khung quản trị chuẩn: từ chiến lược, vận hành cho tới kiểm soát và ra quyết định cấp cao.' },
      { num: 3, title: 'AI thực chiến dành riêng cho Lãnh đạo', desc: 'Phân tích đối thủ cạnh tranh, lập dự thảo nhanh, báo cáo thông minh và lập kế hoạch chiến lược tự động.' }
    ]
  },
  {
    id: 2,
    title: 'ỨNG DỤNG AI TRONG NHÂN SỰ & HÀNH CHÍNH',
    duration: '2 buổi học trực tiếp',
    desc: 'Biến bộ phận HR từ khối hậu cần thuần túy trở thành động cơ thúc đẩy năng suất và phát triển nguồn nhân lực chất lượng cao thông qua các công cụ tự động hóa thông minh.',
    sessions: [
      { num: 1, title: 'Nguyên lý quản trị nhân sự hiện đại', desc: 'Khung quản trị nhân sự chuẩn mực: tuyển dụng, đào tạo, đánh giá năng lực, thu hút và giữ chân nhân tài số.' },
      { num: 2, title: 'AI tối ưu hóa công việc HR & Hành chính', desc: 'Tự động hóa soạn thảo mô tả công việc (JD), lọc hồ sơ ứng viên (CV), lập ngân hàng câu hỏi phỏng vấn, soạn thảo thông báo và quản lý văn bản nội bộ.' }
    ],
    deliverable: 'Học viên mang về bộ công cụ HR-AI mẫu gồm các Prompt tuyển dụng và template quy trình hành chính dùng được ngay.'
  },
  {
    id: 3,
    title: 'ỨNG DỤNG AI TRONG TÀI CHÍNH',
    duration: '3 buổi học trực tiếp',
    desc: 'Giúp doanh nghiệp làm chủ các chỉ số tài chính thông qua AI. Phân tích báo cáo quản trị nhanh chóng, dự báo dòng tiền chính xác để giảm thiểu rủi ro hoạt động.',
    sessions: [
      { num: 1, title: 'Nguyên lý quản trị tài chính', desc: 'Xây dựng chỉ số tài chính trọng yếu: Dòng tiền, tối ưu hóa điểm hòa vốn, cấu trúc vốn an toàn cho doanh nghiệp.' },
      { num: 2, title: 'Nguyên lý phân tích tài chính', desc: 'Đọc vị báo cáo kết quả kinh doanh, bảng cân đối kế toán nhanh chóng, phát hiện điểm nóng lãng phí chi phí.' },
      { num: 3, title: 'AI trong phân tích tài chính thực tế', desc: 'Ứng dụng ChatGPT/Gemini đọc số liệu thô Excel, trực quan hóa dòng tiền và hỗ trợ lập dự báo ngân sách tự động.' }
    ]
  },
  {
    id: 4,
    title: 'ỨNG DỤNG AI TRONG MARKETING & SALES',
    duration: '3 buổi học trực tiếp',
    desc: 'Đẩy mạnh doanh số bán hàng và tối ưu hóa ngân sách tiếp thị. Ứng dụng AI từ cơ bản đến nâng cao để tạo nội dung đa nền tảng, thiết kế phễu tự động hóa và chăm sóc khách hàng liên tục.',
    sessions: [
      { num: 1, title: 'AI Marketing & Sales cơ bản', desc: 'Lập kế hoạch nội dung mạng xã hội, viết email bán hàng hàng loạt, soạn kịch bản gọi điện telesales.' },
      { num: 2, title: 'AI chuyên sâu Marketing & Sales', desc: 'Cá nhân hóa trải nghiệm khách hàng dựa trên hành vi mua sắm, thiết lập hệ thống chatbot trả lời tự động đa kênh.' },
      { num: 3, title: 'AI nâng cao – tối ưu hiệu quả', desc: 'A/B testing tự động bằng AI, phân tích hiệu quả chiến dịch quảng cáo và đề xuất ngân sách tiếp thị tối ưu.' }
    ]
  },
  {
    id: 5,
    title: 'TỔNG KẾT & ĐỊNH HƯỚNG TRIỂN KHAI THỰC TẾ',
    duration: '1 buổi tổng kết & định hướng',
    desc: 'Không dừng lại ở việc học, chương trình giúp học viên hệ thống hóa toàn bộ kiến thức và cam kết đồng hành thiết lập lộ trình ứng dụng cụ thể tùy theo từng quy mô doanh nghiệp nghiệp vụ thực tế.',
    sessions: [
      { num: 1, title: 'Hệ thống hóa kiến thức', desc: 'Tổng kết và liên kết mạch logic của cả 4 module nghiệp vụ trước đó.' },
      { num: 2, title: 'Tư vấn theo quy mô doanh nghiệp', desc: 'Định hướng giải pháp phù hợp cho các doanh nghiệp siêu nhỏ, SME hoặc tập đoàn lớn.' },
      { num: 3, title: 'Roadmap hành động 30-60-90 ngày', desc: 'Xây dựng lộ trình từng giai đoạn cụ thể để áp dụng AI vào quy trình tại chính đơn vị công tác của học viên.' }
    ]
  }
];

export const VENUE = {
  name: 'Tòa nhà NIC Cầu Giấy',
  address: 'Tầng 6, số 7 Tôn Thất Thuyết, Cầu Giấy, Hà Nội',
  k1_dates: 'Ngày 9, 10, 11, 16, 17, 18 tháng 6',
  k2_dates: 'Ngày 12, 13, 14, 19, 20, 21 tháng 6',
  max_seats: 50,
  registered: 42,
  hotline: '0866 124 466',
  scriptUrl: import.meta.env.VITE_API_URL || ''
};
