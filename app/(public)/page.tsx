"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AIChatWidget } from "@/components/ai/AIChatWidget";

const ANIMALS = [
  { id:"1", name:"Snow Leopard", sci:"Panthera uncia", status:"VU", zone:"C", img:"https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800&q=80", bg:"#0a0a2a" },
  { id:"2", name:"Sand Tiger Shark", sci:"Carcharias taurus", status:"VU", zone:"A", img:"https://images.unsplash.com/photo-1560275619-4cc5fa59d3ae?w=800&q=80", bg:"#0a1a2a" },
  { id:"3", name:"Javan Rhino", sci:"Rhinoceros sondaicus", status:"CR", zone:"D", img:"https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80", bg:"#1a0a0a" },
  { id:"4", name:"Sunda Pangolin", sci:"Manis javanica", status:"CR", zone:"E", img:"https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&q=80", bg:"#0a0a12" },
  { id:"5", name:"Asiatic Lion", sci:"Panthera leo persica", status:"EN", zone:"B", img:"https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&q=80", bg:"#1a1a0a" },
  { id:"6", name:"Gharial", sci:"Gavialis gangeticus", status:"CR", zone:"F", img:"https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=800&q=80", bg:"#0a1a10" },
  { id:"7", name:"Irrawaddy Dolphin", sci:"Orcaella brevirostris", status:"EN", zone:"A", img:"https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800&q=80", bg:"#0a1a2a" },
];

const STATUS: Record<string,{label:string;cls:string}> = {
  CR:{label:"Critically Endangered",cls:"badge-cr"},
  EN:{label:"Endangered",cls:"badge-en"},
  VU:{label:"Vulnerable",cls:"badge-vu"},
};

const EXPERIENCES = [
  { num:"01", icon:"🌊", title:"Marine Excellence", desc:"Walk through underwater tunnels as sharks and deep-sea creatures glide overhead.", img:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80" },
  { num:"02", icon:"🦁", title:"Open Safari", desc:"A 40-acre cage-free zone where you observe predators in natural habitat by jeep.", img:"https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80" },
  { num:"03", icon:"🤖", title:"Robotic Guides", desc:"12 autonomous AI-powered tour robots answering questions in real time.", img:"https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80" },
  { num:"04", icon:"🌿", title:"Rare & Color Morph", desc:"Albino alligators, melanistic leopards, leucistic peacocks — never seen before.", img:"https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=600&q=80" },
  { num:"05", icon:"🌙", title:"Night Creatures", desc:"Reversed light cycles. See pangolins, aye-ayes, and owls fully active.", img:"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80" },
  { num:"06", icon:"🎓", title:"Conservation Lab", desc:"Live breeding programs, school outreach, and interactive science exhibits.", img:"https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80" },
];

const TICKETS = [
  { type:"Day Visitor", price:"Rs 800", unit:"/person", popular:false, perks:["Full zoo access","AI chatbot","1 Safari ride","Digital map"] },
  { type:"Family Bundle", price:"Rs 2,500", unit:"/family", popular:true, perks:["Up to 5 members","Priority safari","Night tour","Rs 500 credit","Conservation Lab"] },
  { type:"Annual Member", price:"Rs 8,000", unit:"/year", popular:false, perks:["Unlimited visits","Behind-the-scenes tour","Adopt-an-Animal","Rs 2,000 dining credit"] },
];

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ minHeight:"100vh", position:"relative", display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 4rem", overflow:"hidden" }}>
        {/* Hero BG Image */}
        <div style={{ position:"absolute", inset:0, zIndex:0 }}>
          <img src="https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=1800&q=90" alt="Snow Leopard" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center", filter:"brightness(0.3) saturate(0.8)" }} />
        </div>
        {/* Green grid overlay */}
        <div style={{ position:"absolute", inset:0, zIndex:1, backgroundImage:"linear-gradient(rgba(109,255,109,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(109,255,109,0.04) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />
        {/* Bottom fade */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"40%", background:"linear-gradient(transparent, var(--deep))", zIndex:2 }} />

        <div style={{ position:"relative", zIndex:3, maxWidth:900 }}>
          <div style={{ display:"flex", alignItems:"center", gap:"1rem", fontSize:".7rem", letterSpacing:".4em", textTransform:"uppercase", color:"var(--lime)", marginBottom:"1.5rem" }}>
            <span style={{ display:"block", width:40, height:1, background:"var(--lime)" }} />
            Pakistan's First Futuristic Wildlife Sanctuary
          </div>
          <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(4rem,10vw,9rem)", lineHeight:.9, color:"var(--cream)", textShadow:"0 4px 40px rgba(0,0,0,0.8)" }}>
            WHERE<br /><span style={{ color:"var(--lime)" }}>NATURE</span><br />MEETS <span style={{ color:"var(--gold)" }}>TOMORROW</span>
          </h1>
          <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:"clamp(1rem,2vw,1.35rem)", color:"rgba(240,237,228,0.8)", marginTop:"1.8rem", maxWidth:540, lineHeight:1.8 }}>
            Over 100 endangered species. Marine life in next-gen aquariums. Open safari. AI-guided exploration.
          </p>
          <div style={{ display:"flex", gap:"1.5rem", marginTop:"2.5rem" }}>
            <Link href="/tickets" className="btn-primary">Book Your Visit</Link>
            <Link href="/experiences" className="btn-ghost">Explore Experiences →</Link>
          </div>
        </div>
        <div style={{ position:"absolute", bottom:"2rem", left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:".5rem", color:"var(--lime)", fontSize:".7rem", letterSpacing:".3em", textTransform:"uppercase", zIndex:3 }}>
          <span>Scroll</span>
          <span style={{ display:"block", width:1, height:50, background:"linear-gradient(var(--lime),transparent)" }} />
        </div>
      </section>

      {/* ── STATS ── */}
      <div style={{ background:"rgba(109,255,109,0.03)", borderTop:"1px solid rgba(109,255,109,0.1)", borderBottom:"1px solid rgba(109,255,109,0.1)", padding:"2rem 4rem", display:"flex", justifyContent:"space-around", flexWrap:"wrap", gap:"1rem" }}>
        {[{num:"100+",label:"Species"},{num:"8",label:"Zones"},{num:"24/7",label:"Security"},{num:"50k",label:"Annual Visitors"},{num:"12",label:"Robot Guides"}].map(s => (
          <div key={s.label} style={{ textAlign:"center", padding:"0 1rem" }}>
            <div style={{ fontFamily:"var(--font-display)", fontSize:"3rem", color:"var(--lime)", lineHeight:1 }}>{s.num}</div>
            <div style={{ fontSize:".7rem", letterSpacing:".2em", textTransform:"uppercase", color:"var(--muted)", marginTop:".3rem" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── ANIMALS ── */}
      <section style={{ padding:"7rem 4rem", background:"var(--black)" }}>
        <div style={{ textAlign:"center", marginBottom:"4rem" }}>
          <div className="section-tag">Residents</div>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2.5rem,6vw,5rem)", color:"var(--cream)" }}>
            MEET OUR <span style={{ color:"var(--lime)" }}>RARE</span> INHABITANTS
          </h2>
          <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--muted)", marginTop:"1rem" }}>Each animal carries a story of survival.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:1 }}>
          {ANIMALS.map((a, i) => {
            const st = STATUS[a.status];
            return (
              <Link key={a.id} href="/animals" style={{ display:"block", position:"relative", overflow:"hidden", aspectRatio: i===0 ? "auto":"3/4", minHeight: i===0 ? 500:undefined, gridRow: i===0 ? "span 2":undefined, textDecoration:"none" }}>
                <img src={a.img} alt={a.name} style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", transition:"transform .6s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform="scale(1.08)")}
                  onMouseLeave={e => (e.currentTarget.style.transform="scale(1)")} />
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,.9) 0%,rgba(0,0,0,.2) 50%,transparent 100%)", zIndex:1 }} />
                <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"1.5rem", zIndex:2 }}>
                  {st && <span className={`badge ${st.cls}`} style={{ marginBottom:".5rem", display:"inline-block" }}>{st.label}</span>}
                  <div style={{ fontFamily:"var(--font-display)", fontSize: i===0 ? "2rem":"1.5rem", letterSpacing:".08em", color:"var(--cream)" }}>{a.name}</div>
                  <div style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:".85rem", color:"rgba(240,237,228,0.6)", marginTop:".2rem" }}>{a.sci}</div>
                  <div style={{ fontSize:".65rem", letterSpacing:".15em", textTransform:"uppercase", color:"var(--lime)", marginTop:".5rem" }}>→ Zone {a.zone}</div>
                </div>
              </Link>
            );
          })}
        </div>
        <div style={{ textAlign:"center", marginTop:"3rem" }}>
          <Link href="/animals" className="btn-ghost">View All 100+ Species →</Link>
        </div>
      </section>

      {/* ── EXPERIENCES ── */}
      <section style={{ padding:"7rem 4rem", background:"var(--deep)" }}>
        <div style={{ textAlign:"center", marginBottom:"4rem" }}>
          <div className="section-tag">The Experience</div>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2.5rem,6vw,5rem)", color:"var(--cream)" }}>
            SIX <span style={{ color:"var(--lime)" }}>WORLDS</span><br />ONE DESTINATION
          </h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1 }}>
          {EXPERIENCES.map(e => (
            <div key={e.num} className="exp-hover-card" style={{ position:"relative", overflow:"hidden", minHeight:320, display:"flex", flexDirection:"column", justifyContent:"flex-end" }}>
              <img src={e.img} alt={e.title} style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.35) saturate(0.7)" }} />
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,.92) 0%,transparent 60%)" }} />
              <div style={{ position:"relative", zIndex:2, padding:"2rem" }}>
                <div style={{ fontFamily:"var(--font-display)", fontSize:"3rem", color:"rgba(109,255,109,0.15)", position:"absolute", top:"1rem", right:"1.5rem" }}>{e.num}</div>
                <div style={{ fontSize:"1.8rem", marginBottom:".8rem" }}>{e.icon}</div>
                <h3 style={{ fontFamily:"var(--font-display)", fontSize:"1.6rem", letterSpacing:".06em", color:"var(--cream)", marginBottom:".8rem" }}>{e.title}</h3>
                <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"rgba(240,237,228,0.6)", fontSize:".9rem", lineHeight:1.7 }}>{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:"3rem" }}>
          <Link href="/experiences" className="btn-ghost">See All Experiences →</Link>
        </div>
      </section>

      {/* ── FULL WIDTH BANNER ── */}
      <div style={{ position:"relative", height:400, overflow:"hidden" }}>
        <img src="https://images.unsplash.com/photo-1551009175-8a68da93d5f9?w=1800&q=85" alt="Safari" style={{ width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.4)" }} />
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center" }}>
          <div className="section-tag">Open Safari Zone</div>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2rem,6vw,5rem)", color:"var(--cream)", marginTop:"1rem" }}>
            40 ACRES OF <span style={{ color:"var(--gold)" }}>PURE WILD</span>
          </h2>
          <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"rgba(240,237,228,0.7)", marginTop:"1rem", fontSize:"1.1rem" }}>
            Safari jeeps depart every 30 minutes from Zone B entrance
          </p>
          <Link href="/tickets" className="btn-primary" style={{ marginTop:"2rem" }}>Book Safari Slot</Link>
        </div>
      </div>

      {/* ── AI SECTION ── */}
      <section style={{ padding:"7rem 4rem", background:"var(--black)", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"5rem", alignItems:"center" }}>
        <div>
          <div className="section-tag">AI Integration</div>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2rem,4vw,4rem)", color:"var(--cream)", marginBottom:"1.5rem" }}>
            YOUR PERSONAL<br /><span style={{ color:"var(--lime)" }}>ZOO INTELLIGENCE</span>
          </h2>
          <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--muted)", fontSize:"1.05rem", lineHeight:1.9 }}>
            Ask anything. Get instant answers about every animal, feeding schedules, zone navigation, and ticket booking.
          </p>
          <div style={{ marginTop:"2rem", display:"flex", flexDirection:"column", gap:"1rem" }}>
            {[{icon:"🗺️",title:"Real-Time Navigation",desc:"Find any animal instantly by zone"},{icon:"📖",title:"Species Encyclopedia",desc:"Deep facts on all 100+ species"},{icon:"🎟️",title:"Booking Assistant",desc:"Book tickets and top up Scan-Card"}].map(f => (
              <div key={f.title} style={{ display:"flex", gap:"1rem", padding:"1rem", border:"1px solid rgba(109,255,109,0.08)" }}>
                <div style={{ width:36, height:36, border:"1px solid rgba(109,255,109,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem", flexShrink:0 }}>{f.icon}</div>
                <div>
                  <div style={{ fontSize:".78rem", letterSpacing:".1em", textTransform:"uppercase", color:"var(--lime)", marginBottom:".3rem" }}>{f.title}</div>
                  <div style={{ fontSize:".85rem", color:"var(--muted)" }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {mounted && <AIChatWidget />}
      </section>

      {/* ── MARINE BANNER ── */}
      <div style={{ position:"relative", height:500, overflow:"hidden" }}>
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&q=85" alt="Marine" style={{ width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.35) hue-rotate(180deg)" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg, rgba(3,8,13,0.95) 0%, transparent 60%)" }} />
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 6rem" }}>
          <div className="section-tag" style={{ alignSelf:"flex-start" }}>Zone A</div>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2.5rem,6vw,5.5rem)", color:"var(--cream)", marginTop:"1rem", lineHeight:.95 }}>
            WALK THROUGH<br /><span style={{ color:"#378add" }}>THE DEEP</span>
          </h2>
          <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"rgba(240,237,228,0.7)", marginTop:"1.2rem", fontSize:"1.1rem", maxWidth:400 }}>
            4 million liters of ocean water. 18 marine species. The only shark walk-through tunnel in South Asia.
          </p>
          <Link href="/experiences" className="btn-primary" style={{ alignSelf:"flex-start", marginTop:"2rem" }}>Explore Marine Zone</Link>
        </div>
      </div>

      {/* ── TICKETS ── */}
      <section style={{ padding:"7rem 4rem", background:"var(--forest)", textAlign:"center" }}>
        <div className="section-tag">Scan-Card Ticketing</div>
        <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2.5rem,6vw,5rem)", color:"var(--cream)", marginBottom:"1rem" }}>
          CHOOSE YOUR <span style={{ color:"var(--lime)" }}>PASS</span>
        </h2>
        <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--muted)", marginBottom:"4rem" }}>NFC-enabled Scan-Cards for seamless entry and cashless payments.</p>
        <div style={{ display:"flex", justifyContent:"center", gap:"1.5rem", flexWrap:"wrap" }}>
          {TICKETS.map(t => (
            <div key={t.type} style={{ background: t.popular ? "var(--black)" : "var(--deep)", border:`1px solid ${t.popular ? "var(--gold)" : "rgba(109,255,109,0.1)"}`, padding:"2.5rem 2rem", minWidth:220, textAlign:"left", position:"relative" }}>
              {t.popular && <div style={{ position:"absolute", top:-1, left:"50%", transform:"translateX(-50%)", background:"var(--gold)", color:"var(--black)", fontSize:".6rem", letterSpacing:".2em", textTransform:"uppercase", padding:".25rem 1rem", whiteSpace:"nowrap" }}>Most Popular</div>}
              <div style={{ fontSize:".65rem", letterSpacing:".3em", textTransform:"uppercase", color:"var(--muted)", marginBottom:"1rem" }}>{t.type}</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:"3rem", color:"var(--cream)", lineHeight:1 }}>{t.price}<span style={{ fontSize:"1rem", color:"var(--muted)" }}>{t.unit}</span></div>
              <div style={{ marginTop:"1.5rem", display:"flex", flexDirection:"column", gap:".6rem" }}>
                {t.perks.map(p => (
                  <div key={p} style={{ fontSize:".8rem", color:"var(--muted)", display:"flex", alignItems:"center", gap:".5rem" }}>
                    <span style={{ display:"block", width:4, height:4, borderRadius:"50%", background:"var(--lime)", flexShrink:0 }} />{p}
                  </div>
                ))}
              </div>
              <Link href="/tickets" style={{ display:"block", textAlign:"center", marginTop:"2rem", background: t.popular ? "var(--lime)" : "transparent", border: t.popular ? "none" : "1px solid rgba(109,255,109,0.3)", color: t.popular ? "var(--black)" : "var(--lime)", padding:".7rem", fontSize:".75rem", letterSpacing:".15em", textTransform:"uppercase" }}>Select</Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ position:"relative", padding:"8rem 4rem", textAlign:"center", overflow:"hidden" }}>
        <img src="https://images.unsplash.com/photo-1504173010664-32509107de56?w=1800&q=85" alt="Wildlife" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.2) saturate(0.5)" }} />
        <div style={{ position:"absolute", inset:0, background:"rgba(6,14,6,0.7)" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(2.5rem,7vw,6rem)", color:"var(--cream)" }}>READY TO ENTER<br />THE SANCTUARY?</h2>
          <p style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", color:"rgba(240,237,228,0.7)", fontSize:"1.1rem", marginTop:"1rem" }}>Opening soon in Lahore, Pakistan. Pre-register for founding member pricing.</p>
          <div style={{ display:"flex", gap:"1.5rem", justifyContent:"center", marginTop:"2.5rem" }}>
            <Link href="/register" className="btn-primary">Pre-Register Now</Link>
            <Link href="/animals" className="btn-ghost">Meet the Animals →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
