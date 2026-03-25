"use client";
import Link from "next/link";

type Animal = {
  id: string;
  name: string;
  scientificName?: string | null;
  conservationStatus?: string | null;
  zone?: { code: string; name: string } | null;
};

const STATUS_MAP: Record<string, { label: string; className: string }> = {
  CR: { label: "Critically Endangered", className: "badge-cr" },
  EN: { label: "Endangered",            className: "badge-en" },
  VU: { label: "Vulnerable",            className: "badge-vu" },
  LC: { label: "Least Concern",         className: "badge-lc" },
};

// Each animal has its OWN unique image
const ANIMAL_IMAGES: Record<string, string> = {
  "Snow Leopard":                "https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=600&q=80",
  "Sand Tiger Shark":            "https://images.unsplash.com/photo-1560275619-4cc5fa59d3ae?w=600&q=80",
  "Javan Rhino":                 "https://images.unsplash.com/photo-1503656142023-618e7d1f435a?w=600&q=80",
  "Sunda Pangolin":              "https://surl.li/cddhqb",
  "Asiatic Lion":                "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&q=80",
  "Gharial":                     "https://images.unsplash.com/photo-1516728778615-2d590ea1855e?w=600&q=80",
  "Irrawaddy Dolphin":           "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=600&q=80",
  "Red Panda":                   "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80",
  "Fishing Cat":                 "https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=600&q=80",
  "Albino Reticulated Python":   "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=600&q=80",
};

// Zone fallbacks — each zone has its own unique image
const ZONE_FALLBACKS: Record<string, string> = {
  A: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",  // ocean/marine
  B: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80",  // safari/savanna
  C: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=600&q=80", // snow leopard/mountain
  D: "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=600&q=80", // reptile/rare
  E: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80", // night/dark
  F: "https://images.unsplash.com/photo-1516728778615-2d590ea1855e?w=600&q=80", // wetlands/croc
};

export function AnimalCard({ animal, featured }: { animal: Animal; featured?: boolean }) {
  const status = animal.conservationStatus ? STATUS_MAP[animal.conservationStatus] : null;
  const img = ANIMAL_IMAGES[animal.name] ?? ZONE_FALLBACKS[animal.zone?.code ?? "B"] ?? ZONE_FALLBACKS["B"];

  return (
    <Link href={`/animals/${animal.id}`} style={{
      display: "block", position: "relative", overflow: "hidden",
      aspectRatio: featured ? "auto" : "3/4",
      minHeight: featured ? 500 : undefined,
      gridRow: featured ? "span 2" : undefined,
      textDecoration: "none",
    }}>
      <img
        src={img}
        alt={animal.name}
        style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", transition:"transform .6s ease" }}
        onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.08)")}
        onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
      />
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,.88) 0%,rgba(0,0,0,.15) 50%,transparent 100%)" }} />
      <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"1.5rem", zIndex:2 }}>
        {status && <span className={`badge ${status.className}`} style={{ marginBottom:".5rem", display:"inline-block" }}>{status.label}</span>}
        <div style={{ fontFamily:"var(--font-display)", fontSize: featured ? "2rem" : "1.5rem", letterSpacing:".08em", color:"var(--cream)" }}>{animal.name}</div>
        {animal.scientificName && <div style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:".85rem", color:"rgba(240,237,228,0.6)", marginTop:".2rem" }}>{animal.scientificName}</div>}
        {animal.zone && <div style={{ fontSize:".65rem", letterSpacing:".15em", textTransform:"uppercase", color:"var(--lime)", marginTop:".5rem" }}>→ Zone {animal.zone.code}: {animal.zone.name}</div>}
      </div>
    </Link>
  );
}
