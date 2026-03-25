import { db } from "@/lib/db";
import Link from "next/link";
import { notFound } from "next/navigation";

const ANIMAL_IMAGES: Record<string, string> = {
  "Snow Leopard":                "https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=1200&q=90",
  "Sand Tiger Shark":            "https://images.unsplash.com/photo-1560275619-4cc5fa59d3ae?w=1200&q=90",
  "Javan Rhino":                 "https://images.unsplash.com/photo-1503656142023-618e7d1f435a?w=1200&q=90",
  "Sunda Pangolin":             "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?w=1200&q=90",
  "Asiatic Lion":                "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=1200&q=90",
  "Gharial":                     "https://images.unsplash.com/photo-1516728778615-2d590ea1855e?w=1200&q=90",
  "Irrawaddy Dolphin":           "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=1200&q=90",
  "Red Panda":                   "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1200&q=90",
  "Fishing Cat":                 "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=1200&q=90",
  "Albino Reticulated Python":   "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=1200&q=90",
};

const ZONE_FALLBACKS: Record<string, string> = {
  A: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=90",
  B: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&q=90",
  C: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=1200&q=90",
  D: "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=1200&q=90",
  E: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=90",
  F: "https://images.unsplash.com/photo-1516728778615-2d590ea1855e?w=1200&q=90",
};

export default async function AnimalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const animal = await db.animal.findUnique({
    where: { id },
    include: { zone: true },
  });

  if (!animal) notFound();

  const img = ANIMAL_IMAGES[animal.name] ?? ZONE_FALLBACKS[animal.zone?.code ?? "B"];

  const statusColors: Record<string, string> = {
    CR: "#ff6b6b", EN: "#ffb347", VU: "#ffe066", LC: "#6dff6d",
  };
  const statusLabels: Record<string, string> = {
    CR: "Critically Endangered", EN: "Endangered", VU: "Vulnerable", LC: "Least Concern",
  };
  const statusColor = animal.conservationStatus ? statusColors[animal.conservationStatus] ?? "var(--muted)" : "var(--muted)";
  const statusLabel = animal.conservationStatus ? statusLabels[animal.conservationStatus] ?? animal.conservationStatus : null;

  const schedule = animal.dietSchedule as Record<string, string> | null;

  return (
    <div style={{ minHeight:"100vh", background:"var(--deep)" }}>
      {/* Hero with real animal image */}
      <div style={{ height:"65vh", minHeight:450, position:"relative", overflow:"hidden" }}>
        <img
          src={img}
          alt={animal.name}
          style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.45) saturate(0.8)" }}
        />
        {/* Gradient overlays */}
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, var(--deep) 0%, rgba(6,14,6,0.5) 50%, transparent 100%)" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right, rgba(6,14,6,0.8) 40%, transparent 100%)" }} />

        {/* Content */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"3rem 4rem", zIndex:2 }}>
          <Link href="/animals" style={{ fontSize:".7rem", letterSpacing:".2em", textTransform:"uppercase", color:"var(--muted)", display:"inline-flex", alignItems:"center", gap:".5rem", marginBottom:"1.5rem" }}>
            ← Back to Animals
          </Link>
          {statusLabel && (
            <div style={{ display:"inline-block", padding:".25rem .8rem", background:`${statusColor}18`, border:`1px solid ${statusColor}44`, color:statusColor, fontSize:".65rem", letterSpacing:".2em", textTransform:"uppercase", marginBottom:"1rem" }}>
              {statusLabel}
            </div>
          )}
          <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(3rem,8vw,6.5rem)", color:"var(--cream)", lineHeight:.9, textShadow:"0 4px 30px rgba(0,0,0,0.5)" }}>
            {animal.name}
          </h1>
          {animal.scientificName && (
            <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:"1.3rem", color:"rgba(240,237,228,0.6)", marginTop:".6rem" }}>
              {animal.scientificName}
            </p>
          )}
          {animal.zone && (
            <div style={{ marginTop:"1rem", display:"inline-flex", alignItems:"center", gap:".6rem", fontSize:".75rem", letterSpacing:".2em", textTransform:"uppercase", color:"var(--lime)" }}>
              <span style={{ display:"inline-flex", width:26, height:26, border:"1px solid var(--lime)", alignItems:"center", justifyContent:"center", fontFamily:"var(--font-display)", fontSize:"1rem" }}>{animal.zone.code}</span>
              {animal.zone.name}
            </div>
          )}
        </div>
      </div>

      {/* Details */}
      <div style={{ padding:"4rem", display:"grid", gridTemplateColumns:"2fr 1fr", gap:"3rem", maxWidth:1100 }}>
        <div>
          {animal.habitatDesc && (
            <div style={{ marginBottom:"2.5rem" }}>
              <h2 style={{ fontFamily:"var(--font-display)", fontSize:"1.5rem", color:"var(--lime)", marginBottom:"1rem", letterSpacing:".08em" }}>HABITAT</h2>
              <p style={{ color:"var(--muted)", lineHeight:1.9, fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:"1.05rem" }}>{animal.habitatDesc}</p>
            </div>
          )}
          {animal.diet && (
            <div style={{ marginBottom:"2.5rem" }}>
              <h2 style={{ fontFamily:"var(--font-display)", fontSize:"1.5rem", color:"var(--lime)", marginBottom:"1rem", letterSpacing:".08em" }}>DIET</h2>
              <p style={{ color:"var(--muted)", lineHeight:1.9, fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:"1.05rem" }}>{animal.diet}</p>
            </div>
          )}
          {animal.originRegion && (
            <div>
              <h2 style={{ fontFamily:"var(--font-display)", fontSize:"1.5rem", color:"var(--lime)", marginBottom:"1rem", letterSpacing:".08em" }}>ORIGIN</h2>
              <p style={{ color:"var(--muted)", lineHeight:1.9, fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:"1.05rem" }}>{animal.originRegion}</p>
            </div>
          )}
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
          {[
            { label:"Lifespan", value: animal.lifespanYears ? `${animal.lifespanYears} years` : "—" },
            { label:"Weight",   value: animal.weightKg ? `${Number(animal.weightKg)} kg` : "—" },
            { label:"Class",    value: animal.speciesClass ?? "—" },
            { label:"Color Morph", value: animal.colorMorph ? "Yes — Rare variant" : "No" },
          ].map(stat => (
            <div key={stat.label} style={{ background:"var(--forest)", border:"1px solid rgba(109,255,109,0.1)", padding:"1rem 1.2rem" }}>
              <div style={{ fontSize:".65rem", letterSpacing:".25em", textTransform:"uppercase", color:"var(--muted)", marginBottom:".4rem" }}>{stat.label}</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:"1.3rem", color:"var(--cream)", letterSpacing:".05em" }}>{stat.value}</div>
            </div>
          ))}

          {schedule && (
            <div style={{ background:"var(--green)", border:"1px solid rgba(109,255,109,0.2)", padding:"1rem 1.2rem" }}>
              <div style={{ fontSize:".65rem", letterSpacing:".25em", textTransform:"uppercase", color:"var(--lime)", marginBottom:".8rem" }}>Feeding Schedule</div>
              {Object.entries(schedule).map(([time, val]) => (
                <div key={time} style={{ display:"flex", justifyContent:"space-between", padding:".3rem 0", borderBottom:"1px solid rgba(109,255,109,0.08)" }}>
                  <span style={{ fontSize:".8rem", textTransform:"capitalize", color:"var(--muted)" }}>{time}</span>
                  <span style={{ fontFamily:"var(--font-display)", fontSize:"1rem", color:"var(--lime)", letterSpacing:".08em" }}>{val}</span>
                </div>
              ))}
            </div>
          )}

          <Link href="/tickets" className="btn-primary" style={{ textAlign:"center", marginTop:".5rem" }}>
            Book Your Visit →
          </Link>
        </div>
      </div>
    </div>
  );
}
