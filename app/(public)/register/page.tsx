"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setLoading(true); setError("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName: form.fullName, email: form.email, phone: form.phone, password: form.password }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) router.push("/login?registered=true");
    else setError(data.error ?? "Registration failed.");
  }

  const field = (key: keyof typeof form, label: string, type = "text", placeholder = "") => (
    <div style={{ marginBottom: "1.2rem" }}>
      <label className="label">{label}</label>
      <input type={type} className="input" placeholder={placeholder}
        value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required={key !== "phone"} />
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "var(--deep)", display: "flex", alignItems: "center", justifyContent: "center", padding: "5rem 2rem 2rem" }}>
      <div style={{ width: "100%", maxWidth: 460 }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Link href="/" style={{ fontFamily: "var(--font-display)", fontSize: "2rem", letterSpacing: ".1em" }}>
            <span style={{ color: "var(--lime)" }}>AERO</span>
            <span style={{ color: "var(--gold)" }}>ZOO</span>
          </Link>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: "var(--cream)", marginTop: "1.5rem", letterSpacing: ".05em" }}>
            JOIN AEROZOO
          </h1>
          <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: ".5rem" }}>Create your visitor account — get a free Scan-Card</p>
        </div>

        <form onSubmit={handleSubmit} style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.12)", padding: "2.5rem" }}>
          {field("fullName", "Full Name", "text", "Your full name")}
          {field("email", "Email Address", "email", "you@example.com")}
          {field("phone", "Phone Number (optional)", "tel", "+92 300 000 0000")}
          {field("password", "Password", "password", "Min. 8 characters")}
          {field("confirm", "Confirm Password", "password", "Repeat your password")}

          {error && (
            <div style={{ background: "rgba(255,100,100,0.1)", border: "1px solid rgba(255,100,100,0.25)", color: "#ff6b6b", padding: ".8rem 1rem", fontSize: ".85rem", marginBottom: "1.2rem" }}>
              {error}
            </div>
          )}

          <div style={{ background: "rgba(109,255,109,0.05)", border: "1px solid rgba(109,255,109,0.15)", padding: ".8rem 1rem", fontSize: ".8rem", color: "var(--muted)", marginBottom: "1.5rem" }}>
            🎟️ A free NFC Scan-Card will be automatically created for your account upon registration.
          </div>

          <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", textAlign: "center", opacity: loading ? 0.7 : 1 }}>
            {loading ? "Creating account..." : "Create Account"}
          </button>

          <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: ".85rem", color: "var(--muted)" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "var(--lime)" }}>Sign in →</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
