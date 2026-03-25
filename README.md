# ITMS - IT Management System (PEA Computer Asset Management)

ระบบจัดการทรัพย์สินไอที (IT Management System) พัฒนาด้วย React + Vite + Tailwind CSS และเชื่อมต่อกับ Google Sheets

## วิธีการ Deploy บน Vercel

คุณสามารถนำโปรเจกต์นี้ไป Deploy บน Vercel ได้ง่ายๆ ตามขั้นตอนดังนี้:

### 1. เตรียมโปรเจกต์
- ตรวจสอบว่าไฟล์ `package.json`, `vite.config.ts`, และ `vercel.json` อยู่ครบถ้วน
- โปรเจกต์นี้ใช้ Vite ซึ่ง Vercel จะตรวจพบโดยอัตโนมัติ

### 2. การตั้งค่าบน Vercel
1. นำโปรเจกต์นี้ขึ้น GitHub Repository
2. ไปที่ [Vercel Dashboard](https://vercel.com/dashboard)
3. กด **New Project** และเลือก Repository ของคุณ
4. ในส่วน **Framework Preset** เลือกเป็น **Vite**
5. **Build and Output Settings**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. **Environment Variables** (ถ้ามี):
   - หากมีการใช้ AI ให้เพิ่ม `GEMINI_API_KEY` ในส่วนนี้

### 3. การตั้งค่า Google Sheets (Apps Script)
เพื่อให้ระบบบันทึกข้อมูลได้ คุณต้อง Deploy Apps Script:
1. เปิด Google Sheets ที่ใช้งาน
2. ไปที่ **Extensions** > **Apps Script**
3. วางโค้ด `doPost` (มีตัวอย่างอยู่ในไฟล์ `src/services/sheetService.ts`)
4. กด **Deploy** > **New Deployment**
5. เลือก Type เป็น **Web App**
6. ตั้งค่า **Who has access** เป็น **Anyone**
7. คัดลอก URL ที่ได้ไปวางใน `APPS_SCRIPT_URL` ในไฟล์ `src/services/sheetService.ts`

## โครงสร้างโปรเจกต์
- `src/App.tsx`: คอมโพเนนต์หลักของแอป
- `src/services/sheetService.ts`: ส่วนเชื่อมต่อกับ Google Sheets
- `vercel.json`: การตั้งค่า Routing สำหรับ Vercel (SPA)
- `tailwind.config.js`: การตั้งค่าธีมและสี (PEA Purple)

## สคริปต์ที่ใช้งาน
- `npm run dev`: รันแอปในโหมด Development
- `npm run build`: สร้างไฟล์สำหรับ Production (จะอยู่ในโฟลเดอร์ `dist`)
- `npm run lint`: ตรวจสอบความถูกต้องของ TypeScript
