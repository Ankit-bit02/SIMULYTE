import { NextResponse } from "next/server";
import { parsePayload } from "@/lib/forms";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "The request was not valid JSON." } }, { status: 400 });
  }

  const result = parsePayload(body);
  if (!result.ok) return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });

  const reference = `SIM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  // TODO: deliver the message. For example:
  //   - send an email with Resend / SMTP
  //   - or POST result.data to your Django API
  // Set delivered = true only after that call succeeds.
  const delivered = false;

  return NextResponse.json({ ok: true, reference, delivered });
}