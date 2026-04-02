// src/views/LoginFormExact.jsx

import React from "react";
import { G, GRN } from "../assets/GlobalStyles";

export default function LoginFormExact({ setPage }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)",
        padding: "80px 20px",
      }}
    >
      <div style={{ width: "100%", maxWidth: 500, background: "#fff", padding: "45px", borderRadius: 32, boxShadow: "0 20px 60px rgba(0,0,0,0.05)" }}>
        {/* Logo WorkHome */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 30 }}>
            <img src="/login.png" alt="Logo" style={{ height: 45 }} />
        </div>

        <h1 className="syne" style={{ fontSize: 32, fontWeight: 800, textAlign: "center", marginBottom: 35, letterSpacing: "-1px" }}>
          Inscrivez-vous pour embaucher un technicien
        </h1>

        {/* Social Buttons */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15, marginBottom: 25 }}>
          <button style={{ height: 50, borderRadius: 12, border: "1px solid #ddd", background: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}> Continuer avec Apple</button>
          <button style={{ height: 50, borderRadius: 12, border: "none", background: "#4285F4", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>G+ Continuer avec Google</button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 15, marginBottom: 25, color: "#ccc" }}>
          <div style={{ flex: 1, height: 1, background: "#eee" }} /> ou <div style={{ flex: 1, height: 1, background: "#eee" }} />
        </div>

        {/* Inputs */}
        <div style={{ display: "grid", gap: 15, marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15 }}>
            <input placeholder="Prénom" style={{ height: 50, padding: "0 15px", borderRadius: 10, border: "1px solid #eee", background: "#f9f9f9" }} />
            <input placeholder="Nom" style={{ height: 50, padding: "0 15px", borderRadius: 10, border: "1px solid #eee", background: "#f9f9f9" }} />
          </div>
          <input placeholder="Adresse e-mail" style={{ height: 50, padding: "0 15px", borderRadius: 10, border: "1px solid #eee", background: "#f9f9f9" }} />
          <input type="password" placeholder="Mot de passe (8 caractères minimum)" style={{ height: 50, padding: "0 15px", borderRadius: 10, border: "1px solid #eee", background: "#f9f9f9" }} />
          
          <select style={{ height: 50, padding: "0 15px", borderRadius: 10, border: "1px solid #eee", background: "#f9f9f9", color: "#666" }}>
            <option>Sélectionnez votre Wilaya</option>
            <option>01 - Adrar</option>
            <option>16 - Alger</option>
            <option>31 - Oran</option>
          </select>
        </div>

        {/* Checkboxes */}
        <div style={{ textAlign: "left", fontSize: 13, color: "#666", marginBottom: 30 }}>
          <label style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            <input type="checkbox" defaultChecked style={{ accentColor: GRN }} />
            <span>Envoyez-moi des emails avec des conseils pour trouver le technicien dont j'ai besoin.</span>
          </label>
          <label style={{ display: "flex", gap: 10 }}>
            <input type="checkbox" style={{ accentColor: GRN }} />
            <span>Oui, je comprends et j'accepte les <span style={{ color: GRN, fontWeight: 700 }}>termes et conditions</span>.</span>
          </label>
        </div>

        {/* Bouton de validation Vert */}
        <button 
          onClick={() => setPage("Dashboard")}
          style={{ width: "100%", height: 60, borderRadius: 16, border: "none", background: GRN, color: "#fff", fontSize: 18, fontWeight: 800, cursor: "pointer", boxShadow: `0 10px 25px ${GRN}40` }}
        >
          Créer mon compte
        </button>

        <p style={{ textAlign: "center", marginTop: 25, fontSize: 14, color: "#888" }}>
          Déjà un compte ? <span onClick={() => setPage("Login")} style={{ color: GRN, fontWeight: 700, cursor: "pointer" }}>Se connecter</span>
        </p>
      </div>
    </div>
  );
}