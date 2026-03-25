import { db } from "@/lib/db";
import { AnimalCard } from "@/components/animals/AnimalCard";

async function getAnimals(zone?: string, status?: string) {
  return db.animal.findMany({
    where: {
      ...(zone ? { zone: { code: zone } } : {}),
      ...(status ? { conservationStatus: status } : {}),
    },
  select: {
  id: true,
  name: true,
  scientificName: true,
  conservationStatus: true,
  isFeatured: true,
  zone: { select: { code: true, name: true } },
},
    orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
  });
}

async function getZones() {
  return db.zone.findMany({ orderBy: { code: "asc" } });
}

export default async function AnimalsPage({
  searchParams,
}: {
  searchParams: Promise<{ zone?: string; status?: string }>;
}) {
  const params = await searchParams;
  const [animals, zones] = await Promise.all([
    getAnimals(params.zone, params.status),
    getZones(),
  ]);

  const statuses = [
    { value: "CR", label: "Critically Endangered" },
    { value: "EN", label: "Endangered" },
    { value: "VU", label: "Vulnerable" },
    { value: "LC", label: "Least Concern" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--deep)" }}>
      <div style={{ padding: "5rem 4rem 3rem", background: "var(--black)", borderBottom: "1px solid rgba(109,255,109,0.08)" }}>
        <div className="section-tag">Wildlife Directory</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem,8vw,7rem)", color: "var(--cream)", lineHeight: 0.9 }}>
          ALL <span style={{ color: "var(--lime)" }}>SPECIES</span>
        </h1>
        <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "var(--muted)", marginTop: "1rem", fontSize: "1.1rem" }}>
          {animals.length} residents across {zones.length} zones
        </p>
      </div>

      <div style={{ padding: "1.5rem 4rem", background: "var(--forest)", borderBottom: "1px solid rgba(109,255,109,0.07)", display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontSize: ".7rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)" }}>Filter:</span>
        <a href="/animals" style={{ padding: ".35rem .9rem", fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", border: `1px solid ${!params.zone && !params.status ? "var(--lime)" : "rgba(109,255,109,0.2)"}`, color: !params.zone && !params.status ? "var(--lime)" : "var(--muted)" }}>All</a>
        {zones.map((z) => (
          <a key={z.code} href={`/animals?zone=${z.code}`} style={{ padding: ".35rem .9rem", fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", border: `1px solid ${params.zone === z.code ? "var(--lime)" : "rgba(109,255,109,0.15)"}`, color: params.zone === z.code ? "var(--lime)" : "var(--muted)" }}>Zone {z.code}</a>
        ))}
        {statuses.map((s) => (
          <a key={s.value} href={`/animals?status=${s.value}`} style={{ padding: ".35rem .9rem", fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", border: `1px solid ${params.status === s.value ? "rgba(255,100,100,0.5)" : "rgba(109,255,109,0.12)"}`, color: params.status === s.value ? "#ff6b6b" : "var(--muted)" }}>{s.value}</a>
        ))}
      </div>

      <div style={{ padding: "3rem 4rem" }}>
        {animals.length === 0 ? (
          <p style={{ color: "var(--muted)", textAlign: "center", padding: "5rem 0" }}>No animals found for this filter.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 1 }}>
            {animals.map((a) => (
              <AnimalCard key={a.id} animal={a} featured={false} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
