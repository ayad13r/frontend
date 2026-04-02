// src/views/Home.jsx
import React, { useState } from "react";
import { TECHNICIANS, TECH_CATS, REVIEWS } from "../constants/data";

const GRN = "#10b981";
const GRN2 = "#059669";
const GRN_DARK = "#1a3a2a";

export default function Home({ setPage }) {
  const [search, setSearch] = useState("");
  const [catActive, setCatActive] = useState(null);

  const filteredTechs = catActive
    ? TECHNICIANS.filter(t => t.cat === catActive)
    : TECHNICIANS;

  return (
    <div style={{ background: "#fff", minHeight: "100vh", paddingTop: 64 }}>

      {/* ── HERO ── */}
      <div style={{
        background: "linear-gradient(160deg, #f0fdf4 0%, #fff 60%)",
        padding: "56px 40px 48px", position: "relative", overflow: "hidden"
      }}>
        {/* Blobs décoratifs */}
        <div style={{
          position: "absolute", top: -60, right: -60, width: 300, height: 300,
          borderRadius: "50%", background: "rgba(16,185,129,0.07)", pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute", bottom: -80, left: -40, width: 200, height: 200,
          borderRadius: "50%", background: "rgba(5,150,105,0.05)", pointerEvents: "none"
        }} />

        <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center", position: "relative" }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)",
            borderRadius: 20, padding: "5px 16px", fontSize: 12, color: GRN,
            fontWeight: 600, marginBottom: 22
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: GRN, display: "inline-block" }} />
            500+ techniciens disponibles maintenant en Algérie
          </div>

          <h1 style={{
            fontFamily: "Syne", fontSize: 46, fontWeight: 800,
            color: "#1a2e1a", lineHeight: 1.15, marginBottom: 16, letterSpacing: -1.5
          }}>
            Trouvez un technicien<br />
            <span style={{ color: GRN }}>à domicile</span>, rapidement
          </h1>

          <p style={{
            color: "#6b7280", fontSize: 16, marginBottom: 36,
            maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.7
          }}>
            Plomberie, ménage, électricité, jardinage… WorkHome vous met en relation
            avec des professionnels vérifiés partout en Algérie.
          </p>

          {/* Barre de recherche */}
          <div style={{
            display: "flex", alignItems: "center", maxWidth: 680, margin: "0 auto 28px",
            background: "#fff", border: "2px solid #e5e7eb", borderRadius: 16,
            padding: 6, boxShadow: "0 8px 32px rgba(16,185,129,0.12)"
          }}>
            <span style={{ padding: "0 14px", fontSize: 18 }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Quel service cherchez-vous ? (ex: plombier, électricien...)"
              style={{
                flex: 1, border: "none", background: "transparent",
                fontSize: 14, color: "#2F2F2F", padding: "12px 4px", outline: "none"
              }}
            />
            <button onClick={() => setPage("Catégories")} style={{
              background: `linear-gradient(135deg, ${GRN}, ${GRN2})`,
              color: "#fff", border: "none", padding: "12px 28px",
              borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer",
              boxShadow: "0 4px 14px rgba(16,185,129,0.35)"
            }}>Rechercher</button>
          </div>

          {/* Tags rapides */}
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            {TECH_CATS.slice(0, 5).map(cat => (
              <button key={cat.name} onClick={() => {setCatActive(cat.name); setPage("Catégories")}} style={{
                background: "#fff", border: "1.5px solid #e5e7eb", color: "#555566",
                padding: "6px 14px", borderRadius: 20, fontSize: 12,
                cursor: "pointer", fontWeight: 500
              }}>{cat.icon} {cat.name}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── TRUST BAR ── */}
      <div style={{ background: "#f9fafb", borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb", padding: "16px 40px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
          {[
            ["✅", "Techniciens vérifiés", "Identité & diplômes contrôlés"],
            ["🛡️", "Paiement sécurisé", "Paiement après service"],
            ["⭐", "4.9/5 en moyenne", "Basé sur +1200 missions"],
            ["⚡", "Intervention rapide", "Sous 2h en urgence"],
          ].map(([icon, title, sub]) => (
            <div key={title} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>{icon}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#2F2F2F" }}>{title}</div>
                <div style={{ fontSize: 11, color: "#9898A8" }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <div style={{ padding: "44px 40px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 800, color: "#1a2e1a" }}>Nos catégories</h2>
          <button onClick={() => setPage("Catégories")} style={{ background: "transparent", border: "1.5px solid #e5e7eb", color: "#555566", padding: "6px 16px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>Voir tout →</button>
        </div>
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
          {TECH_CATS.map(c => (
            <div key={c.name} onClick={() => setCatActive(catActive === c.name ? null : c.name)}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                padding: "16px 20px", borderRadius: 16, cursor: "pointer", minWidth: 96,
                border: catActive === c.name ? `2px solid ${GRN}` : "1.5px solid #e5e7eb",
                background: catActive === c.name ? `${GRN}0f` : "#fff",
                flexShrink: 0, boxShadow: "0 2px 6px rgba(0,0,0,0.04)"
              }}>
              <span style={{ fontSize: 28 }}>{c.icon}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: catActive === c.name ? GRN : "#555566" }}>{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── TECHNICIANS ── */}
      <div style={{ padding: "8px 40px 48px" }}>
        <h2 style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 800, color: "#1a2e1a", marginBottom: 20 }}>
          {catActive ? `Techniciens — ${catActive}` : "Techniciens populaires"}
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {filteredTechs.slice(0, 5).map(t => (
            <div key={t.id} onClick={() => setPage("Login")}
              style={{
                border: "1.5px solid #e5e7eb", borderRadius: 18, overflow: "hidden",
                cursor: "pointer", background: "#fff", boxShadow: "0 2px 12px rgba(0,0,0,0.05)"
              }}>
              <div style={{ height: 155, position: "relative", background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }}>
                {t.img}
                <div style={{ position: "absolute", top: 10, left: 10, background: GRN, color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{t.badge}</div>
              </div>
              <div style={{ padding: "14px" }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#1a2e1a" }}>{t.cat}</div>
                <div style={{ fontSize: 11, color: "#9898A8", marginBottom: 8 }}>{t.wilaya} · {t.reviews} avis</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: GRN }}>{t.price} DA</div>
                  <div style={{ color: "#f59e0b", fontSize: 12 }}>{"★".repeat(Math.floor(t.rating))} <span style={{color: "#9898A8"}}>{t.rating}</span></div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 10, borderTop: "1px solid #f3f4f6" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: GRN, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{t.img}</div>
                  <div style={{ fontSize: 11, fontWeight: 700 }}>{t.name}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div style={{ background: "#f9fafb", padding: "56px 40px" }}>
        <h2 style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 800, textAlign: "center", color: "#1a2e1a", marginBottom: 44 }}>Comment ça marche ?</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, maxWidth: 900, margin: "0 auto" }}>
          {[
            ["🔍", "Recherchez", "Trouvez le bon technicien par catégorie ou par wilaya."],
            ["📅", "Réservez", "Choisissez votre créneau et confirmez en quelques clics."],
            ["✅", "Profitez", "Le technicien intervient. Payez après la mission."],
          ].map(([icon, title, desc], i) => (
            <div key={title} style={{ background: "#fff", borderRadius: 18, padding: "28px 24px", border: "1.5px solid #e5e7eb", textAlign: "center", position: "relative" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg, ${GRN}, ${GRN2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, margin: "0 auto 16px" }}>{icon}</div>
              <div style={{ position: "absolute", top: 20, left: 20, width: 28, height: 28, borderRadius: "50%", background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: GRN }}>{i + 1}</div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{title}</div>
              <p style={{ fontSize: 13, color: "#6b7280" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── AVIS CLIENTS ── */}
      <div style={{ padding: "56px 40px" }}>
        <h2 style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 800, textAlign: "center", marginBottom: 36 }}>Ils nous font confiance</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
          {REVIEWS.map((r, i) => (
            <div key={i} style={{ background: "#fff", border: "1.5px solid #e5e7eb", borderRadius: 16, padding: 20 }}>
              <div style={{ color: "#f59e0b", fontSize: 15, marginBottom: 10 }}>{"★".repeat(r.rating)}</div>
              <p style={{ color: "#555566", fontSize: 12, lineHeight: 1.7, marginBottom: 16 }}>"{r.text}"</p>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: GRN, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>{r.author[0]}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{r.author}</div>
                  <div style={{ fontSize: 11, color: "#9898A8" }}>{r.job}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div style={{ background: GRN_DARK, color: "#fff", padding: "52px 40px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 22 }}>🔧</span>
              <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18 }}>Work<span style={{ color: GRN }}>Home</span></span>
            </div>
            <p style={{ color: "#9ca3af", fontSize: 12, lineHeight: 1.8 }}>La plateforme de référence pour trouver des techniciens qualifiés en Algérie.</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>À propos</div>
            {["Qui sommes nous ?", "Blog", "Contact"].map(l => <div key={l} style={{ color: "#9ca3af", fontSize: 12, marginBottom: 9 }}>{l}</div>)}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Services</div>
            {["Plomberie", "Électricité", "Ménage"].map(l => <div key={l} style={{ color: "#9ca3af", fontSize: 12, marginBottom: 9 }}>{l}</div>)}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Support</div>
            {["Aide", "Conditions", "Confidentialité"].map(l => <div key={l} style={{ color: "#9ca3af", fontSize: 12, marginBottom: 9 }}>{l}</div>)}
          </div>
        </div>
        <p style={{ color: "#6b7280", fontSize: 11, textAlign: "center", borderTop: "1px solid #2d5a3d", paddingTop: 20 }}>© 2026 WorkHome. Tous droits réservés.</p>
      </div>

    </div>
  );
}