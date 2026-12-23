import type { InquiryInput } from "@/lib/inquiry";

const FUB_EVENTS_URL = "https://api.followupboss.com/v1/events";

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "Guest", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "" };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

function formatMessage(inquiry: InquiryInput): string {
  const lines = [
    `Stay type: ${inquiry.stayType}`,
    `Dates: ${inquiry.checkIn} to ${inquiry.checkOut}`,
    `Guest count: ${inquiry.guestCount}`,
    `Location: ${inquiry.location}`,
    `Found via: ${inquiry.referralSource}`,
    `Concierge add-ons: ${inquiry.addOns.length ? inquiry.addOns.join(", ") : "None selected"}`,
    `Message: ${inquiry.notes || "No additional notes."}`,
  ];
  return lines.join("\n");
}

export async function forwardInquiryToFollowUpBoss(inquiry: InquiryInput): Promise<void> {
  const apiKey = process.env.FUB_API_KEY?.trim() ?? "";
  if (apiKey === "") {
    console.log("followupboss: FUB_API_KEY is not set; inquiry saved locally only");
    return;
  }

  const { firstName, lastName } = splitName(inquiry.fullName);
  const payload = {
    source: "Casa Mareas",
    system: "Casa Mareas Website",
    type: "General Inquiry",
    person: {
      firstName,
      lastName,
      emails: [{ value: inquiry.email }],
      phones: inquiry.phone ? [{ value: inquiry.phone }] : [],
      tags: ["M26L5PlayaEncanto"],
      assignedTo: "Rick Turley",
      assignedUserId: 1,
    },
    message: formatMessage(inquiry),
  };

  try {
    const response = await fetch(FUB_EVENTS_URL, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${apiKey}:`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.log(`followupboss: event was not accepted (${response.status})`);
      return;
    }
    console.log("followupboss: inquiry forwarded");
  } catch {
    console.log("followupboss: inquiry saved locally; forwarding did not complete");
  }
}
