// src/views/Maps.jsx
import React, { useState } from "react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";
import { WILAYAS } from "../constants/data"; // Import de tes données avec w.color

export default function Maps() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("freelances");
  const [hover, setHover] = useState(null);

  // Projection Algérie (lng -9 à 12, lat 19 à 38) sur un SVG 700x500
  const project = (lat, lng) => {
    const x = ((lng + 9) / 21) * 660 + 20;
    const y = ((38 - lat) / 19) * 460 + 20;
    return { x, y };
  };

  const maxVal = Math.max(...WILAYAS.map(w => filter === "freelances" ? w.freelances : w.jobs));

  return (
    <div style={{ paddingTop: 100, padding: "100px 40px 60px", background: "#F9FAFB", minHeight: "100vh" }}>
      
      {/* HEADER DE LA PAGE */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 30 }}>
        <div>
          <h1 style={{ fontFamily: "Syne", fontSize: 36, fontWeight: 800, marginBottom: 8, color: "#111827" }}>
            Carte <span style={{ color: "#6A69E0" }}>interactive</span>
          </h1>
          <p style={{ color: "#6B7280", fontSize: "15px" }}>Répartition des techniciens et des demandes par wilaya</p>
        </div>

        {/* FILTRES (Style Modèle) */}
        <div style={{ display: "flex", gap: 8 }}>
          {["freelances", "offres"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? "#6A69E0" : "#F3F4F6",
                color: filter === f ? "#FFFFFF" : "#6B7280",
                border: filter === f ? "1px solid #6A69E0" : "1px solid #E5E7EB",
                padding: "8px 20px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: filter === f ? 700 : 400,
                cursor: "pointer",
                transition: "all 0.2s",
                textTransform: "capitalize",
              }}
            >
              {filter === f ? "●" : "○"} {f === "freelances" ? "Techniciens" : "Demandes"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
        
        {/* CARTE SVG (Style Modèle) */}
        <Card style={{ padding: 0, overflow: "hidden", position: "relative", border: "1px solid #E5E7EB" }}>
          <div style={{
            background: `linear-gradient(160deg, #F0F0F8 0%, #EEEEF8 50%, #F0F0F4 100%)`,
            minHeight: 550, position: "relative"
          }}>
            
            {/* Grille de fond décorative */}
            <svg width="100%" height="100%" style={{ position: "absolute", opacity: 0.12 }}>
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#6A69E0" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            <svg width="100%" viewBox="0 0 700 500" style={{ position: "relative", zIndex: 2 }}>
              {/* Lignes de connexion entre wilayas */}
              {WILAYAS.map((w, i) => {
                if (i === 0) return null;
                const a = project(WILAYAS[0].lat, WILAYAS[0].lng);
                const b = project(w.lat, w.lng);
                return <line key={`l-${w.id}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#6A69E020" strokeWidth="1" />;
              })}

              {/* Points des Wilayas (AVEC LES COULEURS DEdata.js) */}
              {WILAYAS.map((w) => {
                const { x, y } = project(w.lat, w.lng);
                const val = filter === "freelances" ? w.freelances : w.jobs;
                const r = 8 + (val / maxVal) * 20;
                const isHov = hover === w.id;
                const isSel = selected?.id === w.id;

                return (
                  <g key={w.id} style={{ cursor: "pointer" }}
                    onClick={() => setSelected(w)}
                    onMouseEnter={() => setHover(w.id)}
                    onMouseLeave={() => setHover(null)}>
                    
                    {/* Anneau d'aura (PULSE) */}
                    <circle cx={x} cy={y} r={r + 6} fill="none" stroke={w.color} strokeWidth="1" opacity={isSel ? 0.6 : 0.2}/>
                    
                    {/* Cercle principal (COULEUR DYNAMIQUE) */}
                    <circle cx={x} cy={y} r={r}
                      fill={isSel || isHov ? w.color : `${w.color}60`} // Transparente par défaut, pleine au survol
                      stroke={w.color} strokeWidth={isSel ? 2 : 1}
                      style={{ transition: "all 0.2s ease-out" }}
                    />
                    
                    {/* Chiffre à l'intérieur */}
                    <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle"
                      fill={isSel || isHov ? "#FFFFFF" : w.color} // Texte blanc au survol, couleur sinon
                      fontSize={r > 20 ? 11 : 9} fontWeight="700" fontFamily="DM Sans" style={{ pointerEvents: "none" }}>
                      {val}
                    </text>

                    {/* Nom de la ville */}
                    <text x={x} y={y + r + 12} textAnchor="middle"
                      fill={isHov || isSel ? "#374151" : "#888899"} // Texte sombre au survol
                      fontSize="10" fontFamily="DM Sans" fontWeight={isSel ? "700" : "400"}>
                      {w.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Légende (Modèle) */}
            <div style={{
              position: "absolute", bottom: 16, left: 16,
              background: "rgba(255,255,255,0.92)", border: "1px solid #E5E7EB",
              borderRadius: 10, padding: "10px 14px", fontSize: 11, color: "#6B7280"
            }}>
              <div style={{ color: "#6A69E0", fontWeight: 700, marginBottom: 6 }}>Légende</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#6A69E0" }}/>
                Grande concentration
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#6A69E060" }}/>
                Faible concentration
              </div>
            </div>

            {/* Boussole (Modèle) */}
            <div style={{ position: "absolute", top: 16, right: 16, textAlign: "center", color: "#9CA3AF" }}>
              <div style={{ fontSize: 18 }}>🧭</div>
              <div style={{ fontSize: 10, fontWeight: 800 }}>N</div>
            </div>
          </div>
        </Card>

        {/* PANNEAU LATÉRAL (Droit) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          
          {/* STATS NATIONALES */}
          <Card style={{ padding: 20 }}>
            <div style={{ fontWeight: 800, marginBottom: 16, color: "#111827", fontSize: 14 }}>📊 Statistiques Globales</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                    { label: "Total Techniciens", val: WILAYAS.reduce((s,w)=>s+w.freelances,0), color: "#10B981" },
                    { label: "Total Demandes", val: WILAYAS.reduce((s,w)=>s+w.jobs,0), color: "#3B82F6" },
                    { label: "Wilayas actives", val: WILAYAS.length, color: "#a855f7" },
                ].map(stat => (
                    <div key={stat.label} style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "#6B7280", fontSize: 13 }}>{stat.label}</span>
                        <span style={{ fontWeight: 800, color: stat.color }}>{stat.val.toLocaleString()}</span>
                    </div>
                ))}
            </div>
          </Card>

          {/* DÉTAILS WILAYA SÉLECTIONNÉE (AVEC COULEURSdata.js) */}
          {selected ? (
            <Card style={{ border: `2px solid ${selected.color}66`, padding: 20, animation: "fadeIn 0.3s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 15 }}>
                <h3 style={{ fontFamily: "Syne", fontWeight: 800, margin: 0 }}>{selected.name}</h3>
                <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>✕</button>
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                <div style={{ background: `${selected.color}15`, padding: 12, borderRadius: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: selected.color }}>{selected.freelances}</div>
                  <div style={{ fontSize: 10, color: "#065F46" }}>Techniciens</div>
                </div>
                <div style={{ background: `${G.acc2 || "#3B82F6"}15`, padding: 12, borderRadius: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: G.acc2 || "#3B82F6" }}>{selected.jobs}</div>
                  <div style={{ fontSize: 10, color: "#1E40AF" }}>Demandes</div>
                </div>
              </div>

              <Button style={{ width: "100%", background: `linear-gradient(135deg,${selected.color},${selected.color}bb)` }}>
                Voir les offres à {selected.name}
              </Button>
            </Card>
          ) : (
            <Card style={{ textAlign: "center", padding: 30, border: "1px dashed #D1D5DB", background: "transparent" }}>
              <div style={{ fontSize: 30, marginBottom: 10 }}>🗺️</div>
              <div style={{ color: "#6B7280", fontSize: 13 }}>Cliquez sur une wilaya pour voir ses détails</div>
            </Card>
          )}

          {/* CLASSEMENT TOP WILAYAS */}
          <Card style={{ padding: 20 }}>
            <div style={{ fontWeight: 800, marginBottom: 15, fontSize: 13 }}>🏆 Top wilayas — {filter}</div>
            {[...WILAYAS]
              .sort((a, b) => (filter === "freelances" ? b.freelances - a.freelances : b.jobs - a.jobs))
              .slice(0, 5)
              .map((w, i) => {
                const val = filter === "freelances" ? w.freelances : w.jobs;
                const pct = (val / maxVal) * 100;
                return (
                  <div key={w.id} style={{ marginBottom: 12, cursor: "pointer" }} onClick={() => setSelected(w)}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                      <span style={{ fontSize: 12 }}>{i + 1}. <strong>{w.name}</strong></span>
                      <span style={{ color: w.color, fontWeight: 700, fontSize: 12 }}>{val}</span>
                    </div>
                    <div style={{ height: 6, background: "#E5E7EB", borderRadius: 10, overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: w.color, borderRadius: 10, transition: "width 0.8s ease-out" }} />
                    </div>
                  </div>
                );
              })}
          </Card>
        </div>
      </div>
    </div>
  );
}