// src/components/Layout/Navbar.jsx

import React from "react";
import { G } from "../../assets/GlobalStyles";

export default function Navbar({ page, setPage }) {
  const navs = ["Accueil", "Catégories", "Forum", "Blog", "Carte", "Avis"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: G.blur,
        backdropFilter: G.backdrop,
        borderBottom: `1px solid ${G.border}`,
        padding: "0 5%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 75,
      }}
    >
      {/* Logo réparé avec ton image login.png */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
        onClick={() => setPage("Accueil")}
      >
        <img src="/login.png" alt="Logo" style={{ height: 45, objectFit: "contain" }} />
      </div>

      {/* Navigation Centrale style macOS */}
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        {navs.map((n) => (
          <button
            key={n}
            onClick={() => setPage(n)} // C'est ici que la navigation s'active
            style={{
              background: page === n ? G.VIOLET_LIGHT : "transparent",
              color: page === n ? G.VIOLET : "#444",
              border: "none",
              padding: "10px 20px",
              borderRadius: 14, 
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {n}
          </button>
        ))}
      </div>

      {/* Uniquement le bouton Se connecter */}
      <div>
        <button
          onClick={() => setPage("ChoixDuProfilConnexion")}
          style={{
            background: "#10B981",
            border: `1px solid ${G.border}`,
            color: "#ffffff",
            padding: "11px 24px",
            borderRadius: 16,
            fontSize: 14,
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Se connecter
        </button>
      </div>
    </nav>
  );
}