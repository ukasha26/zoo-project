"use client";
import Link from "next/link";

export function Footer() {
  return (
    <footer>
      <div style={{
        background: "var(--forest)",
        borderTop: "1px solid rgba(109,255,109,0.08)",
        padding: "4rem 3rem 2rem",
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr",
        gap: "3rem",
      }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "2rem", letterSpacing: ".1em" }}>
            <span style={{ color: "var(--lime)" }}>AERO</span>
            <span style={{ color: "var(--gold)" }}>ZOO</span>
          </div>
          <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: "1rem", lineHeight: 1.8, maxWidth: 280 }}>
            Pakistan's premier tech-integrated wildlife sanctuary, dedicated to conservation, education, and the extraordinary.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "0.75rem", marginTop: "1.5rem" }}>
            📍 Lahore, Punjab, Pakistan
          </p>
        </div>
        {[
          { title: "Visit", links: [["Plan Your Visit", "/tickets"], ["Opening Hours", "/"], ["Getting Here", "/"], ["Accessibility", "/"]] },
          { title: "Discover", links: [["All Animals", "/animals"], ["Experiences", "/experiences"], ["Zones Map", "/zones"], ["Conservation", "/"]] },
          { title: "Connect", links: [["About AeroZoo", "/"], ["Careers", "/"], ["Press Kit", "/"], ["Contact Us", "/"]] },
        ].map((col) => (
          <div key={col.title}>
            <h4 style={{ fontSize: "0.65rem", letterSpacing: ".3em", textTransform: "uppercase", color: "var(--lime)", marginBottom: "1.2rem" }}>
              {col.title}
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} style={{ fontSize: "0.85rem", color: "var(--muted)", transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--cream)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{
        background: "var(--black)",
        borderTop: "1px solid rgba(109,255,109,0.06)",
        padding: "1.2rem 3rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
          © 2025 <span style={{ color: "var(--lime)" }}>AeroZoo Pakistan</span>. All rights reserved.
        </p>
        <p style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
          <span style={{ color: "var(--lime)" }}>aerozoo.pk</span>
        </p>
      </div>
    </footer>
  );
}
