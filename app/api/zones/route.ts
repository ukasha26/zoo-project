import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const zones = await db.zone.findMany({ orderBy: { code: "asc" } });
  return NextResponse.json({ data: zones });
}
