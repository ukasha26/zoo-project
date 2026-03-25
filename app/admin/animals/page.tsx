"use client";
import { useEffect, useState } from "react";

type Animal = {
  id: string; name: string; scientificName?: string;
  conservationStatus?: string; zone?: { code: string; name: string };
  isFeatured: boolean; updatedAt: string;
};

const EMPTY = {
  name: "", scientificName: "", speciesClass: "", conservationStatus: "EN",
  zoneCode: "A", habitatDesc: "", diet: "", lifespanYears: "", weightKg: "",
  originRegion: "", isFeatured: false, colorMorph: false,
};

export default function AdminAnimalsPage() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  async function fetchAnimals() {
    const res = await fetch("/api/animals?limit=100");
    const data = await res.json();
    setAnimals(data.data ?? []);
    setLoading(false);
  }

  useEffect(() => { fetchAnimals(); }, []);

  async function handleSave() {
    setSaving(true); setMsg("");
    const method = editId ? "PATCH" : "POST";
    const url = editId ? `/api/animals/${editId}` : "/api/animals";
    const res = await fetch(url, {
      method, headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, lifespanYears: form.lifespanYears || null, weightKg: form.weightKg || null }),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok) { setMsg("✅ Saved!"); setShowForm(false); setForm(EMPTY); setEditId(null); fetchAnimals(); }
    else setMsg(`❌ ${data.error}`);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this animal?")) return;
    await fetch(`/api/animals/${id}`, { method: "DELETE" });
    fetchAnimals();
  }

  const filtered = animals.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

  const field = (key: keyof typeof form, label: string, type = "text") => (
    <div>
      <label style={{ display: "block", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)", marginBottom: ".4rem" }}>{label}</label>
      <input type={type} className="input" value={String(form[key])}
        onChange={(e) => setForm({ ...form, [key]: type === "number" ? e.target.value : e.target.value })}
        style={{ marginBottom: 0 }} />
    </div>
  );

  return (
    <div style={{ padding: "3rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--lime)", letterSpacing: ".05em" }}>ANIMALS</h1>
          <p style={{ color: "var(--muted)", fontSize: ".85rem" }}>{animals.length} species in database</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm(EMPTY); }} className="btn-lime-ghost">
          {showForm ? "Cancel" : "+ Add Animal"}
        </button>
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.2)", padding: "2rem", marginBottom: "2rem" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", color: "var(--cream)", marginBottom: "1.5rem" }}>
            {editId ? "EDIT ANIMAL" : "ADD NEW ANIMAL"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            {field("name", "Animal Name *")}
            {field("scientificName", "Scientific Name")}
            {field("speciesClass", "Species Class")}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)", marginBottom: ".4rem" }}>Status</label>
              <select className="input" value={form.conservationStatus} onChange={e => setForm({ ...form, conservationStatus: e.target.value })}>
                {["CR","EN","VU","NT","LC"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)", marginBottom: ".4rem" }}>Zone</label>
              <select className="input" value={form.zoneCode} onChange={e => setForm({ ...form, zoneCode: e.target.value })}>
                {["A","B","C","D","E","F"].map(z => <option key={z}>Zone {z}</option>)}
              </select>
            </div>
            {field("lifespanYears", "Lifespan (years)", "number")}
            {field("weightKg", "Weight (kg)", "number")}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            {field("originRegion", "Origin Region")}
            {field("diet", "Diet")}
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--muted)", marginBottom: ".4rem" }}>Habitat Description</label>
            <textarea className="input" rows={3} value={form.habitatDesc} onChange={e => setForm({ ...form, habitatDesc: e.target.value })} style={{ resize: "vertical" }} />
          </div>
          <div style={{ display: "flex", gap: "2rem", marginBottom: "1.5rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: ".5rem", fontSize: ".85rem", color: "var(--muted)", cursor: "pointer" }}>
              <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} />
              Featured on homepage
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: ".5rem", fontSize: ".85rem", color: "var(--muted)", cursor: "pointer" }}>
              <input type="checkbox" checked={form.colorMorph} onChange={e => setForm({ ...form, colorMorph: e.target.checked })} />
              Color Morph variant
            </label>
          </div>
          {msg && <p style={{ color: msg.startsWith("✅") ? "var(--lime)" : "#ff6b6b", fontSize: ".85rem", marginBottom: "1rem" }}>{msg}</p>}
          <button onClick={handleSave} disabled={saving} className="btn-primary">
            {saving ? "Saving..." : editId ? "Update Animal" : "Add Animal"}
          </button>
        </div>
      )}

      {/* Search */}
      <input className="input" placeholder="Search animals..." value={search}
        onChange={e => setSearch(e.target.value)} style={{ maxWidth: 300, marginBottom: "1.5rem" }} />

      {/* Table */}
      {loading ? (
        <p style={{ color: "var(--muted)" }}>Loading...</p>
      ) : (
        <div style={{ background: "var(--forest)", border: "1px solid rgba(109,255,109,0.1)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr .8fr .8fr 1fr 100px", gap: "0", borderBottom: "1px solid rgba(109,255,109,0.1)" }}>
            {["Name", "Scientific Name", "Status", "Zone", "Featured", "Actions"].map(h => (
              <div key={h} style={{ padding: ".7rem 1rem", fontSize: ".65rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--lime)" }}>{h}</div>
            ))}
          </div>
          {filtered.map((a) => (
            <div key={a.id} style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr .8fr .8fr 1fr 100px", borderBottom: "1px solid rgba(109,255,109,0.05)", transition: "background .15s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(109,255,109,0.03)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
              <div style={{ padding: ".8rem 1rem", fontSize: ".9rem", color: "var(--cream)" }}>{a.name}</div>
              <div style={{ padding: ".8rem 1rem", fontSize: ".8rem", color: "var(--muted)", fontStyle: "italic" }}>{a.scientificName ?? "—"}</div>
              <div style={{ padding: ".8rem 1rem" }}>
                <span className={`badge badge-${(a.conservationStatus ?? "lc").toLowerCase()}`}>{a.conservationStatus ?? "—"}</span>
              </div>
              <div style={{ padding: ".8rem 1rem", fontSize: ".85rem", color: "var(--muted)" }}>
                {a.zone ? `Zone ${a.zone.code}` : "—"}
              </div>
              <div style={{ padding: ".8rem 1rem", fontSize: ".8rem", color: a.isFeatured ? "var(--lime)" : "var(--muted)" }}>
                {a.isFeatured ? "✓ Featured" : "No"}
              </div>
              <div style={{ padding: ".8rem 1rem", display: "flex", gap: ".5rem" }}>
                <button onClick={() => { setEditId(a.id); setShowForm(true); }} style={{ background: "none", border: "1px solid rgba(109,255,109,0.25)", color: "var(--lime)", padding: ".2rem .6rem", fontSize: ".7rem", cursor: "pointer" }}>Edit</button>
                <button onClick={() => handleDelete(a.id)} style={{ background: "none", border: "1px solid rgba(255,100,100,0.25)", color: "#ff6b6b", padding: ".2rem .6rem", fontSize: ".7rem", cursor: "pointer" }}>Del</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
