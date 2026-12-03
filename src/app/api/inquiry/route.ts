import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const discipline = typeof body?.discipline === "string" ? body.discipline.trim() : "";
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const brief = typeof body?.brief === "string" ? body.brief.trim() : "";

    if (!brief) {
      return NextResponse.json(
        { ok: false, error: "Please include a quick project brief." },
        { status: 400 }
      );
    }

    const payload = {
      discipline: discipline || "General Inquiry",
      name: name || "Anonymous Visitor",
      brief,
      submittedAt: new Date().toISOString(),
    };

    // Optional webhook forwarding if configured in environment variables
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => null);
    }

    return NextResponse.json({
      ok: true,
      message: "Inquiry received! Your project brief is ready below.",
      inquiry: payload,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}