"use client";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ScanCard = {
  cardNumber: string;
  balancePkr: number;
  membershipType: string | null;
  isActive: boolean;
  transactions: Array<{
    id: string;
    amountPkr: number;
    transactionType: string;
    description: string;
    createdAt: string;
  }>;
};

type Ticket = {
  id: string;
  ticketType: string;
  pricePkr: number;
  visitDate: string;
  status: string;
  zonesAccess: string[];
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [card, setCard] = useState<ScanCard | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [topupAmount, setTopupAmount] = useState("");
  const [topping, setTopping] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      Promise.all([
        fetch("/api/scan-card").then((r) => r.json()),
        fetch("/api/tickets").then((r) => r.json()),
      ]).then(([cardData, ticketData]) => {
        setCard(cardData.data);
        setTickets(ticketData.data ?? []);
        setLoading(false);
      });
    }
  }, [status]);

 async function handleTopup() {
  const amount = parseInt(topupAmount);
  if (!amount || amount < 100) {
    setMessage("Minimum top-up is Rs 100");
    return;
  }
  setTopping(true);
  try {
    const res = await fetch("/api/scan-card", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, paymentMethod: "card" }),
    });
    const text = await res.text();
    if (!text) throw new Error("Empty response");
    const data = JSON.parse(text);
    setMessage(data.message ?? data.error);
    if (res.ok && card) {
      setCard({ ...card, balancePkr: Number(data.data.newBalance) });
    }
    setTopping(false);
    setTopupAmount("");
    } catch (err) {
    setMessage("Server error. Dobara try karein.");
    setTopping(false);
    setTopupAmount("");
  }
  }

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#080f08", display: "flex", alignItems: "center", justifyContent: "center", color: "#6dff6d", fontFamily: "DM Sans, sans-serif" }}>
      Loading your dashboard...
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#080f08", color: "#f0ede4", fontFamily: "DM Sans, sans-serif", padding: "6rem 4rem 4rem" }}>
      <h1 style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: "3.5rem", letterSpacing: ".05em", color: "#6dff6d", marginBottom: ".25rem" }}>
        Welcome back, {session?.user?.name?.split(" ")[0]}
      </h1>
      <p style={{ color: "#8a9a8a", marginBottom: "3rem" }}>Your AeroZoo visitor dashboard</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", maxWidth: "900px" }}>
        {/* Scan Card */}
        <div style={{ background: "#0a1a0a", border: "1px solid rgba(109,255,109,0.15)", padding: "2rem", gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p style={{ fontSize: ".65rem", letterSpacing: ".3em", textTransform: "uppercase", color: "#8a9a8a", marginBottom: ".5rem" }}>Scan-Card</p>
              <p style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: "1.3rem", letterSpacing: ".2em", color: "#6dff6d" }}>{card?.cardNumber}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: ".65rem", letterSpacing: ".3em", textTransform: "uppercase", color: "#8a9a8a" }}>Balance</p>
              <p style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: "2.5rem", color: "#c9a84c" }}>
                Rs {Number(card?.balancePkr ?? 0).toLocaleString()}
              </p>
            </div>
          </div>
          <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", alignItems: "center" }}>
            <input
              type="number"
              value={topupAmount}
              onChange={(e) => setTopupAmount(e.target.value)}
              placeholder="Amount (Rs)"
              style={{ background: "rgba(109,255,109,0.05)", border: "1px solid rgba(109,255,109,0.2)", color: "#f0ede4", padding: ".6rem 1rem", fontFamily: "DM Sans, sans-serif", outline: "none", width: "160px" }}
            />
            <button
              onClick={handleTopup}
              disabled={topping}
              style={{ background: "#6dff6d", color: "#03080d", border: "none", padding: ".6rem 1.5rem", fontWeight: 600, cursor: "pointer", fontFamily: "DM Sans, sans-serif", letterSpacing: ".1em", textTransform: "uppercase", fontSize: ".8rem" }}
            >
              {topping ? "Processing..." : "Top Up"}
            </button>
            {message && <span style={{ fontSize: ".85rem", color: "#6dff6d" }}>{message}</span>}
          </div>
        </div>

        {/* My Tickets */}
        <div style={{ background: "#0a1a0a", border: "1px solid rgba(109,255,109,0.15)", padding: "2rem" }}>
          <p style={{ fontSize: ".65rem", letterSpacing: ".3em", textTransform: "uppercase", color: "#8a9a8a", marginBottom: "1.5rem" }}>My Tickets</p>
          {tickets.length === 0 ? (
            <p style={{ color: "#8a9a8a", fontSize: ".9rem" }}>No tickets yet. <a href="/tickets" style={{ color: "#6dff6d" }}>Book your visit →</a></p>
          ) : (
            tickets.slice(0, 5).map((t) => (
              <div key={t.id} style={{ borderBottom: "1px solid rgba(109,255,109,0.07)", paddingBottom: "1rem", marginBottom: "1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ textTransform: "capitalize", fontSize: ".9rem" }}>{t.ticketType} Pass</span>
                  <span style={{ color: t.status === "active" ? "#6dff6d" : "#8a9a8a", fontSize: ".75rem", textTransform: "uppercase" }}>{t.status}</span>
                </div>
                <p style={{ color: "#8a9a8a", fontSize: ".8rem", marginTop: ".3rem" }}>
                  {new Date(t.visitDate).toLocaleDateString("en-PK", { weekday: "short", year: "numeric", month: "short", day: "numeric" })} · Zones: {t.zonesAccess.join(", ")}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Transaction History */}
        <div style={{ background: "#0a1a0a", border: "1px solid rgba(109,255,109,0.15)", padding: "2rem" }}>
          <p style={{ fontSize: ".65rem", letterSpacing: ".3em", textTransform: "uppercase", color: "#8a9a8a", marginBottom: "1.5rem" }}>Recent Transactions</p>
          {!card?.transactions?.length ? (
            <p style={{ color: "#8a9a8a", fontSize: ".9rem" }}>No transactions yet.</p>
          ) : (
            card.transactions.slice(0, 5).map((t) => (
              <div key={t.id} style={{ borderBottom: "1px solid rgba(109,255,109,0.07)", paddingBottom: "1rem", marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontSize: ".85rem" }}>{t.description}</p>
                  <p style={{ color: "#8a9a8a", fontSize: ".75rem", marginTop: ".2rem" }}>
                    {new Date(t.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span style={{ color: t.transactionType === "topup" ? "#6dff6d" : "#c9a84c", fontFamily: "Bebas Neue, sans-serif", fontSize: "1.1rem" }}>
                  {t.transactionType === "topup" ? "+" : "-"}Rs {Number(t.amountPkr).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
