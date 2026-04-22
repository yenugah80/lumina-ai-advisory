import { NextResponse } from "next/server";

const BACKEND_URL = process.env.AUDIT_BACKEND_URL || "http://localhost:8001";

async function proxyRequest(request, { params }) {
  const path = (await params).path.join("/");
  const url = `${BACKEND_URL}/v2/${path}`;

  const init = {
    method: request.method,
    headers: { "Content-Type": "application/json" },
  };

  if (request.method !== "GET" && request.method !== "HEAD") {
    try {
      const body = await request.text();
      if (body) init.body = body;
    } catch {
      // no body
    }
  }

  try {
    const res = await fetch(url, init);
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    return NextResponse.json(
      { error: "Backend unavailable. Make sure the audit backend is running on port 8001." },
      { status: 503 }
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
