import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readCmsStore, updateEnquiryStatus } from "@/lib/cms-store";
import { enquiryStatusSchema } from "@/lib/validation";

function escapeCsvCell(value: string): string {
  const safeValue = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safeValue.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = await readCmsStore();
  const format = request.nextUrl.searchParams.get("format");

  if (format === "csv") {
    const header = [
      "ID",
      "Created At",
      "Status",
      "Enquiry Type",
      "Name",
      "Email",
      "Phone",
      "Organisation",
      "Source Page",
      "Message",
    ];
    const rows = store.enquiries.map((item) =>
      [
        item.id,
        item.createdAt,
        item.status,
        item.enquiryType,
        item.name,
        item.email,
        item.phone,
        item.organisation ?? "",
        item.sourcePage ?? "",
        item.message,
      ]
        .map((cell) => escapeCsvCell(String(cell)))
        .join(",")
    );

    const csv = [header.join(","), ...rows].join("\r\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="helping-hands-enquiries-${new Date()
          .toISOString()
          .slice(0, 10)}.csv"`,
      },
    });
  }

  return NextResponse.json({ ok: true, enquiries: store.enquiries });
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = enquiryStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid enquiry update fields." }, { status: 400 });
  }

  const updated = await updateEnquiryStatus(parsed.data.id, parsed.data.status);
  if (!updated) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, enquiry: updated });
}
