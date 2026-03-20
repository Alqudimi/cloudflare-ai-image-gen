# أمثلة الاستخدام 📚

## أمثلة Prompts (أوصاف) جيدة

### مناظر طبيعية
```
"A breathtaking sunset over snow-capped mountains with golden light reflecting on a calm lake, oil painting style"
```

### صور شخصية
```
"A professional portrait of a woman with warm lighting, soft focus background, studio photography, high quality"
```

### فن رقمي
```
"A futuristic cyberpunk city with neon lights, flying cars, and holographic billboards, digital art"
```

### حيوانات
```
"A majestic lion with a flowing mane in the African savanna during golden hour, wildlife photography"
```

### تصميم جرافيكي
```
"Modern minimalist logo design with geometric shapes, flat design, professional, clean"
```

---

## أمثلة Code

### 1. JavaScript (Node.js)

```javascript
// generate-image.js
const fetch = require('node-fetch');
const fs = require('fs');
const path = require('path');

async function generateImage(prompt, filename = 'generated.png') {
  try {
    const response = await fetch('https://your-worker-url.workers.dev', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        password: '2004011012',
        prompt: prompt,
        model: '@cf/black-forest-labs/flux-2-klein-9b',
        width: 1024,
        height: 1024,
        steps: 25,
      }),
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Failed to generate image');
    }

    // تحويل base64 إلى صورة
    const buffer = Buffer.from(data.data.image, 'base64');
    fs.writeFileSync(filename, buffer);
    console.log(`✅ Image saved: ${filename}`);
    return filename;
  } catch (error) {
    console.error('❌ Error:', error.message);
    throw error;
  }
}

// الاستخدام
generateImage('A beautiful sunset over mountains');
```

**التشغيل:**
```bash
node generate-image.js
```

---

### 2. Python

```python
# generate_image.py
import requests
import base64
import sys
from pathlib import Path

def generate_image(prompt, filename='generated.png', model='@cf/black-forest-labs/flux-2-klein-9b'):
    """Generate an image using Cloudflare Workers AI"""
    
    url = 'https://your-worker-url.workers.dev'
    
    payload = {
        'password': '2004011012',
        'prompt': prompt,
        'model': model,
        'width': 1024,
        'height': 1024,
        'steps': 25,
    }
    
    try:
        print(f"🎨 Generating image: {prompt[:50]}...")
        response = requests.post(url, json=payload, timeout=120)
        response.raise_for_status()
        
        data = response.json()
        
        if not data['success']:
            raise Exception(data.get('error', 'Unknown error'))
        
        # حفظ الصورة
        image_data = base64.b64decode(data['data']['image'])
        Path(filename).write_bytes(image_data)
        
        print(f"✅ Image saved: {filename}")
        print(f"   Model: {data['data']['model']}")
        print(f"   Size: {data['data']['width']}x{data['data']['height']}")
        print(f"   Time: {data['data']['timestamp']}")
        
        return filename
        
    except requests.exceptions.RequestException as e:
        print(f"❌ Request error: {e}")
        raise
    except Exception as e:
        print(f"❌ Error: {e}")
        raise

if __name__ == '__main__':
    prompt = sys.argv[1] if len(sys.argv) > 1 else 'A beautiful sunset'
    generate_image(prompt)
```

**التشغيل:**
```bash
python generate_image.py "A beautiful sunset over mountains"
```

---

### 3. Bash/cURL

```bash
#!/bin/bash
# generate-image.sh

WORKER_URL="https://your-worker-url.workers.dev"
PASSWORD="2004011012"
PROMPT="${1:-A beautiful sunset}"
OUTPUT="${2:-generated.png}"

echo "🎨 Generating image: $PROMPT"

# إرسال الطلب
RESPONSE=$(curl -s -X POST "$WORKER_URL" \
  -H "Content-Type: application/json" \
  -d "{
    \"password\": \"$PASSWORD\",
    \"prompt\": \"$PROMPT\",
    \"model\": \"@cf/black-forest-labs/flux-2-klein-9b\",
    \"width\": 1024,
    \"height\": 1024,
    \"steps\": 25
  }")

# التحقق من النجاح
if echo "$RESPONSE" | grep -q '"success":true'; then
  # استخراج الصورة وحفظها
  echo "$RESPONSE" | jq -r '.data.image' | base64 -d > "$OUTPUT"
  echo "✅ Image saved: $OUTPUT"
else
  echo "❌ Error: $(echo "$RESPONSE" | jq -r '.error')"
  exit 1
fi
```

**التشغيل:**
```bash
chmod +x generate-image.sh
./generate-image.sh "A beautiful sunset"
```

---

### 4. HTML + JavaScript (Web)

```html
<!DOCTYPE html>
<html>
<head>
  <title>Image Generator</title>
  <style>
    body { font-family: Arial; max-width: 600px; margin: 50px auto; }
    input, textarea { width: 100%; padding: 10px; margin: 10px 0; }
    button { padding: 10px 20px; background: #667eea; color: white; border: none; cursor: pointer; }
    img { max-width: 100%; margin-top: 20px; }
  </style>
</head>
<body>
  <h1>🎨 Image Generator</h1>
  
  <input type="password" id="password" placeholder="Password" value="2004011012">
  <textarea id="prompt" placeholder="Describe the image..."></textarea>
  <button onclick="generateImage()">Generate</button>
  
  <div id="result"></div>

  <script>
    async function generateImage() {
      const password = document.getElementById('password').value;
      const prompt = document.getElementById('prompt').value;
      const result = document.getElementById('result');
      
      result.innerHTML = '⏳ Generating...';
      
      try {
        const response = await fetch('https://your-worker-url.workers.dev', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password, prompt })
        });
        
        const data = await response.json();
        
        if (data.success) {
          result.innerHTML = `<img src="data:image/png;base64,${data.data.image}" alt="Generated">`;
        } else {
          result.innerHTML = `❌ Error: ${data.error}`;
        }
      } catch (error) {
        result.innerHTML = `❌ Error: ${error.message}`;
      }
    }
  </script>
</body>
</html>
```

---

### 5. React Component

```jsx
// ImageGenerator.jsx
import React, { useState } from 'react';

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [password, setPassword] = useState('2004011012');
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('https://your-worker-url.workers.dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password,
          prompt,
          model: '@cf/black-forest-labs/flux-2-klein-9b',
          width: 1024,
          height: 1024,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setImage(`data:image/png;base64,${data.data.image}`);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>🎨 Image Generator</h1>
      <form onSubmit={handleGenerate}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>❌ {error}</p>}
      {image && <img src={image} alt="Generated" style={{ maxWidth: '100%' }} />}
    </div>
  );
}
```

---

### 6. TypeScript

```typescript
// generate-image.ts
interface GenerateImageOptions {
  prompt: string;
  password?: string;
  model?: string;
  width?: number;
  height?: number;
  steps?: number;
}

interface ImageResponse {
  success: boolean;
  data?: {
    image: string;
    format: string;
    width: number;
    height: number;
    model: string;
    timestamp: string;
  };
  error?: string;
}

async function generateImage(
  options: GenerateImageOptions,
  workerUrl: string = 'https://your-worker-url.workers.dev'
): Promise<ImageResponse> {
  const {
    prompt,
    password = '2004011012',
    model = '@cf/black-forest-labs/flux-2-klein-9b',
    width = 1024,
    height = 1024,
    steps = 25,
  } = options;

  const response = await fetch(workerUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      password,
      prompt,
      model,
      width,
      height,
      steps,
    }),
  });

  return response.json();
}

// الاستخدام
(async () => {
  const result = await generateImage({
    prompt: 'A beautiful sunset over mountains',
  });

  if (result.success) {
    console.log('✅ Image generated successfully');
    console.log(`Model: ${result.data?.model}`);
    console.log(`Size: ${result.data?.width}x${result.data?.height}`);
  } else {
    console.error('❌ Error:', result.error);
  }
})();
```

---

## نصائح للحصول على أفضل النتائج 💡

1. **كن وصفياً**: اكتب أوصاف مفصلة وواضحة
2. **أضف التفاصيل**: اذكر الإضاءة والأسلوب والمشاعر
3. **استخدم الكلمات المفتاحية**: مثل "oil painting" أو "photography"
4. **جرب النماذج المختلفة**: كل نموذج له نقاط قوة
5. **اضبط الخطوات**: أكثر خطوات = جودة أفضل (لكن أبطأ)

---

## الأخطاء الشائعة وحلولها ⚠️

### ❌ "Invalid password"
```
✅ استخدم: 2004011012
```

### ❌ "Prompt is required"
```
✅ أضف prompt في الطلب
```

### ❌ "Model not supported"
```
✅ استخدم أحد النماذج المدعومة
```

### ❌ "Timeout"
```
✅ جرب نموذج أسرع أو قلل الخطوات
```

---

**استمتع بإنشاء الصور! 🎨**
