import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import XLSX from 'xlsx';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;
const EXCEL_FILE_NAME = process.env.EXCEL_FILE_NAME || 'danh_sach_dang_ky.xlsx';
const EXCEL_FILE_PATH = path.join(__dirname, EXCEL_FILE_NAME);
const DB_FILE_NAME = process.env.DB_FILE_NAME || 'registrations_db.json';
const DB_FILE_PATH = path.join(__dirname, DB_FILE_NAME);

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve built frontend if it exists
const distPath = path.join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}

// API endpoint for registration
app.post('/api/register', (req, res) => {
  try {
    const data = req.body;
    console.log('[Local Server] Nhận thông tin đăng ký:', data);

    // 1. Đọc database cục bộ để làm Source of Truth
    let dbData = [];
    if (fs.existsSync(DB_FILE_PATH)) {
      try {
        dbData = JSON.parse(fs.readFileSync(DB_FILE_PATH, 'utf8'));
      } catch (err) {
        console.error('[Local Server] Lỗi đọc file database JSON:', err);
        dbData = [];
      }
    }

    // 2. Tạo bản ghi mới với STT tăng dần
    const stt = dbData.length + 1;
    const newRecord = {
      stt: stt,
      timestamp: data.timestamp || new Date().toLocaleString('vi-VN'),
      name: data.name || '',
      phone: data.phone || '',
      email: data.email || '',
      address: data.address || '',
      product: data.product || '',
      utm_source: data.utm_source || '',
      utm_medium: data.utm_medium || '',
      utm_campaign: data.utm_campaign || '',
      utm_content: data.utm_content || '',
      utm_term: data.utm_term || '',
      ref: data.ref || ''
    };

    // Thêm vào database và lưu lại
    dbData.push(newRecord);
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(dbData, null, 2), 'utf8');
    console.log(`[Local Server] Đã cập nhật database cục bộ (Tổng số: ${dbData.length})`);

    // 3. Đọc dữ liệu từ file Excel hiện tại để giữ lại các cột Ghi chú và Thời gian liên lạc thủ công
    let manualFieldsMap = {};
    if (fs.existsSync(EXCEL_FILE_PATH)) {
      try {
        const tempWorkbook = XLSX.readFile(EXCEL_FILE_PATH);
        const tempSheetName = tempWorkbook.SheetNames[0] || 'Registrations';
        const tempWorksheet = tempWorkbook.Sheets[tempSheetName];
        const tempExcelData = XLSX.utils.sheet_to_json(tempWorksheet);

        tempExcelData.forEach((row) => {
          const rowStt = Number(row['STT']);
          if (rowStt && !isNaN(rowStt)) {
            manualFieldsMap[rowStt] = {
              note: row['Ghi chú'] || '',
              contactTime: row['Thời gian liên lạc'] || ''
            };
          }
        });
      } catch (err) {
        console.warn('[Local Server] Cảnh báo đọc Excel để giữ Ghi chú:', err.message);
      }
    }

    // 4. Xây dựng lại danh sách hàng Excel chỉ từ Database Source of Truth
    // Các hàng tự gõ thêm thủ công ngoài database sẽ không được map và tự động biến mất
    const finalExcelRows = dbData.map((record) => {
      const manual = manualFieldsMap[record.stt] || { note: '', contactTime: '' };
      return {
        'STT': record.stt,
        'Thời gian': record.timestamp,
        'Họ và tên': record.name,
        'Số điện thoại': record.phone,
        'Email': record.email,
        'Công ty / Chức danh': record.address,
        'Gói đăng ký': record.product,
        'UTM Source': record.utm_source,
        'UTM Medium': record.utm_medium,
        'UTM Campaign': record.utm_campaign,
        'Ghi chú': manual.note,
        'Thời gian liên lạc': manual.contactTime
      };
    });

    // 5. Ghi dữ liệu sạch vào Excel
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(finalExcelRows);

    // Điều chỉnh độ rộng cột
    const colWidths = [
      { wch: 8 },  // STT
      { wch: 22 }, // Thời gian
      { wch: 25 }, // Họ và tên
      { wch: 15 }, // Số điện thoại
      { wch: 25 }, // Email
      { wch: 35 }, // Công ty / Chức danh
      { wch: 35 }, // Gói đăng ký
      { wch: 15 }, // UTM Source
      { wch: 15 }, // UTM Medium
      { wch: 15 }, // UTM Campaign
      { wch: 35 }, // Ghi chú
      { wch: 25 }  // Thời gian liên lạc
    ];
    worksheet['!cols'] = colWidths;

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Registrations');
    XLSX.writeFile(workbook, EXCEL_FILE_PATH);

    console.log(`[Local Server] Đã cập nhật file Excel bảo mật tại: ${EXCEL_FILE_PATH}`);

    return res.status(200).json({
      result: 'success',
      message: 'Thông tin đăng ký đã được ghi và đồng bộ Excel thành công.',
      filePath: EXCEL_FILE_PATH
    });

  } catch (error) {
    console.error('[Local Server] Lỗi khi xử lý lưu Excel:', error);
    return res.status(500).json({
      result: 'error',
      message: 'Có lỗi xảy ra trên server cục bộ khi ghi dữ liệu vào file Excel.',
      error: error.message
    });
  }
});

// Single Page Application routing (fallback to index.html if request is not an API)
if (fs.existsSync(distPath)) {
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// Start Server
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`  iViet Local Server đang chạy tại cổng: ${PORT}`);
  console.log(`  File Excel sẽ được lưu tại: ${EXCEL_FILE_PATH}`);
  console.log(`==================================================`);
});
