import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/animals — list all animals (with optional filters)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const zone = searchParams.get("zone");
  const status = searchParams.get("status");
  const featured = searchParams.get("featured");
  const page = parseInt(searchParams.get("page") ?? "1");
  const limit = parseInt(searchParams.get("limit") ?? "20");

  const where: any = {};
  if (zone) where.zone = { code: zone.toUpperCase() };
  if (status) where.conservationStatus = status.toUpperCase();
  if (featured === "true") where.isFeatured = true;

  const [animals, total] = await Promise.all([
    db.animal.findMany({
      where,
      include: { zone: { select: { code: true, name: true } } },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { name: "asc" },
    }),
    db.animal.count({ where }),
  ]);

  return NextResponse.json({
    data: animals,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
  });
}

// POST /api/animals — create new animal (admin only)
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { name, scientificName, speciesClass, conservationStatus, zoneId,
          habitatDesc, diet, lifespanYears, weightKg, originRegion,
          dietSchedule, isFeatured, colorMorph, media } = body;

  if (!name) {
    return NextResponse.json({ error: "Animal name is required" }, { status: 400 });
  }

  const animal = await db.animal.create({
    data: {
      name, scientificName, speciesClass, conservationStatus, zoneId,
      habitatDesc, diet, lifespanYears: lifespanYears ? parseInt(lifespanYears) : null,
      weightKg, originRegion, dietSchedule, isFeatured: isFeatured ?? false,
      colorMorph: colorMorph ?? false, media,
    },
    include: { zone: true },
  });

  return NextResponse.json({ data: animal }, { status: 201 });
}
