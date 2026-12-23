"use client";

import { FormEvent, useEffect, useState } from "react";
import { CONCIERGE_ADDONS, REFERRAL_SOURCES, STAY_TYPES } from "@/lib/inquiry";

function readUtm() {
  if (typeof window === "undefined") {
    return { utmSource: "", utmMedium: "", utmCampaign: "" };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source") ?? "",
    utmMedium: params.get("utm_medium") ?? "",
    utmCampaign: params.get("utm_campaign") ?? "",
  };
}

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [guestName, setGuestName] = useState("");
  const [utm, setUtm] = useState({ utmSource: "", utmMedium: "", utmCampaign: "" });

  useEffect(() => {
    setUtm(readUtm());
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("sending");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      location: String(data.get("location") ?? ""),
      stayType: String(data.get("stayType") ?? ""),
      checkIn: String(data.get("checkIn") ?? ""),
      checkOut: String(data.get("checkOut") ?? ""),
      guestCount: Number(data.get("guestCount") ?? 0),
      notes: String(data.get("notes") ?? ""),
      referralSource: String(data.get("referralSource") ?? ""),
      addOns: data.getAll("addOns").map(String),
      utmSource: utm.utmSource,
      utmMedium: utm.utmMedium,
      utmCampaign: utm.utmCampaign,
      company: String(data.get("company") ?? ""),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setStatus("idle");
        setError(result.error || "We could not save your inquiry. Please try again in a moment.");
        return;
      }
      setGuestName(payload.fullName);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("idle");
      setError("We could not save your inquiry. Please try again in a moment.");
    }
  }

  if (status === "sent") {
    return (
      <div className="confirm-card" role="status">
        <p className="eyebrow">Inquiry received</p>
        <h3>Thank you{guestName ? `, ${guestName.split(" ")[0]}` : ""}.</h3>
        <p>
          Our Casa Mareas Concierge team will follow up personally with availability, tailored rates, and optional
          experience add-ons.
        </p>
        <button className="btn btn-navy" type="button" onClick={() => setStatus("idle")} style={{ marginTop: "1rem" }}>
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input id="fullName" name="fullName" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required />
        </div>
        <div className="field">
          <label htmlFor="location">Country / city</label>
          <input id="location" name="location" autoComplete="country-name" required />
        </div>
        <div className="field">
          <label htmlFor="stayType">Stay type</label>
          <select id="stayType" name="stayType" required defaultValue="">
            <option value="" disabled>
              Select a stay
            </option>
            {STAY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="guestCount">Guest count</label>
          <select id="guestCount" name="guestCount" required defaultValue="2">
            {Array.from({ length: 14 }, (_, index) => index + 1).map((count) => (
              <option key={count} value={count}>
                {count}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="checkIn">Preferred check-in</label>
          <input id="checkIn" name="checkIn" type="date" required />
        </div>
        <div className="field">
          <label htmlFor="checkOut">Preferred check-out</label>
          <input id="checkOut" name="checkOut" type="date" required />
        </div>
        <div className="field full">
          <p className="addon-label" id="addons-label">
            Concierge Add-Ons I&apos;m Interested In
          </p>
          <div className="addon-pills" role="group" aria-labelledby="addons-label">
            {CONCIERGE_ADDONS.map((addon) => (
              <label className="addon-pill" key={addon}>
                <input type="checkbox" name="addOns" value={addon} />
                <span>{addon}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="field full">
          <label htmlFor="notes">Notes and goals for the stay</label>
          <textarea
            id="notes"
            name="notes"
            placeholder="Retreat rhythm, arrival plans, or anything the concierge team should know."
          />
        </div>
        <div className="field full">
          <label htmlFor="referralSource">How did you find Casa Mareas?</label>
          <select id="referralSource" name="referralSource" required defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {REFERRAL_SOURCES.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>
        <div className="hp" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      {error ? <p className="form-error">{error}</p> : null}
      <button className="btn btn-gold" type="submit" disabled={status === "sending"} style={{ marginTop: "1rem" }}>
        {status === "sending" ? "Sending inquiry…" : "Send direct inquiry"}
      </button>
    </form>
  );
}
