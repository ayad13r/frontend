// src/views/LoginTechnicien.jsx

import React from "react";

export default function LoginTechnicien({ setPage }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f5f7",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 30,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 680,
          background: "#fff",
          borderRadius: 28,
          padding: "45px 50px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <img
          src="/login.png"
          alt=""
          style={{ width: 260, marginBottom: 30 }}
        />

        <h1
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: "#202632",
            marginBottom: 30,
          }}
        >
          Connexion technicien
        </h1>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <input placeholder="Nom" style={inputStyle} />
          <input placeholder="Prénom" style={inputStyle} />
          <input placeholder="Adresse e-mail" style={inputStyle} />
          <input type="password" placeholder="Mot de passe" style={inputStyle} />
        </div>

        <button
          style={{
            width: "100%",
            marginTop: 30,
            height: 62,
            border: "none",
            borderRadius: 14,
            background: "#0a9b22",
            color: "#fff",
            fontSize: 22,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Se connecter
        </button>

        <div
          style={{
            marginTop: 24,
            textAlign: "center",
            fontSize: 18,
          }}
        >
          Vous n'avez pas de compte ?{" "}
          <span
            onClick={() => setPage("RegisterMaintenance")}
            style={{
              color: "#0a9b22",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            S'inscrire
          </span>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  height: 58,
  borderRadius: 14,
  border: "1px solid #d7dde6",
  padding: "0 18px",
  fontSize: 18,
  outline: "none",
};