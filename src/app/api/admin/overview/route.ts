import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readCmsStore } from "@/lib/cms-store";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = await readCmsStore();
  return NextResponse.json({
    ok: true,
    username: session.username,
    data: store,
  });
}
