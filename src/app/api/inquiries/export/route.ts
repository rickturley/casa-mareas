import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { isOwnerRequest } from "@/lib/owner-auth";

type ExportRow = {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  tags: string;
  source: string;
  assigned_agent: string;
  notes_background: string;
  created_at: string | Date;
};

function csvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!(await isOwnerRequest())) {
    return NextResponse.json(
      { ok: false, error: "Concierge access required." },
      { status: 401, headers: { "cache-control": "private, no-store" } },
    );
  }

  const rows = await sql<ExportRow>(
    `select first_name, last_name, email, phone, tags, source, assigned_agent, notes_background, created_at
     from inquiries
     order by created_at desc
     limit 1000`,
  );

  const header = [
    "First Name",
    "Last Name",
    "Email",
    "Phone",
    "Tags",
    "Source",
    "Assigned Agent",
    "Notes/Background",
  ];
  const lines = [
    header.map(csvCell).join(","),
    ...rows.map((row) =>
      [
        row.first_name,
        row.last_name,
        row.email,
        row.phone,
        row.tags,
        row.source,
        row.assigned_agent,
        row.notes_background,
      ]
        .map((value) => csvCell(String(value ?? "")))
        .join(","),
    ),
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="casa-mareas-inquiries.csv"',
      "cache-control": "private, no-store",
    },
  });
}
