# Charoensin Christmas Festival 2026

เว็บไซต์บันทึกกิจกรรมเทศกาลคริสต์มาสโรงเรียน ธีม Dark Purple / Violet

## โครงสร้าง
- `public/` หน้าเว็บ HTML, CSS และ JavaScript
- `src/index.js` Cloudflare Worker สำหรับเสิร์ฟ Static Assets และอ่านภาพจาก R2
- `wrangler.toml` ตัวอย่างการตั้งค่า Workers Static Assets และ R2

## R2
ตั้ง R2 binding ชื่อ `home` ใน Worker ให้ชี้ไปยัง bucket เดิมของคุณ
วางภาพไว้ใน R2 เช่น `gallery/christmas-01.jpg` แล้วเรียกผ่าน:
`https://charoensin.deklabstudio.workers.dev/media/gallery/christmas-01.jpg`

## ก่อน Deploy
ใน `wrangler.toml` เปลี่ยน `REPLACE_WITH_YOUR_EXISTING_R2_BUCKET_NAME` เป็นชื่อ bucket จริง
หรือถ้าใช้ Cloudflare Dashboard อยู่แล้ว ให้คง binding `home` เดิม และตั้ง Static Assets binding เป็น `ASSETS` ตามโครงสร้างนี้

หมายเหตุ: เนื้อหากิจกรรมและภาพเป็นพื้นที่ตัวอย่าง ยังไม่ได้ใส่ข้อมูลหรือภาพจริงของโรงเรียน
