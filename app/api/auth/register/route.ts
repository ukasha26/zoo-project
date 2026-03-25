import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

function generateCardNumber(): string {
  const prefix = "AZP";
  const random = Math.floor(Math.random() * 9999999).toString().padStart(7, "0");
  return `${prefix}-${random}`;
}

// POST /api/auth/register
export async function POST(req: NextRequest) {
  const { fullName, email, phone, password } = await req.json();

  if (!fullName || !email || !password) {
    return NextResponse.json(
      { error: "Name, email and password are required" },
      { status: 400 }
    );
  }

  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters" },
      { status: 400 }
    );
  }

  const existing = await db.visitor.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "An account with this email already exists" },
      { status: 409 }
    );
  }

  const passwordHash = await bcrypt.hash(password, 12);

  // Create scan card automatically on registration
  const scanCard = await db.scanCard.create({
    data: {
      cardNumber: generateCardNumber(),
      balancePkr: 0,
      isActive: true,
    },
  });

  const visitor = await db.visitor.create({
    data: {
      fullName,
      email,
      phone,
      passwordHash,
      scanCardId: scanCard.id,
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      createdAt: true,
      scanCard: {
        select: { cardNumber: true, balancePkr: true },
      },
    },
  });

  return NextResponse.json(
    { message: "Account created successfully", data: visitor },
    { status: 201 }
  );
}
