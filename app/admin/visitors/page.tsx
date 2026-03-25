import { db } from "@/lib/db";

export default async function AdminVisitorsPage({ searchParams }: { searchParams: { page?: string } }) {
  const page = parseInt(searchParams.page ?? "1");
  const limit = 20;

  const [visitors, total] = await Promise.all([
    db.visitor.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit, take: limit,
      include: {
        scanCard: { select: { cardNumber: true, balancePkr: true, membershipType: true } },
        _count: { select: { tickets: true } },
      },
    }),
    db.visitor.count(),
  ]);

  return (
    <div style={{ padding: "3rem" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--lime)", letterSpacing: ".05em", marginBottom: ".25rem" }}>VISITORS</h1>
      <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: "2rem" }}>{total} registered accounts</p>

      <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.1)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr .8fr", borderBottom: "1px solid rgba(109,255,109,0.1)" }}>
          {["Visitor", "Email", "Scan-Card", "Balance", "Tickets"].map(h => (
            <div key={h} style={{ padding: ".7rem 1rem", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--lime)" }}>{h}</div>
          ))}
        </div>
        {visitors.map(v => (
          <div key={v.id} style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr .8fr", borderBottom: "1px solid rgba(109,255,109,0.05)" }}>
            <div style={{ padding: ".8rem 1rem" }}>
              <div style={{ fontSize: ".88rem", color: "var(--cream)" }}>{v.fullName}</div>
              <div style={{ fontSize: ".7rem", color: "var(--muted)" }}>
                {v.role !== "visitor" && <span style={{ color: "var(--gold)", marginRight: ".4rem" }}>[{v.role}]</span>}
                Joined {new Date(v.createdAt).toLocaleDateString()}
              </div>
            </div>
            <div style={{ padding: ".8rem 1rem", fontSize: ".8rem", color: "var(--muted)" }}>{v.email}</div>
            <div style={{ padding: ".8rem 1rem" }}>
              <div style={{ fontSize: ".75rem", color: "var(--lime)", letterSpacing: ".08em" }}>{v.scanCard?.cardNumber ?? "—"}</div>
              {v.scanCard?.membershipType && (
                <div style={{ fontSize: ".65rem", color: "var(--muted)", textTransform: "capitalize" }}>{v.scanCard.membershipType}</div>
              )}
            </div>
            <div style={{ padding: ".8rem 1rem", fontFamily: "var(--font-display)", fontSize: "1rem", color: "var(--gold)" }}>
              Rs {Number(v.scanCard?.balancePkr ?? 0).toLocaleString()}
            </div>
            <div style={{ padding: ".8rem 1rem", fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--cream)" }}>
              {v._count.tickets}
            </div>
          </div>
        ))}
      </div>

      {total > limit && (
        <div style={{ display: "flex", gap: ".5rem", marginTop: "1.5rem", justifyContent: "flex-end" }}>
          {Array.from({ length: Math.ceil(total / limit) }, (_, i) => (
            <a key={i+1} href={`/admin/visitors?page=${i+1}`}
              style={{ padding: ".35rem .75rem", border: `1px solid ${page === i+1 ? "var(--lime)" : "rgba(109,255,109,0.2)"}`, color: page === i+1 ? "var(--lime)" : "var(--muted)", fontSize: ".8rem" }}>
              {i+1}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
