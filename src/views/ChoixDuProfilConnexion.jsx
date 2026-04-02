// src/views/ChoixDuProfilConnexion.jsx

import React from "react";
import { GRN, G } from "../assets/GlobalStyles";

export default function ChoixDuProfilConnexion({ setPage }) {
  
  // Styles des cartes (Taille moyenne et interactive)
  const cardStyle = {
    width: 300,        // Taille réduite (Moyenne)
    height: 280,       // Taille réduite
    background: "#fff",
    borderRadius: 32,
    border: "1px solid rgba(0,0,0,0.08)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    padding: "20px",
    textAlign: "center"
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 900,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Logo réparé */}
        <img
          src="/login.png" 
          alt="WorkHome"
          style={{ height: 50, marginBottom: 30, objectFit: "contain" }}
        />

        <h1
          className="syne"
          style={{
            fontSize: 42,
            fontWeight: 600,
            color: "#10B981",
            marginBottom: 40,
            textAlign: "center",
            letterSpacing: "-1px"
          }}
        >
          Choisissez votre profil
        </h1>

        <div
          style={{
            display: "flex",
            gap: 25,
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          {/* Carte Client - Redirige directement au clic */}
          <div 
            onClick={() => setPage("LoginFormExact")} 
            style={cardStyle}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.borderColor = GRN;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
            }}
          >
            <img
              src="/clienttechnicien.png"
              alt="Client"
              style={{ width: 100, height: 100, objectFit: "contain", marginBottom: 15 }}
            />
            <div className="syne" style={{ fontSize: 20, fontWeight: 700, color: "#10B981" }}>
              Je suis un client <br/> cherchant un technicien
            </div>
          </div>

          {/* Carte Technicien - Redirige directement au clic */}
          <div 
            onClick={() => setPage("LoginFormExact")} 
            style={cardStyle}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.borderColor = "#818CF8";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
            }}
          >
            <img
              src="/connexiontechclient.png"
              alt="Technicien"
              style={{ width: 100, height: 100, objectFit: "contain", marginBottom: 15 }}
            />
            <div className="syne" style={{ fontSize: 20, fontWeight: 700, color: "#10B981" }}>
              Je suis un technicien <br/> cherchant des missions
            </div>
          </div>
        </div>

        {/* Lien d'inscription en bas */}
        <div style={{ fontSize: 16, color: "#666" }}>
          Pas encore de compte ?{" "}
          <span
            onClick={() => setPage("Register")}
            style={{
              color: GRN,
              cursor: "pointer",
              fontWeight: 700,
              marginLeft: 5
            }}
          >
            S'inscrire gratuitement
          </span>
        </div>
      </div>
    </div>
  );
}