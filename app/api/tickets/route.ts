import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const TICKET_PRICES: Record<string, { price: number; zones: string[]; label: string }> = {
  day: {
    price: 800,
    zones: ["A", "B", "C", "D", "E", "F"],
    label: "Day Pass",
  },
  family: {
    price: 2500,
    zones: ["A", "B", "C", "D", "E", "F"],
    label: "Family Bundle",
  },
  annual: {
    price: 8000,
    zones: ["A", "B", "C", "D", "E", "F"],
    label: "Annual Membership",
  },
};

// POST /api/tickets/purchase
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Please login to purchase tickets" }, { status: 401 });
  }

  const visitorId = (session.user as any).id;
  const { ticketType, visitDate, quantity = 1, paymentMethod = "card" } = await req.json();

  const config = TICKET_PRICES[ticketType];
  if (!config) {
    return NextResponse.json(
      { error: "Invalid ticket type. Choose: day, family, or annual" },
      { status: 400 }
    );
  }

  if (!visitDate) {
    return NextResponse.json({ error: "Visit date is required" }, { status: 400 });
  }

  const visitor = await db.visitor.findUnique({
    where: { id: visitorId },
    include: { scanCard: true },
  });

  if (!visitor) {
    return NextResponse.json({ error: "Visitor not found" }, { status: 404 });
  }

  const totalPrice = config.price * quantity;

  // Create ticket(s)
  const ticketData = Array.from({ length: quantity }, () => ({
    visitorId,
    scanCardId: visitor.scanCardId,
    ticketType,
    pricePkr: config.price,
    visitDate: new Date(visitDate),
    status: "active",
    zonesAccess: config.zones,
  }));

  const tickets = await db.$transaction(
    ticketData.map((t) => db.ticket.create({ data: t }))
  );

  // Log transaction
  if (visitor.scanCardId) {
    await db.transaction.create({
      data: {
        scanCardId: visitor.scanCardId,
        amountPkr: totalPrice,
        transactionType: "purchase",
        description: `${quantity}x ${config.label} — ${visitDate}`,
        paymentMethod,
        referenceId: tickets[0].id,
      },
    });
  }

  return NextResponse.json({
    message: "Tickets purchased successfully",
    data: {
      tickets,
      totalPaid: totalPrice,
      visitDate,
      zonesAccess: config.zones,
    },
  }, { status: 201 });
}

// GET /api/tickets — my tickets
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const visitorId = (session.user as any).id;

  const tickets = await db.ticket.findMany({
    where: { visitorId },
    orderBy: { purchasedAt: "desc" },
  });

  return NextResponse.json({ data: tickets });
}
