/**
 * Google Apps Script để nhận thông tin đăng ký từ Landing Page iViet
 * và tự động ghi vào Google Sheets.
 * 
 * HƯỚNG DẪN SỬ DỤNG:
 * 1. Tạo 1 Google Sheet mới, dòng 1 điền các tiêu đề:
 *    STT | Thời gian | Họ và tên | Số điện thoại | Email | Công ty / Chức danh | Gói đăng ký | UTM Source | UTM Medium | UTM Campaign | UTM Content | UTM Term | Ref
 * 2. Vào Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Dán toàn bộ mã nguồn này vào và Lưu lại.
 * 4. Bấm Triển khai (Deploy) -> Triển khai mới (New deployment) -> Chọn Ứng dụng web (Web app).
 *    - Thực thi dưới dạng: Tôi (email của bạn)
 *    - Ai có quyền truy cập: Mọi người (Anyone)
 * 5. Bấm Triển khai, cấp quyền cho script và sao chép URL Web App nhận được dán vào file `.env`.
 */

function doPost(e) {
  try {
    // 1. Mở Sheet đang hoạt động
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 2. Nhận các tham số được gửi từ Form
    var params = e.parameter;
    
    // 3. Lấy dữ liệu chi tiết
    var timestamp = params.timestamp || new Date().toLocaleString("vi-VN");
    var name = params.name || "";
    var phone = params.phone || "";
    var email = params.email || "";
    var address = params.address || "";
    var product = params.product || "";
    var utm_source = params.utm_source || "";
    var utm_medium = params.utm_medium || "";
    var utm_campaign = params.utm_campaign || "";
    var utm_content = params.utm_content || "";
    var utm_term = params.utm_term || "";
    var ref = params.ref || "";
    
    // Tự động tính số thứ tự STT tiếp theo
    var stt = sheet.getLastRow();
    
    // 4. Ghi hàng mới vào Sheet
    sheet.appendRow([
      stt, 
      timestamp, 
      name, 
      phone, 
      email, 
      address, 
      product, 
      utm_source, 
      utm_medium, 
      utm_campaign, 
      utm_content, 
      utm_term, 
      ref
    ]);
    
    // Trả về phản hồi thành công dạng JSON
    return ContentService.createTextOutput(JSON.stringify({
      "result": "success",
      "row": stt
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Trả về lỗi nếu có
    return ContentService.createTextOutput(JSON.stringify({
      "result": "error",
      "error": error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Hàm doGet hỗ trợ test kiểm tra trạng thái hoạt động của API qua trình duyệt
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    "status": "active",
    "message": "iViet Google Sheet API đang hoạt động bình thường!"
  })).setMimeType(ContentService.MimeType.JSON);
}
