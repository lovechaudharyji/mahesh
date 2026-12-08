import type { NextRequest } from "next/server";

const requiredFields = [
  "fullName",
  "company",
  "email",
  "industry",
  "wasteCategory",
  "projectType",
  "message",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_FIELD_LENGTH = 4000;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null) {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;

  // Basic spam protection: a hidden honeypot field must remain empty.
  if (asString(body.website)) {
    // Silently accept to avoid signalling the trap, but do not deliver.
    return Response.json({ ok: true }, { status: 200 });
  }

  const missing = requiredFields.filter((field) => !asString(body[field]));
  if (missing.length > 0) {
    return Response.json(
      { error: "Missing required fields.", fields: missing },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(asString(body.email))) {
    return Response.json({ error: "A valid business email is required." }, { status: 400 });
  }

  for (const value of Object.values(body)) {
    if (typeof value === "string" && value.length > MAX_FIELD_LENGTH) {
      return Response.json({ error: "One or more fields exceed the maximum length." }, { status: 400 });
    }
  }

  /**
   * Delivery is intentionally configurable. Set ENQUIRY_WEBHOOK_URL to an
   * HTTPS endpoint (form provider, CRM, or internal API) to enable delivery.
   * Until then the endpoint reports 503 so the UI never fakes a successful send.
   */
  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;

  if (!endpoint) {
    return Response.json(
      { error: "Enquiry backend is not configured. Set ENQUIRY_WEBHOOK_URL." },
      { status: 503 },
    );
  }

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.ENQUIRY_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({
        submittedAt: new Date().toISOString(),
        source: "positronicsinnovation.com/enquiry",
        ...body,
      }),
    });

    if (!upstream.ok) {
      return Response.json({ error: "Enquiry delivery failed." }, { status: 502 });
    }
  } catch {
    return Response.json({ error: "Enquiry delivery failed." }, { status: 502 });
  }

  return Response.json({ ok: true }, { status: 200 });
}

export async function GET() {
  return Response.json({ error: "Method not allowed." }, { status: 405 });
}
