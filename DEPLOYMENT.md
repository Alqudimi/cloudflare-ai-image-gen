# دليل النشر المفصل 🚀

## المتطلبات الأساسية

قبل البدء، تأكد من أن لديك:

1. **حساب Cloudflare** (مجاني أو مدفوع)
   - اذهب إلى https://dash.cloudflare.com
   - سجل حساباً جديداً إذا لم يكن لديك

2. **Node.js و npm**
   ```bash
   node --version  # يجب أن يكون 16 أو أحدث
   npm --version
   ```

3. **Wrangler CLI** (سيتم تثبيته تلقائياً)

---

## خطوات النشر خطوة بخطوة

### الخطوة 1: تحضير المشروع

```bash
# انتقل إلى مجلد المشروع
cd cf-image-generator

# تثبيت المتطلبات
npm install

# تحقق من التثبيت
npm list wrangler
```

### الخطوة 2: تسجيل الدخول إلى Cloudflare

```bash
# تسجيل الدخول
npx wrangler login
```

**ما الذي سيحدث:**
- سيفتح المتصفح
- ستُطلب منك تسجيل الدخول إلى Cloudflare
- سيُطلب منك تأكيد الإذن
- ستُحفظ بيانات الاعتماد محلياً

### الخطوة 3: التحقق من الإعدادات

تحقق من ملف `wrangler.toml`:

```toml
name = "cf-image-generator"
main = "src/index.ts"
compatibility_date = "2025-03-16"

[ai]
binding = "AI"
```

**ملاحظة:** يمكنك تغيير اسم الـ Worker إذا أردت:

```toml
name = "my-image-generator"  # غيّر هنا
```

### الخطوة 4: بناء المشروع

```bash
# بناء TypeScript
npm run build

# تحقق من وجود ملف dist/index.js
ls -la dist/
```

### الخطوة 5: النشر

```bash
# نشر الـ Worker
npm run deploy
```

**ما الذي سيحدث:**
- سيتم بناء الكود
- سيتم رفع الملفات إلى Cloudflare
- ستحصل على رابط مثل: `https://cf-image-generator.your-username.workers.dev`

### الخطوة 6: اختبار الـ Worker

```bash
# احصل على رابط الـ Worker من الخطوة السابقة
# ثم اختبره

curl -X POST https://cf-image-generator.your-username.workers.dev \
  -H "Content-Type: application/json" \
  -d '{
    "password": "2004011012",
    "prompt": "A beautiful sunset"
  }'
```

---

## النشر المتقدم

### تغيير كلمة المرور

1. افتح ملف `src/index.ts`
2. ابحث عن:
   ```typescript
   const CONFIG = {
     PASSWORD: "2004011012",
   ```
3. غيّر كلمة المرور:
   ```typescript
   PASSWORD: "your-new-password",
   ```
4. أعد النشر:
   ```bash
   npm run deploy
   ```

### تغيير اسم الـ Worker

1. افتح `wrangler.toml`
2. غيّر:
   ```toml
   name = "my-custom-name"
   ```
3. أعد النشر:
   ```bash
   npm run deploy
   ```

### إضافة نطاق مخصص

1. اذهب إلى [Cloudflare Dashboard](https://dash.cloudflare.com)
2. اختر حسابك
3. اذهب إلى "Workers" > "Your Worker"
4. اختر "Settings" > "Domains & Routes"
5. أضف نطاقك المخصص

---

## استكشاف الأخطاء

### المشكلة: "Authentication failed"

```bash
# الحل:
npx wrangler logout
npx wrangler login
```

### المشكلة: "Worker already exists"

```bash
# الحل: غيّر اسم الـ Worker في wrangler.toml
# أو احذف الـ Worker القديم من لوحة التحكم
```

### المشكلة: "No such file or directory: dist/index.js"

```bash
# الحل:
npm run build
npm run deploy
```

### المشكلة: "CORS error"

**الحل:** CORS مفعل بالفعل. تأكد من استخدام الرابط الصحيح.

### المشكلة: "Timeout"

```bash
# قد يكون الـ Worker بطيئاً
# جرب:
npx wrangler tail  # لرؤية السجلات
```

---

## الأوامر المفيدة

```bash
# عرض السجلات الحية
npx wrangler tail

# اختبار محلي
npm run dev

# بناء فقط
npm run build

# نشر فقط
npm run deploy

# تنسيق الكود
npm run format

# فحص الأخطاء
npm run lint

# حذف الـ Worker
npx wrangler delete cf-image-generator
```

---

## التحقق من النشر

### 1. التحقق من الرابط

افتح الرابط في المتصفح:
```
https://cf-image-generator.your-username.workers.dev
```

يجب أن ترى واجهة الويب.

### 2. اختبار API

```bash
curl -X POST https://cf-image-generator.your-username.workers.dev \
  -H "Content-Type: application/json" \
  -d '{
    "password": "2004011012",
    "prompt": "Test image"
  }'
```

يجب أن تحصل على استجابة JSON.

### 3. عرض السجلات

```bash
npx wrangler tail
```

---

## التحديثات المستقبلية

### كيفية تحديث الـ Worker

1. عدّل الملفات
2. اختبر محلياً:
   ```bash
   npm run dev
   ```
3. أعد النشر:
   ```bash
   npm run deploy
   ```

---

## الأمان والأفضليات

### 1. استخدم كلمة مرور قوية

```typescript
PASSWORD: "your-very-strong-password-123!@#"
```

### 2. راقب الاستخدام

```bash
npx wrangler tail
```

### 3. حدّث بانتظام

```bash
npm update
npm run deploy
```

### 4. احتفظ بنسخة احتياطية

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

---

## الدعم والمساعدة

### الموارد المفيدة

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Cloudflare Workers AI Docs](https://developers.cloudflare.com/workers-ai/)
- [Wrangler CLI Docs](https://developers.cloudflare.com/workers/wrangler/)

### الحصول على المساعدة

- اقرأ ملف README
- اقرأ ملف EXAMPLES.md
- تحقق من السجلات: `npx wrangler tail`

---

## الخطوات التالية

بعد النشر الناجح:

1. ✅ اختبر الـ API
2. ✅ جرب الواجهة الويب
3. ✅ غيّر كلمة المرور إذا أردت
4. ✅ أضف نطاق مخصص
5. ✅ شارك الرابط مع الآخرين

---

**مبروك! الـ Worker الخاص بك نشط الآن! 🎉**
