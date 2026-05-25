import { fork } from 'child_process';
import fs from 'fs';
import path from 'path';
import XLSX from 'xlsx';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_FILE_NAME = 'registrations_db_test.json';
const EXCEL_FILE_NAME = 'danh_sach_dang_ky_test.xlsx';
const DB_FILE_PATH = path.join(__dirname, DB_FILE_NAME);
const EXCEL_FILE_PATH = path.join(__dirname, EXCEL_FILE_NAME);

// Clean up files before starting
function cleanFiles() {
  if (fs.existsSync(DB_FILE_PATH)) fs.unlinkSync(DB_FILE_PATH);
  if (fs.existsSync(EXCEL_FILE_PATH)) fs.unlinkSync(EXCEL_FILE_PATH);
  const tempExcel = path.join(__dirname, `~$${EXCEL_FILE_NAME}`);
  if (fs.existsSync(tempExcel)) fs.unlinkSync(tempExcel);
}

async function runTests() {
  cleanFiles();

  console.log('Starting local Express server with test files...');
  const serverProcess = fork('server.js', [], {
    silent: true,
    env: {
      ...process.env,
      DB_FILE_NAME: DB_FILE_NAME,
      EXCEL_FILE_NAME: EXCEL_FILE_NAME
    }
  });

  // Listen to server output to know when it is ready
  await new Promise((resolve) => {
    serverProcess.stdout.on('data', (data) => {
      const output = data.toString();
      console.log(`[Server Log] ${output.trim()}`);
      if (output.includes('iViet Local Server đang chạy')) {
        resolve();
      }
    });
    serverProcess.stderr.on('data', (data) => {
      console.error(`[Server Error] ${data.toString().trim()}`);
    });
  });

  try {
    // ----------------------------------------------------
    // Test 1: Register first user
    // ----------------------------------------------------
    console.log('\n--- TEST 1: Register first user ---');
    const res1 = await fetch('http://localhost:5001/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Nguyen Van A',
        phone: '0901234567',
        email: 'vana@gmail.com',
        address: 'iViet Tester',
        product: 'Combo Toàn Diện - 2.500.000đ'
      })
    });
    const result1 = await res1.json();
    console.log('Test 1 Response:', result1);

    // Verify Excel created and contains user A
    if (!fs.existsSync(EXCEL_FILE_PATH)) throw new Error('Excel file was not created!');
    let workbook = XLSX.readFile(EXCEL_FILE_PATH);
    let sheet = workbook.Sheets[workbook.SheetNames[0]];
    let data = XLSX.utils.sheet_to_json(sheet);
    console.log('Excel contents after Test 1:', data);

    if (data.length !== 1) throw new Error(`Expected 1 row, got ${data.length}`);
    if (data[0]['Họ và tên'] !== 'Nguyen Van A') throw new Error('Name mismatch!');
    if (data[0]['STT'] !== 1) throw new Error('Expected STT to be 1');

    // ----------------------------------------------------
    // Test 2: Modify Excel to add note and contact time
    // ----------------------------------------------------
    console.log('\n--- TEST 2: Add Ghi chú and Thời gian liên lạc directly in Excel ---');
    data[0]['Ghi chú'] = 'Đã liên hệ, khách OK';
    data[0]['Thời gian liên lạc'] = '10:30 22/05/2026';
    
    let newSheet = XLSX.utils.json_to_sheet(data);
    let newWorkbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(newWorkbook, newSheet, 'Registrations');
    XLSX.writeFile(newWorkbook, EXCEL_FILE_PATH);
    console.log('Excel file modified directly.');

    // ----------------------------------------------------
    // Test 3: Register second user and verify note is preserved
    // ----------------------------------------------------
    console.log('\n--- TEST 3: Register second user ---');
    const res2 = await fetch('http://localhost:5001/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Tran Thi B',
        phone: '0909876543',
        email: 'thib@gmail.com',
        address: 'iViet Manager',
        product: 'Sách in - 345.000đ'
      })
    });
    const result2 = await res2.json();
    console.log('Test 3 Response:', result2);

    workbook = XLSX.readFile(EXCEL_FILE_PATH);
    sheet = workbook.Sheets[workbook.SheetNames[0]];
    data = XLSX.utils.sheet_to_json(sheet);
    console.log('Excel contents after Test 3:', data);

    if (data.length !== 2) throw new Error(`Expected 2 rows, got ${data.length}`);
    if (data[0]['Ghi chú'] !== 'Đã liên hệ, khách OK') throw new Error('Ghi chú was not preserved!');
    if (data[0]['Thời gian liên lạc'] !== '10:30 22/05/2026') throw new Error('Thời gian liên lạc was not preserved!');
    if (data[1]['Họ và tên'] !== 'Tran Thi B') throw new Error('Second user name mismatch!');
    if (data[1]['STT'] !== 2) throw new Error('Expected second STT to be 2');

    // ----------------------------------------------------
    // Test 4: Manually add a fake row to Excel (Tự gõ thêm bừa bãi)
    // ----------------------------------------------------
    console.log('\n--- TEST 4: Manually add a fake row in Excel ---');
    data.push({
      'STT': 99,
      'Thời gian': '21/05/2026 15:30',
      'Họ và tên': 'Kẻ Giả Mạo',
      'Số điện thoại': '0999999999',
      'Email': 'giamao@hacker.com',
      'Công ty / Chức danh': 'Hacker Corp',
      'Gói đăng ký': 'Combo Toàn Diện - 2.500.000đ',
      'Ghi chú': 'Hàng tự thêm trái phép'
    });
    newSheet = XLSX.utils.json_to_sheet(data);
    newWorkbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(newWorkbook, newSheet, 'Registrations');
    XLSX.writeFile(newWorkbook, EXCEL_FILE_PATH);
    console.log('Excel file modified with fake row.');

    // ----------------------------------------------------
    // Test 5: Register third user and verify fake row is deleted
    // ----------------------------------------------------
    console.log('\n--- TEST 5: Register third user and check deletion of fake row ---');
    const res3 = await fetch('http://localhost:5001/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Le Van C',
        phone: '0912345678',
        email: 'vanc@gmail.com',
        address: 'iViet Staff',
        product: 'Sách in - 345.000đ'
      })
    });
    const result3 = await res3.json();
    console.log('Test 5 Response:', result3);

    workbook = XLSX.readFile(EXCEL_FILE_PATH);
    sheet = workbook.Sheets[workbook.SheetNames[0]];
    data = XLSX.utils.sheet_to_json(sheet);
    console.log('Excel contents after Test 5:', data);

    // Should only have 3 rows: A, B, C. Kẻ Giả Mạo should be deleted.
    if (data.length !== 3) throw new Error(`Expected exactly 3 rows, got ${data.length}`);
    const names = data.map(r => r['Họ và tên']);
    if (names.includes('Kẻ Giả Mạo')) throw new Error('Fake row was NOT deleted!');
    if (data[2]['Họ và tên'] !== 'Le Van C') throw new Error('Third user name mismatch!');
    if (data[2]['STT'] !== 3) throw new Error('Expected third STT to be 3');

    console.log('\n======================================');
    console.log('✅ ALL TESTS PASSED SUCCESSFULLY! ✅');
    console.log('======================================');

  } catch (err) {
    console.error('\n❌ TEST FAILED: ❌');
    console.error(err);
    process.exitCode = 1;
  } finally {
    console.log('Stopping local Express server...');
    serverProcess.kill();
    cleanFiles();
  }
}

runTests();
