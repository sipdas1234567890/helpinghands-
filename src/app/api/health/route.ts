import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "helping-hands-web",
    timestamp: new Date().toISOString(),
  });
}
