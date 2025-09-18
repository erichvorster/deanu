import { NextRequest, NextResponse } from "next/server";
import { submissionSchema } from "@/lib/validation";

// Rate limiting store (in-memory for simplicity)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

function getRateLimitKey(request: NextRequest): string {
  // Use IP address or fallback to a generic key
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0] ||
            request.headers.get("x-real-ip") ||
            "unknown";
  return ip;
}

function isRateLimited(key: string, maxRequests = 5, windowMs = 15 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now > entry.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return false;
  }

  if (entry.count >= maxRequests) {
    return true;
  }

  entry.count++;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const rateLimitKey = getRateLimitKey(request);
    if (isRateLimited(rateLimitKey)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.text();
    let data;

    try {
      data = JSON.parse(body);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    // Validate the submission data
    const validationResult = submissionSchema.safeParse(data);
    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validationResult.error.issues
        },
        { status: 400 }
      );
    }

    // Add server-side metadata
    const enrichedData = {
      ...validationResult.data,
      submitted_at: data.submitted_at || new Date().toISOString(),
      ip: getRateLimitKey(request),
      user_agent: request.headers.get("user-agent") || "",
    };

    // Get Google Apps Script URL from environment variable
    const gasWebAppUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

    if (!gasWebAppUrl) {
      console.error("GOOGLE_APPS_SCRIPT_URL not configured");
      return NextResponse.json(
        { error: "Server configuration error - please contact support" },
        { status: 500 }
      );
    }

    // Send to Google Apps Script
    const gasResponse = await fetch(gasWebAppUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(enrichedData),
    });

    if (!gasResponse.ok) {
      console.error("Google Apps Script failed:", gasResponse.status, gasResponse.statusText);

      let errorDetails;
      try {
        const errorData = await gasResponse.json();
        errorDetails = errorData.error || "Unknown error";
      } catch {
        errorDetails = `HTTP ${gasResponse.status}: ${gasResponse.statusText}`;
      }

      return NextResponse.json(
        {
          error: "Submission failed",
          details: errorDetails
        },
        { status: 500 }
      );
    }

    // Parse the response from Google Apps Script
    let gasData;
    try {
      gasData = await gasResponse.json();
    } catch {
      console.error("Failed to parse Google Apps Script response");
      return NextResponse.json(
        { error: "Invalid response from server" },
        { status: 500 }
      );
    }

    // Check if Google Apps Script reported success
    if (!gasData.success) {
      console.error("Google Apps Script reported error:", gasData.error);
      return NextResponse.json(
        {
          error: "Data processing failed",
          details: gasData.error || "Unknown error"
        },
        { status: 500 }
      );
    }

    // Success - return 204 No Content
    return new NextResponse(null, { status: 204 });

  } catch (error) {
    console.error("Submit API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Only allow POST requests
export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed" },
    { status: 405 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { error: "Method not allowed" },
    { status: 405 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { error: "Method not allowed" },
    { status: 405 }
  );
}