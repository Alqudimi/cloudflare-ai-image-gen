# دليل البدء السريع 🚀

## الخطوات الأساسية

### 1️⃣ التثبيت (5 دقائق)

```bash
# تثبيت المتطلبات
npm install

# تسجيل الدخول إلى Cloudflare
npx wrangler login
```

### 2️⃣ النشر (2 دقيقة)

```bash
npm run deploy
```

**ستحصل على رابط مثل:**
```
https://cf-image-generator.your-username.workers.dev
```

### 3️⃣ الاستخدام (فوري)

افتح الرابط في المتصفح وابدأ بإنشاء الصور!

---

## أمثلة سريعة

### مثال 1: cURL

```bash
curl -X POST https://your-worker-url.workers.dev \
  -H "Content-Type: application/json" \
  -d '{
    "password": "2004011012",
    "prompt": "A cat wearing sunglasses"
  }'
```

### مثال 2: JavaScript

```javascript
const response = await fetch("https://your-worker-url.workers.dev", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    password: "2004011012",
    prompt: "A beautiful sunset"
  })
});

const result = await response.json();
console.log(result);
```

### مثال 3: Python

```python
import requests

response = requests.post("https://your-worker-url.workers.dev", json={
    "password": "2004011012",
    "prompt": "A mountain landscape"
})

print(response.json())
```

---

## المعاملات الأساسية

```json
{
  "password": "2004011012",           // ✅ مطلوب
  "prompt": "وصف الصورة",              // ✅ مطلوب
  "model": "@cf/black-forest-labs/flux-2-klein-9b",  // ❌ اختياري
  "width": 1024,                      // ❌ اختياري (256-1536)
  "height": 1024,                     // ❌ اختياري (256-1536)
  "steps": 25                         // ❌ اختياري (1-50)
}
```

---

## النماذج المتاحة

```
@cf/black-forest-labs/flux-2-klein-9b    ← الأسرع (الافتراضي)
@cf/black-forest-labs/flux-2-dev         ← الأفضل جودة
@cf/black-forest-labs/flux-2-klein-4b    ← الأسرع جداً
@cf/stabilityai/stable-diffusion-3-large ← متوازن
```

---

## استكشاف الأخطاء

| المشكلة | الحل |
|--------|------|
| "Authentication failed" | أعد تسجيل الدخول: `npx wrangler login` |
| "Worker not found" | تأكد من النشر: `npm run deploy` |
| "Invalid password" | استخدم: `2004011012` |
| "Timeout" | جرب نموذج أسرع |

---

## الأوامر المفيدة

```bash
npm run dev        # تطوير محلي
npm run deploy     # نشر
npm run build      # بناء
npm run format     # تنسيق الكود
npm run lint       # فحص الأخطاء
```

---

## المزيد من المعلومات

- 📖 [التوثيق الكامل بالعربية](./README_AR.md)
- 📖 [التوثيق الكامل بالإنجليزية](./README.md)
- 🔗 [توثيق Cloudflare Workers](https://developers.cloudflare.com/workers/)

---

**تم! الآن يمكنك البدء بإنشاء الصور 🎨**
