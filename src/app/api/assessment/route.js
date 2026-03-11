import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { rateLimiter } from "@/lib/rate-limit";

export async function POST(request) {
  try {
    // Get client IP for rate limiting
    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || "unknown";

    // Rate limit: 10 requests per minute per IP
    const rateLimitResult = rateLimiter(`assessment:${ip}`, 10, 60000);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: `Too many requests. Please try again in ${rateLimitResult.resetIn} seconds.`
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimitResult.resetIn.toString(),
          }
        }
      );
    }

    const body = await request.json();
    const { answers, contactInfo } = body;

    // Validate required fields
    if (!contactInfo?.name || !contactInfo?.email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactInfo.email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Sanitize inputs
    const sanitize = (str) => str ? str.replace(/[<>]/g, "") : "";
    const sanitizedContact = {
      name: sanitize(contactInfo.name),
      email: sanitize(contactInfo.email),
      company: sanitize(contactInfo.company),
    };

    // Calculate score
    const totalScore = Object.values(answers).reduce(
      (sum, answer) => sum + (answer?.score || 0),
      0
    );
    const maxScore = Object.keys(answers).length * 4;
    const percentage = (totalScore / maxScore) * 100;

    // Determine level
    let level;
    if (percentage < 25) level = "Beginner";
    else if (percentage < 50) level = "Developing";
    else if (percentage < 75) level = "Advancing";
    else level = "Leading";

    // Here you would typically:
    // 1. Save to database
    // 2. Send results email to user
    // 3. Add to CRM
    // 4. Send to ScoreApp if integrated

    // Log for development
    console.log("Assessment submission:", {
      contactInfo: sanitizedContact,
      totalScore,
      percentage,
      level,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          score: totalScore,
          maxScore,
          percentage,
          level
        },
        message: "Assessment completed successfully"
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
        }
      }
    );
  } catch (error) {
    console.error("Assessment error:", error);
    return NextResponse.json(
      { error: "Failed to process your assessment. Please try again." },
      { status: 500 }
    );
  }
}
