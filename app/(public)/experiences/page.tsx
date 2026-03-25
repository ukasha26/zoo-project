import Link from "next/link";

const EXPERIENCES = [
  {
    num:"01", icon:"", title:"Marine Excellence", zone:"A", accent:"#378add",
    tagline:"Dive into the deep",
    desc:"Walk through 40-meter underwater tunnels as sand tiger sharks, manta rays, and deep-sea creatures glide silently overhead. Our state-of-the-art container aquariums hold 4 million liters of filtered ocean water.",
    highlights:["Walk-through shark tunnel — 40 meters","4 million liters of ocean water","18 marine species","Nightly dive shows — 7:00 PM"],
    img:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=85",
  },
  {
    num:"02", icon:"", title:"Open Safari Zone", zone:"B", accent:"#c9a84c",
    tagline:"The wild, untamed",
    desc:"A 40-acre cage-free savanna where Asiatic lions, cheetahs, and giraffes roam freely. Safari jeeps run every 30 minutes from dawn to dusk, guided by expert rangers.",
    highlights:["40-acre cage-free zone","Safari jeeps every 30 minutes","24 species in one habitat","Dawn & dusk guided ranger tours"],
    img:"https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=900&q=85",
  },
  {
    num:"03", icon:"", title:"Robotic Guides", zone:"All", accent:"#6dff6d",
    tagline:"Tomorrow's guide, today",
    desc:"12 autonomous AI-powered robots stationed throughout the sanctuary provide real-time facts, answer visitor questions in Urdu and English, and navigate guests to any species on request.",
    highlights:["12 autonomous robots deployed","Urdu + English support","Live feeding schedule display","Scan-Card top-up at robots"],
    img:"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900&q=85",
  },
  {
    num:"04", icon:"", title:"Rare & Color Morph Zone", zone:"D", accent:"#ff6b6b",
    tagline:"Nature's rarest palette",
    desc:"Home to 15 naturally occurring genetic rarities — albino Burmese pythons, leucistic peacocks, melanistic leopards, and white lions gathered from ethical breeding programs worldwide.",
    highlights:["15 color morph animals","Albino & leucistic variants","Melanistic predators","Conservation breeding program"],
    img:"https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900&q=85",
  },
  {
    num:"05", icon:"", title:"Night Creatures Zone", zone:"E", accent:"#9b7fdb",
    tagline:"The world after dark",
    desc:"Reversed light cycles allow visitors to observe pangolins foraging, aye-ayes tapping for insects, slow lorises hunting, and barn owls in full flight during your afternoon visit.",
    highlights:["Reversed light cycle habitat","20 nocturnal species","Pangolins, aye-ayes, barn owls","Infrared viewing stations"],
    img:"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=85",
  },
  {
    num:"06", icon:"", title:"Conservation Lab", zone:"All", accent:"#6dff6d",
    tagline:"Science with a soul",
    desc:"Partnered with WWF Pakistan and international conservation bodies, the Conservation Lab runs live breeding programs, school outreach, and interactive science exhibits.",
    highlights:["Live breeding programs","WWF Pakistan partnership","School group packages","Adopt-an-Animal sponsorship"],
    img:"https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=900&q=85",
  },
];

export default function ExperiencesPage() {
  return (
    <div style={{ minHeight:"100vh", background:"var(--deep)" }}>
      {/* Header */}
      <div style={{ padding:"5rem 4rem 3rem", position:"relative", overflow:"hidden", borderBottom:"1px solid rgba(109,255,109,0.08)" }}>
        <img
          src="https://images.unsplash.com/photo-1551009175-8a68da93d5f9?w=1800&q=80"
          alt="hero"
          style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.2) saturate(0.6)" }}
        />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg, rgba(6,14,6,0.98) 50%, rgba(6,14,6,0.6))" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <div className="section-tag">What Awaits You</div>
          <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(3rem,8vw,7rem)", color:"var(--cream)", lineHeight:0.9, marginTop:"1rem" }}>
            SIX <span style={{ color:"var(--lime)" }}>WORLDS</span><br />ONE SANCTUARY
          </h1>
          <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--muted)", marginTop:"1rem", fontSize:"1.1rem", maxWidth:500 }}>
            Every zone is a different planet. Every visit, a new discovery.
          </p>
        </div>
      </div>

      {/* Experiences */}
      {EXPERIENCES.map((exp, i) => (
        <div key={exp.num} style={{ display:"grid", gridTemplateColumns:"1fr 1fr", borderBottom:"1px solid rgba(109,255,109,0.07)", minHeight:420 }}>
          {/* Image side */}
          <div style={{ order: i%2===0 ? 0 : 1, position:"relative", overflow:"hidden", minHeight:400 }}>
            <img
              src={exp.img}
              alt={exp.title}
              style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.5) saturate(0.8)" }}
            />
            <div style={{ position:"absolute", inset:0, background: i%2===0 ? "linear-gradient(to right, transparent 60%, var(--black))" : "linear-gradient(to left, transparent 60%, var(--black))" }} />
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
              <div style={{ fontSize:"5rem" }}>{exp.icon}</div>
              <div style={{ marginTop:"1rem", padding:".3rem 1rem", border:`1px solid ${exp.accent}44`, color:exp.accent, fontSize:".65rem", letterSpacing:".3em", textTransform:"uppercase" }}>
                Zone {exp.zone}
              </div>
              <div style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"rgba(240,237,228,0.5)", fontSize:"1rem", marginTop:".5rem" }}>
                {exp.tagline}
              </div>
            </div>
          </div>

          {/* Text side */}
          <div style={{ order: i%2===0 ? 1 : 0, padding:"4rem", background: i%2===0 ? "var(--forest)" : "var(--black)", display:"flex", flexDirection:"column", justifyContent:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginBottom:"1.5rem" }}>
              <span style={{ fontFamily:"var(--font-display)", fontSize:"4rem", color:"rgba(109,255,109,0.1)", lineHeight:1 }}>{exp.num}</span>
              <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(1.8rem,3vw,2.8rem)", color:"var(--cream)", letterSpacing:".05em", lineHeight:1 }}>{exp.title}</h2>
            </div>
            <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--muted)", fontSize:"1rem", lineHeight:1.9, marginBottom:"2rem" }}>{exp.desc}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:".6rem", marginBottom:"2rem" }}>
              {exp.highlights.map(h => (
                <div key={h} style={{ display:"flex", alignItems:"center", gap:".8rem", fontSize:".82rem", color:"var(--cream)" }}>
                  <span style={{ display:"block", width:20, height:1, background:exp.accent, flexShrink:0 }} />
                  {h}
                </div>
              ))}
            </div>
            <Link href="/tickets" className="btn-lime-ghost" style={{ alignSelf:"flex-start" }}>
              Book This Experience →
            </Link>
          </div>
        </div>
      ))}

      {/* CTA */}
      <div style={{ padding:"5rem 4rem", background:"var(--black)", textAlign:"center" }}>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2rem,5vw,4.5rem)", color:"var(--cream)", marginBottom:"1rem" }}>
          READY FOR ALL <span style={{ color:"var(--lime)" }}>SIX?</span>
        </h2>
        <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--muted)", marginBottom:"2.5rem", fontSize:"1.05rem" }}>
          Get the Family Bundle and access every zone in one visit.
        </p>
        <Link href="/tickets" className="btn-primary">Get Your Scan-Card</Link>
      </div>
    </div>
  );
}
