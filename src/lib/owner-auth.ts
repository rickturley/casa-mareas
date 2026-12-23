import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "@/lib/db";

export const OWNER_COOKIE = "casa_mareas_owner";
const LOCAL_PREVIEW_KEY = "local-preview";

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

export function ownerAccessConfigured(): boolean {
  const key = process.env.CASA_MAREAS_INQUIRY_KEY?.trim() ?? "";
  return key !== "" || !published();
}

export function localPreviewEnabled(): boolean {
  return !published() && (process.env.CASA_MAREAS_INQUIRY_KEY?.trim() ?? "") === "";
}

function expectedKey(): string | null {
  const key = process.env.CASA_MAREAS_INQUIRY_KEY?.trim() ?? "";
  if (key !== "") return key;
  if (!published()) return LOCAL_PREVIEW_KEY;
  return null;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

export function keyMatches(candidate: string): boolean {
  const expected = expectedKey();
  if (!expected) return false;
  return safeEqual(candidate, expected);
}

export async function createOwnerSession(): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14);
  await sql("delete from owner_sessions where expires_at < now()");
  await sql("insert into owner_sessions (token_hash, expires_at) values ($1, $2)", [
    hashToken(token),
    expires.toISOString(),
  ]);
  return token;
}

export async function clearOwnerSession(token: string | undefined): Promise<void> {
  if (!token) return;
  await sql("delete from owner_sessions where token_hash = $1", [hashToken(token)]);
}

export async function isOwnerRequest(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(OWNER_COOKIE)?.value;
  if (!token) return false;
  const rows = await sql<{ token_hash: string }>(
    "select token_hash from owner_sessions where token_hash = $1 and expires_at > now()",
    [hashToken(token)],
  );
  return rows.length > 0;
}

export function sameOriginWrite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  return Boolean(origin);
}
