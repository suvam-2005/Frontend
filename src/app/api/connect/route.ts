import { NextRequest, NextResponse } from "next/server";
import getDb from "../../../lib/db";

// Basic email format check
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, solution, message } = body;

    // ── Validation ──
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid name." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!solution || typeof solution !== "string") {
      return NextResponse.json(
        { error: "Please select a solution type." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Please describe your project (at least 10 characters)." },
        { status: 400 }
      );
    }

    // ── Sanitize inputs ──
    const sanitized = {
      name: name.trim().slice(0, 200),
      email: email.trim().slice(0, 200),
      company: company ? String(company).trim().slice(0, 200) : "",
      solution: solution.trim().slice(0, 200),
      message: message.trim().slice(0, 5000),
      submittedAt: new Date().toISOString(),
    };

    // ── Save to database ──
    const db = getDb();
    db.prepare(
      "INSERT INTO leads (name, email, company, solution, message) VALUES (?, ?, ?, ?, ?)"
    ).run(
      sanitized.name,
      sanitized.email,
      sanitized.company,
      sanitized.solution,
      sanitized.message
    );

    // ── Webhook trigger (n8n or similar) ──
    // Replace with your actual webhook URL when ready
    const webhookUrl = process.env.WEBHOOK_URL;

    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sanitized),
        });
      } catch (webhookError) {
        // Log but don't fail the user request
        console.error("Webhook delivery failed:", webhookError);
      }
    } else {
      // Dev fallback: log to console
      console.log("── New Lead Submission ──");
      console.log(JSON.stringify(sanitized, null, 2));
    }

    return NextResponse.json(
      { success: true, message: "Submission received successfully." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request format." },
      { status: 400 }
    );
  }
}
