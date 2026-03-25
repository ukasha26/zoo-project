"use client";
import { useEffect, useState } from "react";

type Zone = { id: string; code: string; name: string; description?: string; capacity?: number; isOpen: boolean; };

export default function AdminZonesPage() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchZones() {
    const res = await fetch("/api/animals?limit=1"); // just to confirm API works
    // For zones, we'll fetch from a zones endpoint
    const res2 = await fetch("/api/zones");
    if (res2.ok) { const d = await res2.json(); setZones(d.data ?? []); }
    setLoading(false);
  }

  async function toggleZone(id: string, isOpen: boolean) {
    await fetch(`/api/zones/${id}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isOpen: !isOpen }),
    });
    fetchZones();
  }

  useEffect(() => { fetchZones(); }, []);

  const ZONE_ICONS: Record<string, string> = { A:"🌊", B:"🦁", C:"🐆", D:"🌿", E:"🌙", F:"🐊" };

  return (
    <div style={{ padding: "3rem" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--lime)", letterSpacing: ".05em", marginBottom: ".25rem" }}>ZONES</h1>
      <p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: "2rem" }}>Manage zone status, capacity, and details</p>

      {loading ? (
        <p style={{ color: "var(--muted)" }}>Loading...</p>
      ) : zones.length === 0 ? (
        <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.1)", padding: "3rem", textAlign: "center" }}>
          <p style={{ color: "var(--muted)", marginBottom: "1rem" }}>Zones are seeded via database seed. Run <code style={{ background: "rgba(109,255,109,0.08)", padding: ".2rem .5rem", color: "var(--lime)" }}>npm run db:seed</code> to populate zones.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {zones.map(zone => (
            <div key={zone.id} style={{ background: "var(--forest)", border: `1px solid ${zone.isOpen ? "rgba(109,255,109,0.15)" : "rgba(255,100,100,0.15)"}`, padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                  <span style={{ fontSize: "2rem" }}>{ZONE_ICONS[zone.code] ?? "🐾"}</span>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", color: "var(--cream)", letterSpacing: ".05em" }}>Zone {zone.code}</div>
                    <div style={{ fontSize: ".85rem", color: "var(--muted)" }}>{zone.name}</div>
                  </div>
                </div>
                <button onClick={() => toggleZone(zone.id, zone.isOpen)} style={{
                  background: zone.isOpen ? "rgba(255,100,100,0.1)" : "rgba(109,255,109,0.1)",
                  border: `1px solid ${zone.isOpen ? "rgba(255,100,100,0.3)" : "rgba(109,255,109,0.3)"}`,
                  color: zone.isOpen ? "#ff6b6b" : "var(--lime)",
                  padding: ".4rem 1rem", fontSize: ".7rem", letterSpacing: ".1em", textTransform: "uppercase", cursor: "pointer",
                }}>
                  {zone.isOpen ? "Close Zone" : "Open Zone"}
                </button>
              </div>
              {zone.description && <p style={{ fontSize: ".8rem", color: "var(--muted)", marginBottom: "1rem" }}>{zone.description}</p>}
              <div style={{ display: "flex", gap: "2rem", fontSize: ".75rem" }}>
                <span style={{ color: zone.isOpen ? "var(--lime)" : "#ff6b6b" }}>
                  {zone.isOpen ? "● Open" : "● Closed"}
                </span>
                {zone.capacity && <span style={{ color: "var(--muted)" }}>Capacity: {zone.capacity.toLocaleString()}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
