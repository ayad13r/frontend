// src/views/ChoixProfil.jsx

import { DOMAINES } from "../constants/data";
import Card from "../components/UI/Card";

export default function ChoixProfil({ setPage }) {
  return (
    <div style={{ padding: "80px 40px" }}>
      <h1 style={{ fontFamily: "Syne", fontSize: 46, marginBottom: 16 }}>
        Choisissez votre domaine
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: 18,
          marginTop: 30,
        }}
      >
        {DOMAINES.map((domaine) => (
          <Card
            key={domaine.key}
            style={{ cursor: "pointer" }}
            glow={domaine.color}
            onClick={() => setPage("RegisterMaintenance")}
          >
            <div style={{ fontSize: 36, marginBottom: 12 }}>
              {domaine.icon}
            </div>

            <div style={{ fontWeight: 700, marginBottom: 6 }}>
              {domaine.label}
            </div>

            <div style={{ color: "#777", fontSize: 13 }}>
              {domaine.desc}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}