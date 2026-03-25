import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// GET /api/scan-card — get my card details
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const scanCardId = (session.user as any).scanCardId;
  if (!scanCardId) {
    return NextResponse.json({ error: "No scan card linked to this account" }, { status: 404 });
  }

  const card = await db.scanCard.findUnique({
    where: { id: scanCardId },
    include: {
      transactions: {
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  return NextResponse.json({ data: card });
}

// POST /api/scan-card/topup — top up balance
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { amount, paymentMethod } = await req.json();
  const scanCardId = (session.user as any).scanCardId;

  if (!amount || amount < 100) {
    return NextResponse.json(
      { error: "Minimum top-up amount is Rs 100" },
      { status: 400 }
    );
  }

  if (!scanCardId) {
    return NextResponse.json({ error: "No scan card found" }, { status: 404 });
  }

  const [updatedCard, transaction] = await db.$transaction([
    db.scanCard.update({
      where: { id: scanCardId },
      data: { balancePkr: { increment: amount } },
    }),
    db.transaction.create({
      data: {
        scanCardId,
        amountPkr: amount,
        transactionType: "topup",
        description: `Top-up via ${paymentMethod ?? "card"}`,
        paymentMethod: paymentMethod ?? "card",
      },
    }),
  ]);

  return NextResponse.json({
    message: `Rs ${amount} added successfully`,
    data: {
      newBalance: updatedCard.balancePkr,
      transactionId: transaction.id,
    },
  });
}
