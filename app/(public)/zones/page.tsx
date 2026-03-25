import { db } from "@/lib/db";
import Link from "next/link";

const ZONE_META: Record<string, { accent: string; icon: string; hours: string }> = {
  A: { accent: "#378add", icon: "🌊", hours: "9:00 AM – 7:00 PM" },
  B: { accent: "#c9a84c", icon: "🦁", hours: "9:00 AM – 6:30 PM" },
  C: { accent: "#9b7fdb", icon: "🐆", hours: "9:00 AM – 6:00 PM" },
  D: { accent: "#ff6b6b", icon: "🦎", hours: "9:00 AM – 6:00 PM" },
  E: { accent: "#6dff6d", icon: "🌙", hours: "2:00 PM – 9:00 PM" },
  F: { accent: "#3adb75", icon: "🐊", hours: "9:00 AM – 6:00 PM" },
};

async function getZonesWithCount() {
  const zones = await db.zone.findMany({ orderBy: { code: "asc" } });
  const counts = await db.animal.groupBy({ by: ["zoneId"], _count: true });
  const countMap = Object.fromEntries(counts.map((c) => [c.zoneId, c._count]));
  return zones.map((z) => ({ ...z, animalCount: countMap[z.id] ?? 0 }));
}

export default async function ZonesPage() {
  const zones = await getZonesWithCount();
  return (
    <div style={{ minHeight: "100vh", background: "var(--deep)" }}>
      <div style={{ padding: "5rem 4rem 3rem", background: "var(--black)", borderBottom: "1px solid rgba(109,255,109,0.08)" }}>
        <div className="section-tag">Navigation</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem,8vw,7rem)", color: "var(--cream)", lineHeight: 0.9 }}>
          EXPLORE THE <span style={{ color: "var(--lime)" }}>ZONES</span>
        </h1>
        <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "var(--muted)", marginTop: "1rem", fontSize: "1.1rem" }}>
          AeroZoo is divided into 6 distinct zones. Each is a world unto itself.
        </p>
      </div>
      <div style={{ padding: "4rem", display: "flex", flexDirection: "column", gap: "1px" }}>
        {zones.map((zone) => {
          const meta = ZONE_META[zone.code] ?? { accent: "var(--lime)", icon: "🐾", hours: "9:00 AM – 7:00 PM" };
          return (
            <div key={zone.id} className="zone-card" style={{ background: "var(--forest)", border: `1px solid ${meta.accent}22`, padding: "2rem", position: "relative", overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5rem" }}>
                <div style={{ width: 52, height: 52, border: `1px solid ${meta.accent}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
                  {meta.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: ".5rem" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", color: meta.accent, letterSpacing: ".1em" }}>ZONE {zone.code}</span>
                    <span style={{ fontSize: ".65rem", color: meta.accent, background: `${meta.accent}15`, padding: ".15rem .6rem", border: `1px solid ${meta.accent}30` }}>{zone.animalCount} species</span>
                    <span style={{ fontSize: ".65rem", color: zone.isOpen ? "#6dff6d" : "#ff6b6b" }}>{zone.isOpen ? "● Open" : "● Closed"}</span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", color: "var(--cream)", letterSpacing: ".04em", marginBottom: ".5rem" }}>{zone.name}</h3>
                  {zone.description && <p style={{ fontSize: ".85rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: ".8rem" }}>{zone.description}</p>}
                  <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>🕐 {meta.hours}{zone.capacity ? ` · 👥 Max ${zone.capacity.toLocaleString()}` : ""}</div>
                </div>
              </div>
              <div style={{ marginTop: "1.2rem", paddingTop: "1.2rem", borderTop: `1px solid ${meta.accent}15` }}>
                <Link href={`/animals?zone=${zone.code}`} className="btn-lime-ghost" style={{ fontSize: ".7rem", padding: ".4rem 1rem" }}>View Animals →</Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
