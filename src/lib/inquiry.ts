export const STAY_TYPES = [
  "Wellness Retreat",
  "Corporate Offsite",
  "Family/Milestone Gathering",
  "Winter Monthly Stay",
  "Beachfront Vacation",
] as const;

export const REFERRAL_SOURCES = [
  "Instagram",
  "Google",
  "Referral",
  "Retreat Directory",
  "Other",
] as const;

export const CONCIERGE_ADDONS = [
  "Sunset Cruise",
  "Deep Sea Fishing",
  "In-Villa Massage",
  "Bird Island / Whale Watching",
  "Private Chef",
  "Local Dining & Excursion Planning",
] as const;

export type StayType = (typeof STAY_TYPES)[number];
export type ReferralSource = (typeof REFERRAL_SOURCES)[number];
export type ConciergeAddOn = (typeof CONCIERGE_ADDONS)[number];

export const INQUIRY_TAG = "M26L5PlayaEncanto";
export const INQUIRY_SOURCE = "Casa Mareas";
export const INQUIRY_ASSIGNED_AGENT = "Rick Turley";

export type InquiryInput = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  stayType: StayType;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  notes: string;
  referralSource: ReferralSource;
  addOns: ConciergeAddOn[];
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  tag: typeof INQUIRY_TAG;
  firstName: string;
  lastName: string;
  tags: typeof INQUIRY_TAG;
  source: typeof INQUIRY_SOURCE;
  assignedAgent: typeof INQUIRY_ASSIGNED_AGENT;
  notesBackground: string;
};

export type InquiryRecord = InquiryInput & {
  id: string;
  createdAt: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function isRealDate(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function parseAddOns(value: unknown): ConciergeAddOn[] {
  const raw = Array.isArray(value) ? value : typeof value === "string" && value ? [value] : [];
  const selected = new Set<ConciergeAddOn>();
  for (const item of raw) {
    const label = clean(item, 80);
    if (CONCIERGE_ADDONS.includes(label as ConciergeAddOn)) {
      selected.add(label as ConciergeAddOn);
    }
  }
  return CONCIERGE_ADDONS.filter((addon) => selected.has(addon));
}

export function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "Guest", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

export function buildNotesBackground(input: {
  checkIn: string;
  checkOut: string;
  guestCount: number;
  addOns: readonly string[];
  notes: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  submittedAt: string;
}): string {
  return [
    `Check-in: ${input.checkIn}`,
    `Check-out: ${input.checkOut}`,
    `Guest count: ${input.guestCount}`,
    `Concierge add-ons: ${input.addOns.length ? input.addOns.join(", ") : "None selected"}`,
    `Guest message: ${input.notes || "No additional notes."}`,
    `UTM source: ${input.utmSource || "None"}`,
    `UTM medium: ${input.utmMedium || "None"}`,
    `UTM campaign: ${input.utmCampaign || "None"}`,
    `Timestamp: ${input.submittedAt}`,
  ].join("\n");
}

export function formatAddOns(addOns: readonly string[] | string | null | undefined): string {
  if (Array.isArray(addOns)) {
    return addOns.filter(Boolean).join(", ");
  }
  if (typeof addOns !== "string" || addOns.trim() === "") return "";
  try {
    const parsed = JSON.parse(addOns) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string" && item.trim() !== "").join(", ");
    }
  } catch {
    return addOns;
  }
  return addOns;
}

export function parseInquiry(body: unknown): { ok: true; value: InquiryInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Please complete the inquiry form." };
  }
  const data = body as Record<string, unknown>;
  if (clean(data.company, 80)) {
    return { ok: false, error: "Please complete the inquiry form." };
  }

  const fullName = clean(data.fullName, 120);
  const email = clean(data.email, 160).toLowerCase();
  const phone = clean(data.phone, 40);
  const location = clean(data.location, 120);
  const stayType = clean(data.stayType, 60);
  const checkIn = clean(data.checkIn, 10);
  const checkOut = clean(data.checkOut, 10);
  const notes = typeof data.notes === "string" ? data.notes.trim().slice(0, 2000) : "";
  const referralSource = clean(data.referralSource, 40);
  const guestCount = Number(data.guestCount);
  const addOns = parseAddOns(data.addOns);
  const utmSource = clean(data.utmSource, 80);
  const utmMedium = clean(data.utmMedium, 80);
  const utmCampaign = clean(data.utmCampaign, 120);

  if (fullName.length < 2) return { ok: false, error: "Please enter your full name." };
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Please enter a valid email address." };
  if (phone.length < 7) return { ok: false, error: "Please enter a phone or WhatsApp number." };
  if (location.length < 2) return { ok: false, error: "Please enter your country or city." };
  if (!STAY_TYPES.includes(stayType as StayType)) {
    return { ok: false, error: "Please choose a stay type." };
  }
  if (!isRealDate(checkIn) || !isRealDate(checkOut)) {
    return { ok: false, error: "Please choose valid check-in and check-out dates." };
  }
  if (checkOut <= checkIn) {
    return { ok: false, error: "Check-out must be after check-in." };
  }
  if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 14) {
    return { ok: false, error: "Guest count must be between 1 and 14." };
  }
  if (!REFERRAL_SOURCES.includes(referralSource as ReferralSource)) {
    return { ok: false, error: "Please tell us how you found Casa Mareas." };
  }

  const { firstName, lastName } = splitName(fullName);
  const submittedAt = new Date().toISOString();

  return {
    ok: true,
    value: {
      fullName,
      email,
      phone,
      location,
      stayType: stayType as StayType,
      checkIn,
      checkOut,
      guestCount,
      notes,
      referralSource: referralSource as ReferralSource,
      addOns,
      utmSource,
      utmMedium,
      utmCampaign,
      tag: INQUIRY_TAG,
      firstName,
      lastName,
      tags: INQUIRY_TAG,
      source: INQUIRY_SOURCE,
      assignedAgent: INQUIRY_ASSIGNED_AGENT,
      notesBackground: buildNotesBackground({
        checkIn,
        checkOut,
        guestCount,
        addOns,
        notes,
        utmSource,
        utmMedium,
        utmCampaign,
        submittedAt,
      }),
    },
  };
}
