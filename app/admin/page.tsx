import { db } from "@/lib/db";
import Link from "next/link";

async function getStats() {
  const [animals, visitors, tickets, zones] = await Promise.all([
    db.animal.count(),
    db.visitor.count(),
    db.ticket.count(),
    db.zone.count(),
  ]);
  const activeTickets = await db.ticket.count({ where: { status: "active" } });
  const revenue = await db.transaction.aggregate({
    _sum: { amountPkr: true },
    where: { transactionType: { in: ["purchase", "topup"] } },
  });
  const recentTickets = await db.ticket.findMany({
    take: 8,
    orderBy: { purchasedAt: "desc" },
    include: { visitor: { select: { fullName: true, email: true } } },
  });
  const recentVisitors = await db.visitor.findMany({
    take: 5, orderBy: { createdAt: "desc" },
    include: { scanCard: { select: { cardNumber: true, balancePkr: true } } },
  });
  return { animals, visitors, tickets, zones, activeTickets, revenue: Number(revenue._sum.amountPkr ?? 0), recentTickets, recentVisitors };
}

export default async function AdminPage() {
  const stats = await getStats();

  const metricCards = [
    { label: "Total Animals", value: stats.animals, color: "var(--lime)", icon: "🐾" },
    { label: "Registered Visitors", value: stats.visitors.toLocaleString(), color: "#378add", icon: "👥" },
    { label: "Tickets Sold", value: stats.tickets.toLocaleString(), color: "var(--gold)", icon: "🎟️" },
    { label: "Active Tickets", value: stats.activeTickets.toLocaleString(), color: "#6dff6d", icon: "✅" },
    { label: "Total Revenue (Rs)", value: stats.revenue.toLocaleString(), color: "var(--gold)", icon: "💰" },
    { label: "Open Zones", value: stats.zones, color: "#9b7fdb", icon: "🗺️" },
  ];

  return (
    <div style={{ padding: "3rem" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: "var(--lime)", marginBottom: ".25rem", letterSpacing: ".05em" }}>
        ADMIN DASHBOARD
      </h1>
      <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: "3rem" }}>AeroZoo Pakistan — Control Centre</p>

      {/* Metric cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "3rem" }}>
        {metricCards.map((m) => (
          <div key={m.label} style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.1)", padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)", marginBottom: ".5rem" }}>{m.label}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: m.color, letterSpacing: ".03em", lineHeight: 1 }}>{m.value}</div>
              </div>
              <span style={{ fontSize: "1.8rem", opacity: .6 }}>{m.icon}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        {/* Recent Tickets */}
        <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.1)", padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--cream)", letterSpacing: ".06em" }}>RECENT TICKETS</h2>
            <Link href="/admin/tickets" style={{ fontSize: ".7rem", color: "var(--lime)", letterSpacing: ".1em" }}>View all →</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {stats.recentTickets.map((t) => (
              <div key={t.id} style={{ padding: ".8rem 0", borderBottom: "1px solid rgba(109,255,109,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: ".85rem", color: "var(--cream)" }}>{t.visitor?.fullName ?? "Guest"}</div>
                  <div style={{ fontSize: ".7rem", color: "var(--muted)", textTransform: "capitalize" }}>{t.ticketType} · {new Date(t.visitDate).toLocaleDateString()}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "1rem", color: "var(--gold)" }}>Rs {Number(t.pricePkr).toLocaleString()}</div>
                  <div style={{ fontSize: ".65rem", color: t.status === "active" ? "var(--lime)" : "var(--muted)", textTransform: "uppercase" }}>{t.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Visitors */}
        <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.1)", padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--cream)", letterSpacing: ".06em" }}>NEW VISITORS</h2>
            <Link href="/admin/visitors" style={{ fontSize: ".7rem", color: "var(--lime)", letterSpacing: ".1em" }}>View all →</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {stats.recentVisitors.map((v) => (
              <div key={v.id} style={{ padding: ".8rem 0", borderBottom: "1px solid rgba(109,255,109,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: ".85rem", color: "var(--cream)" }}>{v.fullName}</div>
                  <div style={{ fontSize: ".7rem", color: "var(--muted)" }}>{v.email}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: ".65rem", color: "var(--lime)", letterSpacing: ".1em" }}>{v.scanCard?.cardNumber}</div>
                  <div style={{ fontSize: ".7rem", color: "var(--muted)" }}>Rs {Number(v.scanCard?.balancePkr ?? 0).toLocaleString()} bal.</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
        <Link href="/admin/animals" className="btn-lime-ghost">+ Add Animal</Link>
        <Link href="/admin/zones" className="btn-lime-ghost">Manage Zones</Link>
        <Link href="/admin/tickets" className="btn-lime-ghost">All Tickets</Link>
      </div>
    </div>
  );
}
