# PADCHAFOTO - Cloudflare Pages & R2 Deployment Guide

คู่มือการ Deploy เว็บไซต์ PADCHAFOTO ไปยัง Cloudflare Pages พร้อมเชื่อม R2 Object Storage สำหรับเก็บรูปภาพ

---

## ขั้นตอนที่ 1: เตรียม Cloudflare Account

### 1.1 สร้าง Cloudflare Account (ถ้ายังไม่มี)
1. ไปที่ https://dash.cloudflare.com/sign-up
2. ลงทะเบียนด้วย Email และสร้างรหัสผ่าน
3. ยืนยัน Email
4. เลือก Free Plan (เพียงพอสำหรับเริ่มต้น)

### 1.2 สร้าง R2 Bucket
1. ใน Cloudflare Dashboard ไปที่ **R2** (ในเมนูด้านซ้าย)
2. คลิก **Create bucket**
3. ตั้งชื่อ: `padchafoto`
4. เลือก Region: **Auto (ระบบจะเลือกให้อัตโนมัติ)**
5. คลิก **Create bucket**

### 1.3 สร้าง API Token สำหรับ R2
1. ไปที่ **R2 Settings** → **API Tokens**
2. คลิก **Create API token**
3. ตั้งชื่อ: `padchafoto-deployment`
4. เลือก Permission: **Admin** (เพื่อให้สามารถ upload ได้)
5. คลิก **Create Token**
6. **คัดลอกและเก็บ Token ไว้** (จะใช้ในขั้นตอนต่อไป)
   - Access Key ID
   - Secret Access Key

---

## ขั้นตอนที่ 2: เชื่อม GitHub Repository

### 2.1 สร้าง GitHub Repository
1. ไปที่ https://github.com/new
2. ตั้งชื่อ Repository: `padchafoto`
3. เลือก **Public** (หรือ Private ตามต้องการ)
4. คลิก **Create repository**

### 2.2 Push Code ไปยัง GitHub
ในเครื่องของคุณ (หรือ Manus Management UI):

```bash
cd /home/ubuntu/padchafoto

# Initialize git (ถ้ายังไม่มี)
git init
git add .
git commit -m "Initial commit: PADCHAFOTO website"

# เพิ่ม remote repository
git remote add origin https://github.com/YOUR_USERNAME/padchafoto.git

# Push ไปยัง GitHub
git branch -M main
git push -u origin main
```

**หมายเหตุ:** แทนที่ `YOUR_USERNAME` ด้วย GitHub username ของคุณ

---

## ขั้นตอนที่ 3: Deploy ไปยัง Cloudflare Pages

### 3.1 เชื่อม GitHub กับ Cloudflare Pages
1. ใน Cloudflare Dashboard ไปที่ **Pages** (ในเมนูด้านซ้าย)
2. คลิก **Create a project**
3. เลือก **Connect to Git**
4. ล็อกอิน GitHub (ถ้ายังไม่ได้ล็อกอิน)
5. เลือก Repository: `padchafoto`
6. คลิก **Begin setup**

### 3.2 ตั้งค่า Build Configuration
ในหน้า "Set up builds and deployments":

| ฟิลด์ | ค่า |
|------|-----|
| **Framework preset** | Vite |
| **Build command** | `pnpm build` |
| **Build output directory** | `dist/public` |
| **Root directory** | (ปล่อยว่าง) |

**สำคัญ:** ตรวจสอบให้แน่ใจว่า Build output directory เป็น `dist/public`

### 3.3 ตั้งค่า Environment Variables
ก่อนคลิก "Save and Deploy" ให้เพิ่ม Environment Variables:

```
VITE_APP_TITLE = PADCHAFOTO
VITE_APP_LOGO = https://d2xsxph8kpxj0f.cloudfront.net/...
```

(ค่าเหล่านี้จะถูก inject อัตโนมัติจาก Manus)

### 3.4 Deploy
1. คลิก **Save and Deploy**
2. รอให้ Cloudflare build และ deploy เสร็จ (ประมาณ 2-5 นาที)
3. เมื่อเสร็จ จะได้ URL: `https://padchafoto.pages.dev`

---

## ขั้นตอนที่ 4: เชื่อม R2 Object Storage

### 4.1 อัพเดท Code เพื่อใช้ R2
แก้ไขไฟล์ `client/src/lib/portfolioData.ts`:

```typescript
// ก่อน: ใช้ localStorage + data URLs
// หลัง: ใช้ R2 URLs

// เพิ่ม R2 configuration
const R2_BUCKET_URL = 'https://padchafoto.YOUR_ACCOUNT_ID.r2.cloudflarestorage.com';
const R2_PUBLIC_URL = 'https://r2.padchafoto.com'; // หรือ custom domain
```

### 4.2 สร้าง Worker Script (ทางเลือก)
สำหรับ upload ไฟล์ผ่าน Admin Panel ให้ไปยัง R2:

1. ใน Cloudflare Dashboard ไปที่ **Workers**
2. คลิก **Create a Service**
3. ตั้งชื่อ: `padchafoto-upload`
4. ใช้ code ด้านล่าง:

```javascript
export default {
  async fetch(request, env) {
    if (request.method === 'POST') {
      const formData = await request.formData();
      const file = formData.get('file');
      const filename = `${Date.now()}-${file.name}`;
      
      await env.PADCHAFOTO_BUCKET.put(filename, file);
      
      return new Response(JSON.stringify({
        success: true,
        url: `https://r2.padchafoto.com/${filename}`
      }));
    }
    return new Response('Method not allowed', { status: 405 });
  }
};
```

### 4.3 เชื่อม R2 Bucket กับ Worker
1. ไปที่ Worker Settings
2. ไปที่ **Bindings**
3. คลิก **Add binding**
4. ตั้งค่า:
   - Type: **R2 Bucket**
   - Variable name: `PADCHAFOTO_BUCKET`
   - Bucket name: `padchafoto`

---

## ขั้นตอนที่ 5: ตั้งค่า Custom Domain (ทางเลือก)

ถ้าต้องการใช้ domain เป็นของตัวเอง (เช่น padchafoto.com):

### 5.1 เพิ่ม Domain ใน Cloudflare
1. ใน Cloudflare Dashboard ไปที่ **Websites**
2. คลิก **Add a site**
3. ใส่ domain: `padchafoto.com`
4. เลือก Free Plan
5. ทำตามขั้นตอนเพื่อเปลี่ยน Nameserver

### 5.2 เชื่อม Pages กับ Domain
1. ไปที่ Pages project
2. ไปที่ **Custom domains**
3. คลิก **Add domain**
4. ใส่ domain: `padchafoto.com` หรือ `www.padchafoto.com`

---

## ขั้นตอนที่ 6: ตั้งค่า CORS สำหรับ R2

เพื่อให้ Admin Panel สามารถ upload รูปไปยัง R2 ได้:

1. ใน R2 Bucket Settings ไปที่ **CORS**
2. เพิ่ม CORS Rule:

```json
{
  "AllowedOrigins": ["https://padchafoto.pages.dev"],
  "AllowedMethods": ["GET", "PUT", "POST"],
  "AllowedHeaders": ["*"],
  "ExposeHeaders": ["ETag"],
  "MaxAgeSeconds": 3000
}
```

---

## ขั้นตอนที่ 7: ทดสอบ Deployment

### 7.1 ทดสอบเว็บไซต์
1. ไปที่ https://padchafoto.pages.dev
2. ตรวจสอบว่าทุกหน้าทำงานปกติ
3. ทดสอบ Navigation, Forms, Gallery

### 7.2 ทดสอบ Admin Panel
1. ไปที่ https://padchafoto.pages.dev/admin
2. ล็อกอินด้วยรหัส: `padchafoto2024`
3. ทดสอบการเพิ่มงานใหม่
4. ทดสอบการอัพโหลดรูปภาพ

### 7.3 ทดสอบ R2 Upload
1. ใน Admin Panel ให้ลองอัพโหลดรูปภาพ
2. ตรวจสอบว่ารูปปรากฏใน R2 Bucket

---

## ขั้นตอนที่ 8: ตั้งค่า Auto-Deploy

### 8.1 GitHub Actions (อัตโนมัติ)
Cloudflare Pages จะ auto-deploy ทุกครั้งที่คุณ push ไปยัง GitHub

### 8.2 Manual Deploy
ถ้าต้องการ deploy ด้วยตนเอง:

```bash
# ใช้ Wrangler CLI
npm install -g @cloudflare/wrangler

# ล็อกอิน
wrangler login

# Deploy
wrangler pages deploy dist/public
```

---

## ขั้นตอนที่ 9: Monitoring & Maintenance

### 9.1 ตรวจสอบ Analytics
1. ใน Cloudflare Dashboard ไปที่ Pages
2. ดู **Analytics** เพื่อติดตามการใช้งาน

### 9.2 ตรวจสอบ R2 Usage
1. ไปที่ **R2 Overview**
2. ดู Storage usage และ API requests

### 9.3 Backup Data
ทำการ backup ข้อมูลใน localStorage เป็นระยะ:

```bash
# Export portfolio data
curl https://padchafoto.pages.dev/api/export > backup.json
```

---

## Troubleshooting

### ❌ Build Failed
**สาเหตุ:** Dependencies ไม่ถูกต้อง
**วิธีแก้:**
```bash
pnpm install
pnpm build
```

### ❌ Pages Deploy ล้มเหลว
**สาเหตุ:** Build output directory ไม่ถูกต้อง
**วิธีแก้:** ตรวจสอบ Build output directory ให้เป็น `dist/public`

### ❌ R2 Upload ไม่ได้
**สาเหตุ:** CORS ไม่ถูกต้อง
**วิธีแก้:** ตรวจสอบ CORS settings ใน R2 Bucket

### ❌ Admin Panel ไม่ทำงาน
**สาเหตุ:** localStorage ถูกปิด
**วิธีแก้:** ใช้ Private Browsing mode หรือตรวจสอบ browser settings

---

## คำถามที่พบบ่อย

### Q: ข้อมูลผลงานจะหายไหมถ้า clear cache?
**A:** ไม่ เพราะเก็บใน localStorage ของ browser (ถาวร) และ R2 (cloud backup)

### Q: สามารถใช้ domain อื่นได้ไหม?
**A:** ได้ ทำตามขั้นตอนที่ 5 เพื่อเพิ่ม custom domain

### Q: ค่าใช้จ่ายเท่าไหร่?
**A:** Cloudflare Pages + R2 Free Plan เพียงพอสำหรับเริ่มต้น (ไม่มีค่าใช้จ่าย)

### Q: จะเปลี่ยนรหัส Admin ได้ไหม?
**A:** ได้ แก้ไขค่า `ADMIN_PASSWORD` ในไฟล์ `Admin.tsx`

---

## ขั้นตอนต่อไป

1. ✅ สร้าง Cloudflare Account + R2 Bucket
2. ✅ Push Code ไปยัง GitHub
3. ✅ Deploy ไปยัง Cloudflare Pages
4. ✅ ทดสอบเว็บไซต์
5. ✅ เพิ่มผลงานจริงผ่าน Admin Panel
6. ✅ ตั้งค่า Custom Domain (ทางเลือก)

---

**ติดขัดตรงไหน? ให้ผมรู้ และผมจะช่วยแก้ไขครับ!**
