"use client";

export function OwnerSignOut() {
  return (
    <button
      className="btn btn-navy"
      type="button"
      onClick={async () => {
        await fetch("/api/owner/session", { method: "DELETE" });
        window.location.reload();
      }}
    >
      Sign out
    </button>
  );
}
