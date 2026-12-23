import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { parseInquiry } from "@/lib/inquiry";
import { isOwnerRequest } from "@/lib/owner-auth";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "local";
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 20_000) {
    return NextResponse.json({ ok: false, error: "That inquiry is too large." }, { status: 413 });
  }
  if (rateLimited(clientKey(request))) {
    return NextResponse.json(
      { ok: false, error: "Please wait a few minutes before sending another inquiry." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Please complete the inquiry form." }, { status: 400 });
  }

  const parsed = parseInquiry(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
  }

  const inquiry = parsed.value;
  const id = crypto.randomUUID();
  await sql(
    `insert into inquiries (
      id, full_name, email, phone, location, stay_type, check_in, check_out, guest_count, notes, referral_source, add_ons,
      utm_source, utm_medium, utm_campaign, tag, first_name, last_name, tags, source, assigned_agent, notes_background
    ) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22)`,
    [
      id,
      inquiry.fullName,
      inquiry.email,
      inquiry.phone,
      inquiry.location,
      inquiry.stayType,
      inquiry.checkIn,
      inquiry.checkOut,
      inquiry.guestCount,
      inquiry.notes,
      inquiry.referralSource,
      JSON.stringify(inquiry.addOns),
      inquiry.utmSource,
      inquiry.utmMedium,
      inquiry.utmCampaign,
      inquiry.tag,
      inquiry.firstName,
      inquiry.lastName,
      inquiry.tags,
      inquiry.source,
      inquiry.assignedAgent,
      inquiry.notesBackground,
    ],
  );

  return NextResponse.json({ ok: true, id });
}

export async function GET() {
  if (!(await isOwnerRequest())) {
    return NextResponse.json(
      { ok: false, error: "Concierge access required." },
      { status: 401, headers: { "cache-control": "private, no-store" } },
    );
  }

  const rows = await sql<{
    id: string;
    created_at: string | Date;
    full_name: string;
    email: string;
    phone: string;
    location: string;
    stay_type: string;
    check_in: string | Date;
    check_out: string | Date;
    guest_count: number;
    notes: string;
    referral_source: string;
    add_ons: string;
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    tag: string;
    first_name: string;
    last_name: string;
    tags: string;
    source: string;
    assigned_agent: string;
    notes_background: string;
  }>(
    `select id, created_at, full_name, email, phone, location, stay_type, check_in, check_out, guest_count, notes, referral_source, add_ons, utm_source, utm_medium, utm_campaign, tag, first_name, last_name, tags, source, assigned_agent, notes_background
     from inquiries
     order by created_at desc
     limit 200`,
  );

  return NextResponse.json(
    { ok: true, inquiries: rows },
    { headers: { "cache-control": "private, no-store" } },
  );
}
