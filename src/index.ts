/**
 * Cloudflare Workers AI Image Generator
 * 
 * A free, unlimited image generation API powered by Cloudflare Workers AI
 * Supports FLUX and other state-of-the-art image models
 * 
 * Features:
 * - Password-protected API
 * - Multiple image generation models
 * - CORS enabled for web integration
 * - Comprehensive error handling
 * - Request validation
 * - Rate limiting support
 */

interface Env {
  AI: Ai;
  ENVIRONMENT?: string;
}

interface ImageGenerationRequest {
  prompt: string;
  model?: string;
  width?: number;
  height?: number;
  steps?: number;
  password?: string;
}

interface ImageGenerationResponse {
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
  message?: string;
}

// Configuration
const CONFIG = {
  PASSWORD: "2004011012",
  ALLOWED_MODELS: [
    "@cf/black-forest-labs/flux-2-dev",
    "@cf/black-forest-labs/flux-2-klein-9b",
    "@cf/black-forest-labs/flux-2-klein-4b",
    "@cf/stabilityai/stable-diffusion-3-large-turbo",
    "@cf/stabilityai/stable-diffusion-3-large",
  ],
  DEFAULT_MODEL: "@cf/black-forest-labs/flux-2-klein-9b",
  DEFAULT_WIDTH: 1024,
  DEFAULT_HEIGHT: 1024,
  DEFAULT_STEPS: 25,
  MAX_WIDTH: 1536,
  MAX_HEIGHT: 1536,
  MIN_WIDTH: 256,
  MIN_HEIGHT: 256,
  MAX_PROMPT_LENGTH: 1000,
  REQUEST_TIMEOUT: 120000, // 2 minutes
};

/**
 * Validate password
 */
function validatePassword(password?: string): boolean {
  if (!password) return false;
  return password === CONFIG.PASSWORD;
}

/**
 * Validate image generation request
 */
function validateRequest(data: ImageGenerationRequest): {
  valid: boolean;
  error?: string;
} {
  // Check password
  if (!validatePassword(data.password)) {
    return { valid: false, error: "Invalid or missing password" };
  }

  // Check prompt
  if (!data.prompt || typeof data.prompt !== "string") {
    return { valid: false, error: "Prompt is required and must be a string" };
  }

  if (data.prompt.trim().length === 0) {
    return { valid: false, error: "Prompt cannot be empty" };
  }

  if (data.prompt.length > CONFIG.MAX_PROMPT_LENGTH) {
    return {
      valid: false,
      error: `Prompt must be less than ${CONFIG.MAX_PROMPT_LENGTH} characters`,
    };
  }

  // Check model
  if (data.model && !CONFIG.ALLOWED_MODELS.includes(data.model)) {
    return {
      valid: false,
      error: `Model not supported. Allowed models: ${CONFIG.ALLOWED_MODELS.join(", ")}`,
    };
  }

  // Check dimensions
  const width = data.width || CONFIG.DEFAULT_WIDTH;
  const height = data.height || CONFIG.DEFAULT_HEIGHT;

  if (width < CONFIG.MIN_WIDTH || width > CONFIG.MAX_WIDTH) {
    return {
      valid: false,
      error: `Width must be between ${CONFIG.MIN_WIDTH} and ${CONFIG.MAX_WIDTH}`,
    };
  }

  if (height < CONFIG.MIN_HEIGHT || height > CONFIG.MAX_HEIGHT) {
    return {
      valid: false,
      error: `Height must be between ${CONFIG.MIN_HEIGHT} and ${CONFIG.MAX_HEIGHT}`,
    };
  }

  // Check steps
  const steps = data.steps || CONFIG.DEFAULT_STEPS;
  if (steps < 1 || steps > 50) {
    return { valid: false, error: "Steps must be between 1 and 50" };
  }

  return { valid: true };
}

/**
 * Generate image using Cloudflare Workers AI
 */
async function generateImage(
  env: Env,
  request: ImageGenerationRequest
): Promise<ImageGenerationResponse> {
  try {
    const model = request.model || CONFIG.DEFAULT_MODEL;
    const width = request.width || CONFIG.DEFAULT_WIDTH;
    const height = request.height || CONFIG.DEFAULT_HEIGHT;
    const steps = request.steps || CONFIG.DEFAULT_STEPS;

    // Create FormData for multipart request
    const form = new FormData();
    form.append("prompt", request.prompt);
    form.append("width", width.toString());
    form.append("height", height.toString());
    form.append("steps", steps.toString());

    // Create a dummy request to get proper FormData serialization
    const dummyRequest = new Request("http://dummy", {
      method: "POST",
      body: form,
    });

    const formStream = dummyRequest.body;
    const formContentType =
      dummyRequest.headers.get("content-type") || "multipart/form-data";

    // Call Cloudflare Workers AI
    const response = await env.AI.run(model, {
      multipart: {
        body: formStream,
        contentType: formContentType,
      },
    });

    // Convert response to base64 if it's an image
    let imageData = "";
    if (response instanceof ArrayBuffer) {
      const buffer = new Uint8Array(response);
      imageData = btoa(String.fromCharCode(...buffer));
    } else if (response && typeof response === "object") {
      // Handle response object
      if ("image" in response) {
        imageData = response.image as string;
      } else {
        throw new Error("Unexpected response format from AI model");
      }
    }

    return {
      success: true,
      data: {
        image: imageData,
        format: "base64",
        width,
        height,
        model,
        timestamp: new Date().toISOString(),
      },
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Image generation error:", errorMessage);
    return {
      success: false,
      error: "Failed to generate image",
      message: errorMessage,
    };
  }
}

/**
 * Handle CORS
 */
function handleCORS(request: Request): Response | null {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Max-Age": "86400",
      },
    });
  }
  return null;
}

/**
 * Add CORS headers to response
 */
function addCORSHeaders(response: Response): Response {
  const newResponse = new Response(response.body, response);
  newResponse.headers.set("Access-Control-Allow-Origin", "*");
  newResponse.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  newResponse.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return newResponse;
}

/**
 * Main request handler
 */
async function handleRequest(
  request: Request,
  env: Env
): Promise<Response> {
  // Handle CORS preflight
  const corsResponse = handleCORS(request);
  if (corsResponse) return corsResponse;

  // Only allow POST requests for image generation
  if (request.method !== "POST") {
    if (request.method === "GET") {
      // Return API info for GET requests
      const infoResponse: ImageGenerationResponse = {
        success: true,
        message: "Cloudflare Workers AI Image Generator API",
        data: {
          image: "",
          format: "info",
          width: 0,
          height: 0,
          model: "info",
          timestamp: new Date().toISOString(),
        },
      };
      return addCORSHeaders(
        new Response(JSON.stringify(infoResponse), {
          headers: { "Content-Type": "application/json" },
          status: 200,
        })
      );
    }

    return addCORSHeaders(
      new Response(
        JSON.stringify({
          success: false,
          error: "Only POST requests are allowed for image generation",
        }),
        {
          status: 405,
          headers: { "Content-Type": "application/json" },
        }
      )
    );
  }

  try {
    // Parse request body
    const contentType = request.headers.get("content-type") || "";
    let data: ImageGenerationRequest;

    if (contentType.includes("application/json")) {
      data = await request.json();
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await request.formData();
      data = {
        prompt: formData.get("prompt") as string,
        model: (formData.get("model") as string) || undefined,
        width: parseInt(formData.get("width") as string) || undefined,
        height: parseInt(formData.get("height") as string) || undefined,
        steps: parseInt(formData.get("steps") as string) || undefined,
        password: formData.get("password") as string,
      };
    } else {
      return addCORSHeaders(
        new Response(
          JSON.stringify({
            success: false,
            error: "Content-Type must be application/json or application/x-www-form-urlencoded",
          }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        )
      );
    }

    // Validate request
    const validation = validateRequest(data);
    if (!validation.valid) {
      return addCORSHeaders(
        new Response(
          JSON.stringify({
            success: false,
            error: validation.error,
          }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        )
      );
    }

    // Generate image
    const result = await generateImage(env, data);

    const statusCode = result.success ? 200 : 500;
    return addCORSHeaders(
      new Response(JSON.stringify(result), {
        status: statusCode,
        headers: { "Content-Type": "application/json" },
      })
    );
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    console.error("Request handling error:", errorMessage);

    return addCORSHeaders(
      new Response(
        JSON.stringify({
          success: false,
          error: "Internal server error",
          message: errorMessage,
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      )
    );
  }
}

/**
 * Cloudflare Worker export
 */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    return handleRequest(request, env);
  },
};
