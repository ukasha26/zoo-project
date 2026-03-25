"use client";
import { useState, useRef, useEffect } from "react";

type Message = { role: "user" | "assistant"; content: string };

const INITIAL: Message = {
  role: "assistant",
  content: "Welcome to AeroZoo Pakistan! 🌿 I can help you navigate the sanctuary, learn about our residents, or book your visit. What would you like to explore?",
};

export function AIChatWidget() {
  const [messages, setMessages] = useState<Message[]>([INITIAL]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef(`az-${Date.now()}`);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].filter((m) => m.role !== "assistant" || messages.indexOf(m) > 0),
          sessionId: sessionId.current,
        }),
      });

      const text2 = await res.text();
      if (!text2) throw new Error("Empty response");
      const data = JSON.parse(text2);
      setLoading(false);
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply ?? "Sorry, I couldn't process that." }]);
    } catch (err) {
      setLoading(false);
      setMessages((prev) => [...prev, { role: "assistant", content: "⚠️ AI Guide unavailable. Please add your OpenAI API key in the .env file." }]);
    }
  }

  return (
    <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.12)" }}>
      <div style={{ padding: "1rem 1.5rem", borderBottom: "1px solid rgba(109,255,109,0.08)", display: "flex", alignItems: "center", gap: ".8rem" }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--lime)", display: "block" }} />
        <div>
          <div style={{ fontSize: ".75rem", letterSpacing: ".15em", textTransform: "uppercase", color: "var(--lime)" }}>AeroZoo AI Guide</div>
          <div style={{ fontSize: ".65rem", color: "var(--muted)" }}>Online — Trained on 100+ species</div>
        </div>
      </div>

      <div style={{ height: 280, overflowY: "auto", padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: ".8rem" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "82%", padding: ".7rem 1rem",
              background: m.role === "user" ? "rgba(201,168,76,0.1)" : "var(--green)",
              borderLeft: m.role === "assistant" ? "2px solid var(--lime)" : "none",
              borderRight: m.role === "user" ? "2px solid var(--gold)" : "none",
              fontSize: ".85rem", lineHeight: 1.6, color: "var(--cream)",
            }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex" }}>
            <div style={{ background: "var(--green)", borderLeft: "2px solid var(--lime)", padding: ".7rem 1rem", fontSize: ".85rem", color: "var(--muted)", fontStyle: "italic" }}>
              Thinking...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid rgba(109,255,109,0.08)", display: "flex", gap: ".5rem" }}>
        <input
          className="input"
          style={{ flex: 1, padding: ".6rem 1rem" }}
          placeholder="Ask about animals, feeding times, zones..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          style={{ background: "var(--lime)", border: "none", color: "var(--black)", padding: ".6rem 1.2rem", fontWeight: 600, cursor: "pointer", fontSize: "1rem" }}>
          →
        </button>
      </div>
    </div>
  );
}
