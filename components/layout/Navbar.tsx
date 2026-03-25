"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { href: "/animals", label: "Animals" },
    { href: "/experiences", label: "Experiences" },
    { href: "/zones", label: "Zones" },
    { href: "/tickets", label: "Tickets" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      height: "var(--nav-h)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 3rem",
      backdropFilter: "blur(20px)",
      background: scrolled ? "rgba(3,8,13,0.95)" : "rgba(3,8,13,0.5)",
      borderBottom: scrolled ? "1px solid rgba(109,255,109,0.12)" : "1px solid transparent",
      transition: "all 0.3s",
    }}>
      {/* Logo */}
      <Link href="/" style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", letterSpacing: ".1em", color: "var(--lime)" }}>
        AERO<span style={{ color: "var(--gold)" }}>ZOO</span>
      </Link>

      {/* Desktop links */}
      <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none", alignItems: "center" }}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} style={{
              color: pathname === l.href ? "var(--lime)" : "var(--muted)",
              fontSize: "0.8rem", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 500,
              transition: "color 0.2s", position: "relative",
            }}>
              {l.label}
            </Link>
          </li>
        ))}
        {session ? (
          <>
            <li>
              <Link href="/dashboard" style={{ color: "var(--muted)", fontSize: "0.8rem", letterSpacing: ".12em", textTransform: "uppercase" }}>
                Dashboard
              </Link>
            </li>
            <li>
              <button onClick={() => signOut()} style={{
                background: "transparent", border: "1px solid rgba(109,255,109,0.3)", color: "var(--lime)",
                padding: "0.45rem 1.2rem", fontSize: "0.75rem", letterSpacing: ".15em", textTransform: "uppercase",
                cursor: "pointer", transition: "all 0.2s",
              }}>
                Sign Out
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href="/login" style={{ color: "var(--muted)", fontSize: "0.8rem", letterSpacing: ".12em", textTransform: "uppercase" }}>
                Login
              </Link>
            </li>
            <li>
              <Link href="/tickets" className="btn-lime-ghost" style={{ padding: "0.45rem 1.4rem" }}>
                Get Scan-Card
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
