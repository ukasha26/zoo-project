import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/animals/[id]
export async function GET(
  req: NextRequest, 
  context: { params: Promise<{ id: string }> } // Params ko Promise define karein
) {
  const animal = await db.animal.findUnique({
    where: { id: params.id },
    include: { zone: true },
  });

  if (!animal) {
    return NextResponse.json({ error: "Animal not found" }, { status: 404 });
  }

  return NextResponse.json({ data: animal });
}

// PATCH /api/animals/[id] — update (staff or admin)
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;
  if (!session || !["admin", "staff"].includes(role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  const updated = await db.animal.update({
    where: { id: params.id },
    data: {
      ...body,
      updatedAt: new Date(),
    },
    include: { zone: true },
  });

  return NextResponse.json({ data: updated });
}

// DELETE /api/animals/[id] — admin only
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await db.animal.delete({ where: { id: params.id } });
  return NextResponse.json({ message: "Animal deleted successfully" });
}
