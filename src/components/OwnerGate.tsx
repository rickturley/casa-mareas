"use client";

import { FormEvent, useState } from "react";

export function OwnerGate({ localPreview }: { localPreview: boolean }) {
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");
    const key = String(new FormData(event.currentTarget).get("key") ?? "");
    const response = await fetch("/api/owner/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    const result = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !result.ok) {
      setSending(false);
      setError(result.error || "Could not open the inquiry desk.");
      return;
    }
    window.location.reload();
  }

  return (
    <form className="owner-card" onSubmit={onSubmit}>
      <p className="eyebrow">Concierge desk</p>
      <h1>Casa Mareas inquiries</h1>
      <p className="prose">Enter the concierge access key to review direct booking leads.</p>
      {localPreview ? (
        <p className="prose" style={{ marginTop: "0.6rem" }}>
          Local preview key: <code>local-preview</code>
        </p>
      ) : null}
      <div className="field" style={{ marginTop: "1rem" }}>
        <label htmlFor="key">Access key</label>
        <input id="key" name="key" type="password" autoComplete="current-password" required />
      </div>
      {error ? <p className="form-error">{error}</p> : null}
      <button className="btn btn-navy" type="submit" disabled={sending} style={{ marginTop: "1rem" }}>
        {sending ? "Opening…" : "Open inquiry desk"}
      </button>
    </form>
  );
}
