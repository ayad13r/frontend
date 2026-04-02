// src/views/Avis.jsx

import React, { useState } from "react"; // Ajout de useState
import Card from "../components/UI/Card";
import Stars from "../components/UI/Stars";
import Button from "../components/UI/Button";
import { G } from "../assets/GlobalStyles";

export default function Avis() {
  const ORANGE = "#f4a628"; 

  // --- États pour les étoiles interactives ---
  const [rating, setRating] = useState(0); // Note cliquée
  const [hover, setHover] = useState(0);   // Note au survol

  const stats = [
    { label: "5★", val: 72 },
    { label: "4★", val: 16 },
    { label: "3★", val: 8 },
    { label: "2★", val: 3 },
    { label: "1★", val: 1 },
  ];

  return (
    <div style={{ padding: "120px 5% 80px", maxWidth: 1400, margin: "0 auto" }}>
      {/* --- TITRE STYLISÉ --- */}
      <h1
        className="syne"
        style={{
          fontSize: 56,
          fontWeight: 600,
          marginBottom: 10,
          letterSpacing: "-2px",
        }}
      >
        Avis & <span style={{ color: ORANGE }}>Évaluations</span>
      </h1>
      <p style={{ fontSize: 18, color: "#888", marginBottom: 50 }}>
        Ce que pensent nos membres de WorkHome
      </p>

      {/* --- GRILLE PRINCIPALE (SCORE + FORMULAIRE) --- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "350px 1fr",
          gap: 30,
          marginBottom: 60,
        }}
      >
        {/* CARTE SCORE À GAUCHE */}
        <div
          style={{
            background: "#fff",
            borderRadius: 30,
            padding: 40,
            textAlign: "center",
            border: `1px solid ${G.border}`,
            boxShadow: "0 10px 40px rgba(0,0,0,0.03)",
          }}
        >
          <div
            style={{
              fontSize: 100,
              fontWeight: 900,
              color: ORANGE,
              lineHeight: 1,
              marginBottom: 10,
              letterSpacing: "-5px"
            }}
          >
            4.7
          </div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
            <Stars n={4.7} size={24} color={ORANGE} />
          </div>
          <div style={{ color: "#aaa", fontSize: 14, marginBottom: 30 }}>
            Basé sur 4 avis
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            {stats.map((s) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 12, color: "#888", width: 25 }}>{s.label}</span>
                <div style={{ flex: 1, height: 6, background: "#f0f0f0", borderRadius: 10, overflow: "hidden" }}>
                  <div style={{ width: `${s.val}%`, height: "100%", background: ORANGE }} />
                </div>
                <span style={{ fontSize: 12, color: "#aaa", width: 30 }}>{s.val}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* CARTE FORMULAIRE À DROITE (Étoiles interactives ici) */}
        <div
          style={{
            background: "#fff",
            borderRadius: 30,
            padding: 40,
            border: `1px solid ${G.border}`,
            boxShadow: "0 10px 40px rgba(0,0,0,0.03)",
            display: "flex",
            flexDirection: "column",
            gap: 20
          }}
        >
          <h3 style={{ fontSize: 22, fontWeight: 700, display: "flex", alignItems: "center", gap: 10 }}>
            🔥 Laisser un avis
          </h3>
          
          <div>
            <label style={{ fontSize: 14, color: "#888", display: "block", marginBottom: 10 }}>Votre note</label>
            <div style={{ display: "flex", gap: 5 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <span 
                  key={i} 
                  onClick={() => setRating(i)}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(0)}
                  style={{ 
                    fontSize: 35, 
                    color: (hover || rating) >= i ? ORANGE : "#ddd", 
                    cursor: "pointer",
                    transition: "color 0.1s ease-in-out" 
                  }}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <textarea
            placeholder="Partagez votre expérience avec WorkHome..."
            style={{
              width: "100%",
              minHeight: 180,
              padding: 20,
              borderRadius: 20,
              border: "1px solid #eee",
              background: "#fafafa",
              fontSize: 16,
              fontFamily: "inherit",
              resize: "none",
              outline: "none"
            }}
          />

          <button
            style={{
              width: "fit-content",
              padding: "15px 35px",
              background: ORANGE,
              color: "#fff",
              border: "none",
              borderRadius: 14,
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: `0 10px 20px ${ORANGE}33`
            }}
          >
            Publier mon avis
          </button>
        </div>
      </div>

      {/* --- LISTE DES AVIS EXISTANTS --- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: 20,
        }}
      >
        {[1, 2].map((i) => (
          <Card key={i} style={{ padding: 30, borderRadius: 25 }}>
             <Stars n={5} size={16} color={ORANGE} />
             <p style={{ margin: "20px 0", color: "#555", lineHeight: 1.6 }}>
               Excellent service ! J'ai pu trouver un réparateur pour ma machine à laver en moins de 2h via WorkHome.
             </p>
             <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#eee" }} />
                <div>
                   <div style={{ fontWeight: 700 }}>Utilisateur Anonyme</div>
                   <div style={{ fontSize: 12, color: "#aaa" }}>Alger • Il y a 2 jours</div>
                </div>
             </div>
          </Card>
        ))}
      </div>
    </div>
  );
}