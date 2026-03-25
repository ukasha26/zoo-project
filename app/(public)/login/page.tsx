"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await signIn("credentials", {
      email: form.email, password: form.password, redirect: false,
    });
    setLoading(false);
    if (res?.error) setError("Invalid email or password.");
    else router.push("/dashboard");
  }

  return (
    <div style={{
      minHeight: "100vh", background: "var(--deep)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "2rem",
    }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Link href="/" style={{ fontFamily: "var(--font-display)", fontSize: "2rem", letterSpacing: ".1em" }}>
            <span style={{ color: "var(--lime)" }}>AERO</span>
            <span style={{ color: "var(--gold)" }}>ZOO</span>
          </Link>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: "var(--cream)", marginTop: "1.5rem", letterSpacing: ".05em" }}>
            WELCOME BACK
          </h1>
          <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: ".5rem" }}>Sign in to your visitor account</p>
        </div>

        <form onSubmit={handleSubmit} style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.12)", padding: "2.5rem" }}>
          <div style={{ marginBottom: "1.2rem" }}>
            <label className="label">Email Address</label>
            <input type="email" className="input" placeholder="you@example.com"
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div style={{ marginBottom: "1.8rem" }}>
            <label className="label">Password</label>
            <input type="password" className="input" placeholder="••••••••"
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>

          {error && (
            <div style={{ background: "rgba(255,100,100,0.1)", border: "1px solid rgba(255,100,100,0.25)", color: "#ff6b6b", padding: ".8rem 1rem", fontSize: ".85rem", marginBottom: "1.2rem" }}>
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary"
            style={{ width: "100%", textAlign: "center", opacity: loading ? 0.7 : 1 }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: ".85rem", color: "var(--muted)" }}>
            Don't have an account?{" "}
            <Link href="/register" style={{ color: "var(--lime)" }}>Create one →</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
