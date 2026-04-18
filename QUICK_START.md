# PADCHAFOTO - Quick Start Deploy Guide

คู่มือด่วนการ Deploy ไปยัง Cloudflare Pages + R2 ในเวลา 15 นาที

---

## 📋 สิ่งที่ต้องเตรียม

- ✅ Cloudflare Account (สร้างได้ที่ https://dash.cloudflare.com/sign-up)
- ✅ GitHub Account (สำหรับ auto-deploy)
- ✅ Git ติดตั้งในเครื่อง

---

## ⚡ ขั้นตอนด่วน (15 นาที)

### ขั้นตอนที่ 1: สร้าง R2 Bucket (2 นาที)

```
1. ไปที่ https://dash.cloudflare.com
2. คลิก R2 (ในเมนูด้านซ้าย)
3. คลิก "Create bucket"
4. ตั้งชื่อ: padchafoto
5. คลิก "Create bucket"
```

✅ R2 Bucket สร้างเสร็จ!

---

### ขั้นตอนที่ 2: Push Code ไปยัง GitHub (3 นาที)

```bash
# 1. สร้าง GitHub Repository
# ไปที่ https://github.com/new
# - ตั้งชื่อ: padchafoto
# - เลือก Public
# - คลิก Create

# 2. Push code (ในเครื่องของคุณ)
cd /home/ubuntu/padchafoto

git init
git add .
git commit -m "Initial commit: PADCHAFOTO"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/padchafoto.git
git push -u origin main
```

✅ Code อัพโหลดไป GitHub เสร็จ!

---

### ขั้นตอนที่ 3: Deploy ไปยัง Cloudflare Pages (5 นาที)

```
1. ไปที่ https://dash.cloudflare.com
2. คลิก Pages (ในเมนูด้านซ้าย)
3. คลิก "Create a project"
4. คลิก "Connect to Git"
5. ล็อกอิน GitHub
6. เลือก Repository: padchafoto
7. คลิก "Begin setup"

Build Configuration:
- Framework preset: Vite
- Build command: pnpm build
- Build output directory: dist/public

8. คลิก "Save and Deploy"
9. รอให้ build เสร็จ (2-5 นาที)
```

✅ Website Deploy เสร็จ! 
🌐 URL: https://padchafoto.pages.dev

---

### ขั้นตอนที่ 4: ทดสอบเว็บไซต์ (2 นาที)

```
1. เปิด https://padchafoto.pages.dev
2. ตรวจสอบว่าเว็บแสดงผลปกติ
3. ทดสอบ Navigation (หน้าหลัก → ผลงาน → ราคา → ติดต่อ)
4. ทดสอบ Admin Panel: https://padchafoto.pages.dev/admin
   - ล็อกอิน: padchafoto2024
   - เพิ่มงานใหม่
   - อัพโหลดรูป
```

✅ ทดสอบเสร็จ!

---

## 🎯 ขั้นตอนต่อไป (ทางเลือก)

### ตั้งค่า R2 Public URL (ถ้าต้องการ)

```
1. ไปที่ R2 Bucket Settings
2. ไปที่ "Public access"
3. คลิก "Allow access"
4. ตั้งค่า CORS (ดูในไฟล์ DEPLOYMENT_GUIDE.md)
```

### ตั้งค่า Custom Domain (ถ้าต้องการ)

```
1. ไปที่ Pages Project Settings
2. ไปที่ "Custom domains"
3. เพิ่ม domain ของคุณ
4. ทำตามขั้นตอนเพื่อ verify domain
```

---

## 🔑 Important Credentials

**เก็บไว้ให้ปลอดภัย:**

```
Admin Password: padchafoto2024
R2 Bucket Name: padchafoto
Cloudflare Account ID: YOUR_ACCOUNT_ID (ดูใน Cloudflare Dashboard)
GitHub Repository: https://github.com/YOUR_USERNAME/padchafoto
```

---

## 🚀 Auto-Deploy Setup

Cloudflare Pages จะ auto-deploy ทุกครั้งที่คุณ push ไปยัง GitHub:

```bash
# ทำการแก้ไขไฟล์
# เช่น เปลี่ยนเบอร์โทร ในไฟล์ Contact.tsx

# Push ไปยัง GitHub
git add .
git commit -m "Update contact info"
git push origin main

# Cloudflare Pages จะ auto-deploy ในอีก 2-5 นาที
```

---

## ❓ Troubleshooting

### ❌ Build Failed
```
สาเหตุ: Dependencies ไม่ถูกต้อง
วิธีแก้:
1. ตรวจสอบ Build command: pnpm build
2. ตรวจสอบ Build output directory: dist/public
3. ลองใหม่อีกครั้ง
```

### ❌ Pages Deploy ล้มเหลว
```
สาเหตุ: Node version ไม่ตรงกัน
วิธีแก้:
1. ไปที่ Pages Settings
2. ไปที่ "Environment"
3. ตั้ง Node version: 20.x
```

### ❌ Admin Panel ไม่ทำงาน
```
สาเหตุ: localStorage ถูกปิด
วิธีแก้:
1. ใช้ Private/Incognito mode
2. ตรวจสอบ browser settings
```

---

## 📞 ติดต่อและสนับสนุน

- 📧 Email: support@padchafoto.com
- 💬 Facebook: PADCHAFOTO
- 📱 LINE: @padchafoto

---

## ✅ Checklist

- [ ] สร้าง Cloudflare Account
- [ ] สร้าง R2 Bucket (padchafoto)
- [ ] สร้าง GitHub Repository
- [ ] Push code ไปยัง GitHub
- [ ] Deploy ไปยัง Cloudflare Pages
- [ ] ทดสอบ https://padchafoto.pages.dev
- [ ] ทดสอบ Admin Panel
- [ ] เพิ่มผลงานจริง
- [ ] ตั้งค่า Custom Domain (ทางเลือก)

---

**ติดขัดตรงไหน? ดูรายละเอียดเพิ่มเติมในไฟล์ DEPLOYMENT_GUIDE.md**
