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

export type StayType = (typeof STAY_TYPES)[number];
export type ReferralSource = (typeof REFERRAL_SOURCES)[number];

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
    },
  };
}
