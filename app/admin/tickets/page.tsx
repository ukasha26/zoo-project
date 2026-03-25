import { db } from "@/lib/db";

export default async function AdminTicketsPage({
  searchParams,
}: { searchParams: { status?: string; page?: string } }) {
  const page = parseInt(searchParams.page ?? "1");
  const limit = 20;
  const where = searchParams.status ? { status: searchParams.status } : {};

  const [tickets, total] = await Promise.all([
    db.ticket.findMany({
      where, orderBy: { purchasedAt: "desc" },
      skip: (page - 1) * limit, take: limit,
      include: { visitor: { select: { fullName: true, email: true } } },
    }),
    db.ticket.count({ where }),
  ]);

  const statusCounts = await db.ticket.groupBy({ by: ["status"], _count: true });

  return (
    <div style={{ padding: "3rem" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--lime)", letterSpacing: ".05em", marginBottom: ".25rem" }}>TICKETS</h1>
      <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: "2rem" }}>{total} total tickets</p>

      {/* Status filters */}
      <div style={{ display: "flex", gap: ".5rem", marginBottom: "2rem", flexWrap: "wrap" }}>
        <a href="/admin/tickets" style={{ padding: ".35rem .9rem", fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", border: `1px solid ${!searchParams.status ? "var(--lime)" : "rgba(109,255,109,0.2)"}`, color: !searchParams.status ? "var(--lime)" : "var(--muted)" }}>
          All ({total})
        </a>
        {statusCounts.map(s => (
          <a key={s.status} href={`/admin/tickets?status=${s.status}`} style={{ padding: ".35rem .9rem", fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", border: `1px solid ${searchParams.status === s.status ? "var(--lime)" : "rgba(109,255,109,0.15)"}`, color: searchParams.status === s.status ? "var(--lime)" : "var(--muted)" }}>
            {s.status} ({s._count})
          </a>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.1)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1fr", borderBottom: "1px solid rgba(109,255,109,0.1)" }}>
          {["Visitor", "Ticket Type", "Visit Date", "Zones", "Price", "Status"].map(h => (
            <div key={h} style={{ padding: ".7rem 1rem", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--lime)" }}>{h}</div>
          ))}
        </div>
        {tickets.map(t => (
          <div key={t.id} style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1fr", borderBottom: "1px solid rgba(109,255,109,0.05)" }}>
            <div style={{ padding: ".8rem 1rem" }}>
              <div style={{ fontSize: ".85rem", color: "var(--cream)" }}>{t.visitor?.fullName ?? "Guest"}</div>
              <div style={{ fontSize: ".7rem", color: "var(--muted)" }}>{t.visitor?.email ?? "—"}</div>
            </div>
            <div style={{ padding: ".8rem 1rem", fontSize: ".85rem", color: "var(--cream)", textTransform: "capitalize" }}>{t.ticketType}</div>
            <div style={{ padding: ".8rem 1rem", fontSize: ".8rem", color: "var(--muted)" }}>
              {new Date(t.visitDate).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "2-digit" })}
            </div>
            <div style={{ padding: ".8rem 1rem", fontSize: ".75rem", color: "var(--muted)" }}>{t.zonesAccess.join(", ")}</div>
            <div style={{ padding: ".8rem 1rem", fontFamily: "var(--font-display)", fontSize: "1rem", color: "var(--gold)" }}>Rs {Number(t.pricePkr).toLocaleString()}</div>
            <div style={{ padding: ".8rem 1rem" }}>
              <span style={{
                fontSize: ".65rem", letterSpacing: ".12em", textTransform: "uppercase", padding: ".2rem .6rem",
                background: t.status === "active" ? "rgba(109,255,109,0.1)" : t.status === "used" ? "rgba(100,100,255,0.1)" : "rgba(255,100,100,0.1)",
                color: t.status === "active" ? "var(--lime)" : t.status === "used" ? "#9090ff" : "#ff6b6b",
                border: `1px solid ${t.status === "active" ? "rgba(109,255,109,0.2)" : "rgba(255,100,100,0.2)"}`,
              }}>{t.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {total > limit && (
        <div style={{ display: "flex", gap: ".5rem", marginTop: "1.5rem", justifyContent: "flex-end" }}>
          {Array.from({ length: Math.ceil(total / limit) }, (_, i) => (
            <a key={i+1} href={`/admin/tickets?page=${i+1}${searchParams.status ? `&status=${searchParams.status}` : ""}`}
              style={{ padding: ".35rem .75rem", border: `1px solid ${page === i+1 ? "var(--lime)" : "rgba(109,255,109,0.2)"}`, color: page === i+1 ? "var(--lime)" : "var(--muted)", fontSize: ".8rem" }}>
              {i+1}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
