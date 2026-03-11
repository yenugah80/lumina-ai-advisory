import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { rateLimiter } from "@/lib/rate-limit";

export async function POST(request) {
  try {
    // Get client IP for rate limiting
    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || "unknown";

    // Rate limit: 5 requests per minute per IP
    const rateLimitResult = rateLimiter(`contact:${ip}`, 5, 60000);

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
    const { name, email, company, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Sanitize inputs (basic XSS prevention)
    const sanitize = (str) => str.replace(/[<>]/g, "");
    const sanitizedData = {
      name: sanitize(name),
      email: sanitize(email),
      company: company ? sanitize(company) : "",
      message: sanitize(message),
    };

    // Here you would typically:
    // 1. Send email via service like SendGrid, Resend, or AWS SES
    // 2. Save to database
    // 3. Add to CRM like HubSpot or Salesforce

    // Example with environment variables:
    // if (process.env.SENDGRID_API_KEY) {
    //   await sendEmail(sanitizedData);
    // }

    // Log for development
    console.log("Contact form submission:", {
      ...sanitizedData,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your message. We will get back to you within 24 hours."
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
        }
      }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to process your request. Please try again." },
      { status: 500 }
    );
  }
}
