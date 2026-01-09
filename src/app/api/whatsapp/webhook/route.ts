import { NextResponse } from "next/server";
import crypto from "crypto";

export const runtime = "nodejs";

function verifySignature(rawBody: string, signatureHeader: string | null) {
  const appSecret = process.env.META_APP_SECRET;
  // If you haven't set META_APP_SECRET yet, skip signature verification.
  if (!appSecret) return true;
  if (!signatureHeader?.startsWith("sha256=")) return false;

  const their = signatureHeader.slice("sha256=".length);
  const ours = crypto
    .createHmac("sha256", appSecret)
    .update(rawBody, "utf8")
    .digest("hex");

  try {
    return crypto.timingSafeEqual(Buffer.from(ours), Buffer.from(their));
  } catch {
    return false;
  }
}

// GET: Meta webhook verification (returns hub.challenge)
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.META_VERIFY_TOKEN) {
    return new NextResponse(challenge ?? "", { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

// POST: Incoming webhook events
export async function POST(req: Request) {
  const raw = await req.text();

  const sig = req.headers.get("x-hub-signature-256");
  if (!verifySignature(raw, sig)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  // IMPORTANT: respond quickly. Do heavy work async via a queue if needed.
  const body = JSON.parse(raw);
  console.log("Webhook payload:", JSON.stringify(body));

  return NextResponse.json({ ok: true }, { status: 200 });
}
