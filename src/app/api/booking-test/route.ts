import { NextResponse } from "next/server";

const ALLOWED_ORIGINS = new Set([
  "https://my.duda.co",
  "https://mukulsoni.com",
]);

const ALLOWED_METHODS = "POST, OPTIONS";
const ALLOWED_HEADERS = "Content-Type, X-API-Key, Authorization";

const TRACKED_HEADERS = ["x-api-key", "authorization", "content-type"];

function resolveCorsOrigin(request: Request): string | null {
  const origin = request.headers.get("origin");
  if (!origin) return null;
  return ALLOWED_ORIGINS.has(origin) ? origin : null;
}

function buildCorsHeaders(origin: string | null): Record<string, string> {
  if (!origin) return {};

  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": ALLOWED_METHODS,
    "Access-Control-Allow-Headers": ALLOWED_HEADERS,
    Vary: "Origin",
  };
}

function maskHeaderValue(name: string, value: string): string {
  const lower = name.toLowerCase();

  if (lower === "authorization" || lower === "x-api-key") {
    if (value.length <= 4) return "***";
    return `${value.slice(0, 2)}***${value.slice(-2)}`;
  }

  return value;
}

function collectTrackedHeaders(request: Request): Record<string, string> {
  const headers: Record<string, string> = {};

  for (const name of TRACKED_HEADERS) {
    const value = request.headers.get(name);
    if (value) {
      headers[name] = maskHeaderValue(name, value);
    }
  }

  return headers;
}

async function readFormFields(request: Request): Promise<Record<string, string>> {
  const formData = await request.formData();
  const fields: Record<string, string> = {};

  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      fields[key] = value;
      continue;
    }

    fields[key] = `[File: ${value.name}, ${value.size} bytes]`;
  }

  return fields;
}

export async function OPTIONS(request: Request) {
  const origin = resolveCorsOrigin(request);

  if (!origin) {
    return new NextResponse(null, { status: 403 });
  }

  return new NextResponse(null, {
    status: 204,
    headers: buildCorsHeaders(origin),
  });
}

export async function POST(request: Request) {
  const origin = resolveCorsOrigin(request);
  const corsHeaders = buildCorsHeaders(origin);

  try {
    const contentType = request.headers.get("content-type") ?? "";

    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Expected multipart/form-data. Send booking fields via FormData.",
        },
        { status: 400, headers: corsHeaders },
      );
    }

    const fields = await readFormFields(request);
    const headers = collectTrackedHeaders(request);

    return NextResponse.json(
      {
        success: true,
        message: "Booking test payload received successfully.",
        origin: request.headers.get("origin") ?? null,
        fields,
        headers,
      },
      { status: 200, headers: corsHeaders },
    );
  } catch (error) {
    console.error("[booking-test] Failed to process request:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process booking test request.",
      },
      { status: 500, headers: corsHeaders },
    );
  }
}
