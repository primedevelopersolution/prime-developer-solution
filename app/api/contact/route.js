import { NextResponse } from "next/server";
import { sendEnquiryEmails } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rateLimiter";

// Email regex pattern for strict validation
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export async function POST(request) {
  try {
    // 1. IP extraction & Rate limiting
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    const rateLimit = checkRateLimit(clientIp, 5, 10 * 60 * 1000); // 5 requests per 10 mins
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: "Too many submission attempts. Please wait a few minutes before submitting another enquiry.",
        },
        { status: 429 }
      );
    }

    // 2. Parse request JSON body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request payload." },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      company,
      service,
      budget,
      message,
      website_hp, // Honeypot spam trap
    } = body;

    // 3. Honeypot verification (if filled, bot detected -> fake success)
    if (website_hp && website_hp.trim().length > 0) {
      console.warn(`[SPAM BLOCKED] Honeypot field filled by IP: ${clientIp}`);
      return NextResponse.json(
        { success: true, message: "Enquiry received successfully." },
        { status: 200 }
      );
    }

    // 4. Validate required fields
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid business email address." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Please describe your project or enquiry (minimum 10 characters)." },
        { status: 400 }
      );
    }

    // 5. Dispatch dual emails (Notification to company + Confirmation to visitor)
    const result = await sendEnquiryEmails({
      name,
      email,
      phone,
      company,
      service,
      budget,
      message,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your enquiry has been received. A confirmation has been sent to your email address.",
        simulated: result.simulated || false,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[CONTACT API ERROR]", error.message);
    return NextResponse.json(
      {
        error: "We encountered an issue processing your enquiry. Please reach us directly at primedevelopersolution@gmail.com or +91 9322577858.",
      },
      { status: 500 }
    );
  }
}
