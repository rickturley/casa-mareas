import type { Metadata } from "next";
import Link from "next/link";
import { OwnerGate } from "@/components/OwnerGate";
import { OwnerSignOut } from "@/components/OwnerSignOut";
import { sql } from "@/lib/db";
import { formatAddOns } from "@/lib/inquiry";
import { isOwnerRequest, localPreviewEnabled, ownerAccessConfigured } from "@/lib/owner-auth";

export const metadata: Metadata = {
  title: "Concierge inquiry desk | Casa Mareas",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type InquiryRow = {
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
};

function formatDay(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value).slice(0, 10);
  return date.toISOString().slice(0, 10);
}

function formatStamp(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
}

export default async function InquiriesPage() {
  const configured = ownerAccessConfigured();
  const authed = configured ? await isOwnerRequest() : false;

  if (!configured) {
    return (
      <main className="owner-page">
        <div className="wrap">
          <div className="owner-card">
            <p className="eyebrow">Concierge desk</p>
            <h1>Inquiry desk is locked</h1>
            <p className="prose">Concierge access has not been configured for this site yet.</p>
            <p style={{ marginTop: "1rem" }}>
              <Link href="/">Return to Casa Mareas</Link>
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="owner-page">
        <div className="wrap" style={{ maxWidth: 560 }}>
          <OwnerGate localPreview={localPreviewEnabled()} />
          <p style={{ marginTop: "1rem" }}>
            <Link href="/">Return to Casa Mareas</Link>
          </p>
        </div>
      </main>
    );
  }

  const inquiries = await sql<InquiryRow>(
    `select id, created_at, full_name, email, phone, location, stay_type, check_in, check_out, guest_count, notes, referral_source, add_ons
     from inquiries
     order by created_at desc
     limit 200`,
  );

  return (
    <main className="owner-page">
      <div className="wrap">
        <p className="eyebrow">Concierge desk</p>
        <h1>Direct booking inquiries</h1>
        <p className="prose">
          {inquiries.length === 0
            ? "No inquiries have arrived yet."
            : `${inquiries.length} saved ${inquiries.length === 1 ? "inquiry" : "inquiries"}.`}
        </p>
        <div className="owner-actions">
          <Link className="btn btn-gold" href="/">
            View the site
          </Link>
          <OwnerSignOut />
        </div>
        <div className="owner-list">
          {inquiries.map((inquiry) => (
            <article className="lead-card" key={inquiry.id}>
              <header>
                <div>
                  <h2>{inquiry.full_name}</h2>
                  <p className="prose">{inquiry.stay_type}</p>
                </div>
                <p className="prose">{formatStamp(inquiry.created_at)}</p>
              </header>
              <div className="lead-meta">
                <span>{inquiry.email}</span>
                <span>{inquiry.phone}</span>
                <span>{inquiry.location}</span>
                <span>
                  {formatDay(inquiry.check_in)} to {formatDay(inquiry.check_out)}
                </span>
                <span>{inquiry.guest_count} guests</span>
                <span>Found via {inquiry.referral_source}</span>
                {formatAddOns(inquiry.add_ons) ? (
                  <span>Add-ons: {formatAddOns(inquiry.add_ons)}</span>
                ) : null}
              </div>
              {inquiry.notes ? <p style={{ marginTop: "0.7rem" }}>{inquiry.notes}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
