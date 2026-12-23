import { NextResponse } from "next/server";
import {
  OWNER_COOKIE,
  clearOwnerSession,
  createOwnerSession,
  keyMatches,
  ownerAccessConfigured,
  sameOriginWrite,
} from "@/lib/owner-auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  if (!sameOriginWrite(request)) {
    return NextResponse.json({ ok: false, error: "Request refused." }, { status: 403 });
  }
  if (!ownerAccessConfigured()) {
    return NextResponse.json({ ok: false, error: "Concierge access is not configured yet." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Enter the concierge access key." }, { status: 400 });
  }
  const key = typeof body === "object" && body && "key" in body ? String((body as { key: unknown }).key ?? "") : "";
  if (!keyMatches(key.trim())) {
    return NextResponse.json({ ok: false, error: "That access key was not recognized." }, { status: 401 });
  }

  const token = await createOwnerSession();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(OWNER_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return response;
}

export async function DELETE(request: Request) {
  if (!sameOriginWrite(request)) {
    return NextResponse.json({ ok: false, error: "Request refused." }, { status: 403 });
  }
  const jar = await cookies();
  await clearOwnerSession(jar.get(OWNER_COOKIE)?.value);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(OWNER_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}
