import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteMilestone, upsertMilestone } from "@/lib/cms-store";
import { milestoneUpsertSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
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

  const parsed = milestoneUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid milestone data." }, { status: 400 });
  }

  const saved = await upsertMilestone({
    ...parsed.data,
    id: parsed.data.id || `ms-${parsed.data.year}-${Date.now().toString(36)}`,
  });

  return NextResponse.json({ ok: true, milestone: saved });
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Milestone id is required." }, { status: 400 });
  }

  const removed = await deleteMilestone(id);
  if (!removed) {
    return NextResponse.json({ error: "Milestone not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
