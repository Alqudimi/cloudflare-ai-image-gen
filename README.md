# Cloudflare AI Image Generator 🎨

Free and unlimited image generation API powered by Cloudflare Workers AI

## Features ✨

- ✅ **Completely Free** - No charges or limits on image generation
- ✅ **Unlimited** - Generate unlimited images
- ✅ **Lightning Fast** - Generate images in seconds
- ✅ **High Quality** - Uses FLUX and Stable Diffusion models
- ✅ **Password Protected** - Secure API with password authentication
- ✅ **Easy to Use** - Simple web interface and API
- ✅ **CORS Enabled** - Works with any website

## Supported Models 🤖

| Model | Description | Speed | Quality |
|-------|-------------|-------|---------|
| FLUX.2 Klein 9B | Fast and lightweight | ⚡⚡⚡ | ⭐⭐⭐⭐ |
| FLUX.2 Dev | Best quality | ⚡⚡ | ⭐⭐⭐⭐⭐ |
| FLUX.2 Klein 4B | Fastest | ⚡⚡⚡⚡ | ⭐⭐⭐ |
| Stable Diffusion 3 Large | Balanced | ⚡⚡ | ⭐⭐⭐⭐ |

## Requirements 📋

- Cloudflare account (free or paid)
- Node.js 16+ and npm or pnpm
- Wrangler CLI (installed automatically)

## Installation & Deployment 🚀

### 1. Clone or Download the Project

```bash
cd cf-image-generator
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Login to Cloudflare

```bash
npx wrangler login
```

Your browser will open and ask you to login to your Cloudflare account.

### 4. Deploy the Worker

```bash
npm run deploy
# or
pnpm deploy
```

After deployment, you'll get a URL like:
```
https://cf-image-generator.your-username.workers.dev
```

## Usage 📖

### Via Web Interface

1. Open the URL you got from deployment
2. Enter password: `2004011012`
3. Describe the image you want
4. Choose model and settings
5. Click "Generate Image"

### Via API (JSON)

```bash
curl -X POST https://your-worker-url.workers.dev \
  -H "Content-Type: application/json" \
  -d '{
    "password": "2004011012",
    "prompt": "A beautiful sunset over mountains",
    "model": "@cf/black-forest-labs/flux-2-klein-9b",
    "width": 1024,
    "height": 1024,
    "steps": 25
  }'
```

### Via API (Form Data)

```bash
curl -X POST https://your-worker-url.workers.dev \
  -F "password=2004011012" \
  -F "prompt=A beautiful sunset over mountains" \
  -F "model=@cf/black-forest-labs/flux-2-klein-9b" \
  -F "width=1024" \
  -F "height=1024" \
  -F "steps=25"
```

### JavaScript Example

```javascript
async function generateImage() {
  const response = await fetch("https://your-worker-url.workers.dev", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      password: "2004011012",
      prompt: "A beautiful sunset over mountains",
      model: "@cf/black-forest-labs/flux-2-klein-9b",
      width: 1024,
      height: 1024,
      steps: 25,
    }),
  });

  const data = await response.json();

  if (data.success) {
    // Image is in data.data.image (base64)
    const imageUrl = `data:image/png;base64,${data.data.image}`;
    console.log("Generated image:", imageUrl);
  } else {
    console.error("Error:", data.error);
  }
}
```

### Python Example

```python
import requests
import json
import base64

def generate_image(prompt):
    url = "https://your-worker-url.workers.dev"
    
    payload = {
        "password": "2004011012",
        "prompt": prompt,
        "model": "@cf/black-forest-labs/flux-2-klein-9b",
        "width": 1024,
        "height": 1024,
        "steps": 25
    }
    
    response = requests.post(url, json=payload)
    data = response.json()
    
    if data["success"]:
        # Save the image
        image_data = base64.b64decode(data["data"]["image"])
        with open("generated_image.png", "wb") as f:
            f.write(image_data)
        print("Image saved as generated_image.png")
    else:
        print(f"Error: {data['error']}")

# Usage
generate_image("A beautiful sunset over mountains")
```

## API Parameters 📝

### Request

| Parameter | Type | Required | Description | Default |
|-----------|------|----------|-------------|---------|
| `password` | string | ✅ | API password | - |
| `prompt` | string | ✅ | Image description | - |
| `model` | string | ❌ | Model to use | FLUX.2 Klein 9B |
| `width` | number | ❌ | Image width (256-1536) | 1024 |
| `height` | number | ❌ | Image height (256-1536) | 1024 |
| `steps` | number | ❌ | Generation steps (1-50) | 25 |

### Response

#### Success

```json
{
  "success": true,
  "data": {
    "image": "base64_encoded_image_data",
    "format": "base64",
    "width": 1024,
    "height": 1024,
    "model": "@cf/black-forest-labs/flux-2-klein-9b",
    "timestamp": "2024-03-16T12:34:56.789Z"
  }
}
```

#### Error

```json
{
  "success": false,
  "error": "Invalid or missing password",
  "message": "Error details..."
}
```

## Error Codes 🚨

| Error | Cause | Solution |
|-------|-------|----------|
| Invalid or missing password | Wrong password | Use password: `2004011012` |
| Prompt is required | No image description | Add a prompt |
| Prompt too long | Description too long | Keep it under 1000 characters |
| Model not supported | Unsupported model | Use supported models |
| Invalid width/height | Dimensions out of range | Use 256-1536 range |
| Failed to generate image | Generation error | Try again later |

## Advanced Configuration ⚙️

### Change Password

Edit `PASSWORD` in `src/index.ts`:

```typescript
const CONFIG = {
  PASSWORD: "your-new-password",
  // ...
};
```

Then redeploy:

```bash
npm run deploy
```

### Change Allowed Models

Edit `ALLOWED_MODELS` in `src/index.ts`:

```typescript
ALLOWED_MODELS: [
  "@cf/black-forest-labs/flux-2-dev",
  "@cf/black-forest-labs/flux-2-klein-9b",
  // Add more models here
],
```

### Change Default Settings

```typescript
DEFAULT_WIDTH: 1024,
DEFAULT_HEIGHT: 1024,
DEFAULT_STEPS: 25,
MAX_WIDTH: 1536,
MAX_HEIGHT: 1536,
MAX_PROMPT_LENGTH: 1000,
```

## Local Development 💻

For local testing:

```bash
npm run dev
```

This starts a local server at `http://localhost:8787`

## Troubleshooting 🔧

### Issue: "Authentication failed"

**Solution:**
```bash
npx wrangler logout
npx wrangler login
```

### Issue: "Worker not found"

**Solution:**
- Make sure you deployed successfully
- Check worker name in `wrangler.toml`

### Issue: "Timeout error"

**Solution:**
- Generation may take longer for better models
- Try a faster model like FLUX.2 Klein 4B

### Issue: "CORS error"

**Solution:**
- CORS is already enabled in the code
- Make sure you're using the correct Worker URL

## Security 🔒

- Password is protected and sent over HTTPS only
- No data is stored on the server
- Each request is isolated
- You can change the password anytime

## Limits & Restrictions 📊

- Max prompt length: 1000 characters
- Max image dimensions: 1536x1536
- Min image dimensions: 256x256
- Max generation steps: 50
- Request timeout: 120 seconds

## Pricing 💰

**Completely Free!**

- No charges per request
- No limits on image generation
- Cloudflare Workers is free for general use

## Support & Help 📞

For more information:
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Cloudflare Workers AI Documentation](https://developers.cloudflare.com/workers-ai/)

## License 📄

MIT License - Use freely

## Contributing 🤝

Contributions and improvements are welcome!

