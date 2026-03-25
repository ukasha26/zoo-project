import { NextRequest, NextResponse } from "next/server";
import { getChatResponse, ChatMessage } from "@/lib/openai";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// POST /api/ai/chat
export async function POST(req: NextRequest) {
  const { messages, sessionId } = await req.json();

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: "Messages are required" }, { status: 400 });
  }

  // Keep only last 10 messages to stay within token limits
  const trimmed: ChatMessage[] = messages.slice(-10).map((m: any) => ({
    role: m.role,
    content: m.content,
  }));

  const reply = await getChatResponse(trimmed);

  // Save conversation if visitor is logged in
  const session = await getServerSession(authOptions);
  const visitorId = (session?.user as any)?.id ?? null;

  if (sessionId) {
    const existing = await db.aiConversation.findFirst({
      where: { sessionId },
    });

    const allMessages = [...messages, { role: "assistant", content: reply }];

    if (existing) {
      await db.aiConversation.update({
        where: { id: existing.id },
        data: { messages: allMessages, updatedAt: new Date() },
      });
    } else {
      await db.aiConversation.create({
        data: {
          visitorId,
          sessionId,
          messages: allMessages,
        },
      });
    }
  }

  return NextResponse.json({ reply });
}
