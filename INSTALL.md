# تعليمات التثبيت والاستخراج 📦

## الملفات المتاحة

لديك خيارات متعددة لاستخراج المشروع:

```
✅ cf-image-generator-final.tar.gz   (22 KB)  - للأنظمة Unix/Linux/Mac
✅ cf-image-generator-final.zip      (32 KB)  - للأنظمة Windows
```

---

## خطوات الاستخراج

### على Linux/Mac

#### الطريقة 1: استخدام tar

```bash
# استخرج الملف
tar -xzf cf-image-generator-final.tar.gz

# انتقل إلى المجلد
cd cf-image-generator

# تحقق من المحتويات
ls -la
```

#### الطريقة 2: استخدام الواجهة الرسومية

1. افتح مدير الملفات
2. انقر بزر الماوس الأيمن على الملف
3. اختر "Extract Here" أو "استخراج هنا"

---

### على Windows

#### الطريقة 1: استخدام File Explorer

1. انقر بزر الماوس الأيمن على `cf-image-generator-final.zip`
2. اختر "Extract All..." أو "استخراج الكل"
3. اختر المجلد الوجهة
4. انقر على "Extract"

#### الطريقة 2: استخدام PowerShell

```powershell
# استخرج الملف
Expand-Archive cf-image-generator-final.zip

# انتقل إلى المجلد
cd cf-image-generator
```

#### الطريقة 3: استخدام برنامج ضغط

استخدم أي برنامج ضغط مثل:
- WinRAR
- 7-Zip
- PeaZip

---

## التثبيت والإعداد

### الخطوة 1: التحقق من المتطلبات

```bash
# تحقق من Node.js
node --version
# يجب أن يكون 16 أو أحدث

# تحقق من npm
npm --version
# يجب أن يكون 7 أو أحدث
```

**إذا لم يكن لديك Node.js:**
- اذهب إلى https://nodejs.org
- حمّل النسخة LTS
- ثبّت البرنامج

### الخطوة 2: تثبيت المتطلبات

```bash
# انتقل إلى مجلد المشروع
cd cf-image-generator

# ثبّت المتطلبات
npm install

# سيستغرق هذا بضع دقائق
```

### الخطوة 3: التحقق من التثبيت

```bash
# تحقق من وجود node_modules
ls -la node_modules

# تحقق من Wrangler
npx wrangler --version
```

---

## البدء السريع

### 1. اقرأ الملفات المهمة

```bash
# دليل البدء السريع
cat QUICK_START.md

# أو استخدم أي محرر نصوص
# Windows: notepad QUICK_START.md
# Mac: open QUICK_START.md
# Linux: cat QUICK_START.md
```

### 2. سجّل الدخول إلى Cloudflare

```bash
npx wrangler login
```

### 3. نشر الـ Worker

```bash
npm run deploy
```

### 4. اختبر الـ Worker

```bash
# احصل على الرابط من الخطوة السابقة
# ثم اختبره في المتصفح أو مع curl

curl -X POST https://your-worker-url.workers.dev \
  -H "Content-Type: application/json" \
  -d '{
    "password": "2004011012",
    "prompt": "A beautiful sunset"
  }'
```

---

## استكشاف الأخطاء الشائعة

### المشكلة: "npm: command not found"

**السبب:** Node.js غير مثبت  
**الحل:**
```bash
# تحقق من التثبيت
node --version

# إذا لم يعمل، ثبّت Node.js من nodejs.org
```

### المشكلة: "Permission denied"

**السبب:** مشاكل في الصلاحيات  
**الحل:**
```bash
# على Mac/Linux
chmod +x node_modules/.bin/*

# أو استخدم sudo
sudo npm install
```

### المشكلة: "Module not found"

**السبب:** المتطلبات لم تُثبّت  
**الحل:**
```bash
# أعد تثبيت المتطلبات
rm -rf node_modules package-lock.json
npm install
```

### المشكلة: "Wrangler not found"

**السبب:** Wrangler لم يُثبّت  
**الحل:**
```bash
# ثبّت Wrangler عالمياً
npm install -g wrangler

# أو استخدم npx
npx wrangler --version
```

---

## الملفات المهمة

بعد الاستخراج، ستجد هذه الملفات:

```
cf-image-generator/
├── README.md              ← ابدأ هنا (English)
├── README_AR.md           ← ابدأ هنا (العربية)
├── QUICK_START.md         ← دليل البدء السريع
├── DEPLOYMENT.md          ← دليل النشر المفصل
├── EXAMPLES.md            ← أمثلة الاستخدام
├── ARCHITECTURE.md        ← البنية التقنية
├── PROJECT_SUMMARY.md     ← ملخص المشروع
├── src/index.ts           ← كود Worker
├── public/index.html      ← الواجهة الويب
├── package.json           ← المتطلبات
├── wrangler.toml          ← إعدادات Cloudflare
└── tsconfig.json          ← إعدادات TypeScript
```

---

## الأوامر المفيدة

```bash
# التطوير المحلي
npm run dev

# النشر
npm run deploy

# البناء
npm run build

# تنسيق الكود
npm run format

# فحص الأخطاء
npm run lint

# عرض السجلات
npx wrangler tail

# حذف الـ Worker
npx wrangler delete cf-image-generator
```

---

## الخطوات التالية

1. ✅ استخرج الملف
2. ✅ ثبّت المتطلبات: `npm install`
3. ✅ اقرأ `QUICK_START.md`
4. ✅ سجّل الدخول: `npx wrangler login`
5. ✅ انشر: `npm run deploy`
6. ✅ اختبر الـ API

---

## الحصول على المساعدة

### الملفات المرفقة

- 📖 [README.md](./README.md) - التوثيق الكامل
- 📖 [README_AR.md](./README_AR.md) - التوثيق بالعربية
- 🚀 [QUICK_START.md](./QUICK_START.md) - البدء السريع
- 🚀 [DEPLOYMENT.md](./DEPLOYMENT.md) - دليل النشر
- 💡 [EXAMPLES.md](./EXAMPLES.md) - الأمثلة

### الموارد الخارجية

- [Node.js](https://nodejs.org) - تحميل Node.js
- [Cloudflare](https://cloudflare.com) - إنشاء حساب
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)

---

## نصائح مهمة ⚠️

1. **استخدم Node.js 16+** - الإصدارات الأقدم قد لا تعمل
2. **تأكد من الاتصال بالإنترنت** - مطلوب للنشر
3. **احفظ كلمة المرور** - لن تتمكن من استعادتها
4. **اقرأ التوثيق** - سيوفر لك الكثير من الوقت

---

**مبروك! أنت الآن جاهز للبدء! 🎉**

**للمزيد من المعلومات، اقرأ ملف [QUICK_START.md](./QUICK_START.md)**
