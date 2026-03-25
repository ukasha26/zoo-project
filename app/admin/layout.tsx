"use client";
import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

const NAV = [
  { href: "/admin",           label: "Dashboard",  icon: "📊" },
  { href: "/admin/animals",   label: "Animals",     icon: "🐾" },
  { href: "/admin/zones",     label: "Zones",       icon: "🗺️" },
  { href: "/admin/tickets",   label: "Tickets",     icon: "🎟️" },
  { href: "/admin/visitors",  label: "Visitors",    icon: "👥" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    else if (status === "authenticated" && (session?.user as any)?.role !== "admin") router.push("/dashboard");
  }, [status, session, router]);

  if (status === "loading") return (
    <div style={{ minHeight: "100vh", background: "var(--black)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--lime)", fontFamily: "var(--font-display)", fontSize: "1.5rem", letterSpacing: ".1em" }}>
      LOADING...
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "var(--black)", paddingTop: "var(--nav-h)" }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, flexShrink: 0,
        background: "var(--forest)",
        borderRight: "1px solid rgba(109,255,109,0.1)",
        padding: "2rem 0",
        position: "sticky", top: "var(--nav-h)", height: "calc(100vh - var(--nav-h))",
        overflow: "auto",
      }}>
        <div style={{ padding: "0 1.5rem 1.5rem", borderBottom: "1px solid rgba(109,255,109,0.08)", marginBottom: "1rem" }}>
          <div style={{ fontSize: ".6rem", letterSpacing: ".3em", textTransform: "uppercase", color: "var(--lime)", marginBottom: ".3rem" }}>Admin Panel</div>
          <div style={{ fontSize: ".85rem", color: "var(--muted)" }}>{session?.user?.name}</div>
        </div>
        <nav>
          {NAV.map((n) => {
            const active = pathname === n.href || (n.href !== "/admin" && pathname.startsWith(n.href));
            return (
              <Link key={n.href} href={n.href} style={{
                display: "flex", alignItems: "center", gap: ".8rem",
                padding: ".75rem 1.5rem",
                color: active ? "var(--lime)" : "var(--muted)",
                background: active ? "rgba(109,255,109,0.06)" : "transparent",
                borderLeft: active ? "2px solid var(--lime)" : "2px solid transparent",
                fontSize: ".85rem", transition: "all 0.2s",
                textDecoration: "none",
              }}>
                <span style={{ fontSize: "1rem" }}>{n.icon}</span>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div style={{ padding: "1.5rem", marginTop: "auto", borderTop: "1px solid rgba(109,255,109,0.08)", position: "absolute", bottom: 0, left: 0, right: 0 }}>
          <Link href="/" style={{ fontSize: ".75rem", color: "var(--muted)", letterSpacing: ".1em" }}>← Back to Site</Link>
        </div>
      </aside>

      {/* Content */}
      <main style={{ flex: 1, overflow: "auto" }}>{children}</main>
    </div>
  );
}
