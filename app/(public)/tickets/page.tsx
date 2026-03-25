"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const TICKETS = [
  {
    id: "day", type: "Day Visitor", price: 800, unit: "/person",
    popular: false, color: "rgba(109,255,109,0.1)",
    perks: ["Full zoo access (all 6 zones)", "AI Chatbot access", "1 Safari ride included", "Digital map on Scan-Card", "Food court access"],
  },
  {
    id: "family", type: "Family Bundle", price: 2500, unit: "/family (up to 5)",
    popular: true, color: "rgba(201,168,76,0.1)",
    perks: ["Up to 5 members (2 adults + 3 kids)", "Priority safari boarding", "Marine tunnel night tour", "Scan-Card with Rs 500 credit", "Conservation Lab access", "Souvenir discount 20%"],
  },
  {
    id: "annual", type: "Annual Member", price: 8000, unit: "/year",
    popular: false, color: "rgba(109,255,109,0.05)",
    perks: ["Unlimited visits, all zones", "Behind-the-scenes tour monthly", "Adopt-an-Animal certificate", "Exclusive member events", "Rs 2,000 annual dining credit", "Free parking"],
  },
];

export default function TicketsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [visitDate, setVisitDate] = useState("");
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<any>(null);
  const [error, setError] = useState("");

  const ticket = TICKETS.find((t) => t.id === selected);
  const total = ticket ? ticket.price * qty : 0;

  async function handlePurchase() {
    if (!session) { router.push("/login"); return; }
    if (!selected || !visitDate) { setError("Please select a ticket type and visit date."); return; }
    setLoading(true); setError("");
    const res = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticketType: selected, visitDate, quantity: qty }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) setSuccess(data.data);
    else setError(data.error ?? "Purchase failed. Please try again.");
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--deep)" }}>
      {/* Header */}
      <div style={{ padding: "5rem 4rem 3rem", background: "var(--black)", borderBottom: "1px solid rgba(109,255,109,0.08)" }}>
        <div className="section-tag">Scan-Card Ticketing</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem,8vw,7rem)", color: "var(--cream)", lineHeight: 0.9 }}>
          BOOK YOUR <span style={{ color: "var(--lime)" }}>VISIT</span>
        </h1>
        <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "var(--muted)", marginTop: "1rem" }}>
          NFC-enabled Scan-Cards — seamless entry and cashless payments throughout the zoo.
        </p>
      </div>

      {success ? (
        // Success State
        <div style={{ padding: "5rem 4rem", textAlign: "center" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>✅</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "3rem", color: "var(--lime)", marginBottom: "1rem" }}>BOOKING CONFIRMED!</h2>
          <p style={{ color: "var(--muted)", marginBottom: "0.5rem" }}>Visit Date: <strong style={{ color: "var(--cream)" }}>{new Date(success.visitDate).toLocaleDateString("en-PK", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</strong></p>
          <p style={{ color: "var(--muted)", marginBottom: "0.5rem" }}>Total Paid: <strong style={{ color: "var(--gold)" }}>Rs {success.totalPaid.toLocaleString()}</strong></p>
          <p style={{ color: "var(--muted)", marginBottom: "2.5rem" }}>Zones: <strong style={{ color: "var(--cream)" }}>{success.zonesAccess.join(", ")}</strong></p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <Link href="/dashboard" className="btn-primary">View My Tickets</Link>
            <button onClick={() => setSuccess(null)} className="btn-ghost">Book Another</button>
          </div>
        </div>
      ) : (
        <div style={{ padding: "4rem", display: "grid", gridTemplateColumns: "1fr 380px", gap: "3rem", alignItems: "start" }}>
          {/* Ticket selection */}
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", letterSpacing: ".08em", color: "var(--muted)", marginBottom: "1.5rem" }}>SELECT TICKET TYPE</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
              {TICKETS.map((t) => (
                <div key={t.id}
                  onClick={() => setSelected(t.id)}
                  style={{
                    background: selected === t.id ? "var(--green)" : "var(--forest)",
                    border: `1px solid ${selected === t.id ? "var(--lime)" : t.popular ? "var(--gold)" : "rgba(109,255,109,0.1)"}`,
                    padding: "1.8rem 2rem", cursor: "pointer", position: "relative",
                    transition: "all 0.2s",
                  }}>
                  {t.popular && (
                    <span style={{ position: "absolute", top: -1, right: 20, background: "var(--gold)", color: "var(--black)", fontSize: ".6rem", letterSpacing: ".2em", textTransform: "uppercase", padding: ".2rem .8rem" }}>
                      Most Popular
                    </span>
                  )}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--cream)", letterSpacing: ".05em" }}>{t.type}</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem", marginTop: ".8rem" }}>
                        {t.perks.map((p) => (
                          <span key={p} style={{ fontSize: ".7rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: ".3rem" }}>
                            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--lime)", display: "block" }} />{p}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0, marginLeft: "2rem" }}>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: selected === t.id ? "var(--lime)" : "var(--cream)", lineHeight: 1 }}>Rs {t.price.toLocaleString()}</div>
                      <div style={{ fontSize: ".7rem", color: "var(--muted)" }}>{t.unit}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking panel */}
          <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.15)", padding: "2rem", position: "sticky", top: "calc(var(--nav-h) + 1rem)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: "var(--lime)", marginBottom: "1.5rem", letterSpacing: ".08em" }}>BOOKING DETAILS</h3>

            <label className="label">Visit Date</label>
            <input type="date" value={visitDate} onChange={(e) => setVisitDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="input" style={{ marginBottom: "1.2rem" }} />

            {selected === "day" && (
              <>
                <label className="label">Number of Visitors</label>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.2rem" }}>
                  <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 36, height: 36, background: "rgba(109,255,109,0.1)", border: "1px solid rgba(109,255,109,0.2)", color: "var(--lime)", fontSize: "1.2rem" }}>−</button>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", color: "var(--cream)", minWidth: 30, textAlign: "center" }}>{qty}</span>
                  <button onClick={() => setQty(Math.min(20, qty + 1))} style={{ width: 36, height: 36, background: "rgba(109,255,109,0.1)", border: "1px solid rgba(109,255,109,0.2)", color: "var(--lime)", fontSize: "1.2rem" }}>+</button>
                </div>
              </>
            )}

            <div style={{ borderTop: "1px solid rgba(109,255,109,0.08)", paddingTop: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".5rem" }}>
                <span style={{ color: "var(--muted)", fontSize: ".85rem" }}>{ticket?.type ?? "No ticket selected"}</span>
                <span style={{ color: "var(--cream)", fontSize: ".85rem" }}>Rs {ticket ? (ticket.price * qty).toLocaleString() : "—"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", paddingTop: ".8rem", borderTop: "1px solid rgba(109,255,109,0.08)" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: "var(--lime)", letterSpacing: ".05em" }}>TOTAL</span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", color: "var(--gold)", letterSpacing: ".05em" }}>Rs {total.toLocaleString()}</span>
              </div>
            </div>

            {error && <p style={{ color: "#ff6b6b", fontSize: ".8rem", marginBottom: "1rem" }}>{error}</p>}

            {session ? (
              <button onClick={handlePurchase} disabled={loading || !selected}
                className="btn-primary" style={{ width: "100%", textAlign: "center", opacity: !selected ? 0.5 : 1 }}>
                {loading ? "Processing..." : "Confirm Purchase"}
              </button>
            ) : (
              <Link href="/login" className="btn-primary" style={{ display: "block", textAlign: "center" }}>
                Login to Purchase
              </Link>
            )}
            <p style={{ fontSize: ".7rem", color: "var(--muted)", textAlign: "center", marginTop: "1rem" }}>
              Secure payment · Instant Scan-Card activation
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
