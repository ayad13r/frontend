// src/views/Dashboard.jsx

import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

export default function Dashboard({ user, setPage }) {
  return (
    <div style={{ padding: "110px 40px 60px" }}>
      <h1 style={{ fontFamily: "Syne", fontSize: 42, marginBottom: 12 }}>
        Bonjour {user} 👋
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: 20,
          marginTop: 30,
        }}
      >
        <Card>
          <div style={{ fontSize: 32, marginBottom: 10 }}>📨</div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>
            12 candidatures
          </div>
          <div style={{ color: "#777", fontSize: 13 }}>
            Envoyées cette semaine
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: 32, marginBottom: 10 }}>💬</div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>5 messages</div>
          <div style={{ color: "#777", fontSize: 13 }}>
            De nouveaux techniciens
          </div>
        </Card>

        <Card>
          <div style={{ fontSize: 32, marginBottom: 10 }}>⭐</div>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>4.9 / 5</div>
          <div style={{ color: "#777", fontSize: 13 }}>
            Votre note moyenne
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 30 }}>
        <Button onClick={() => setPage("Historique")}>
          Voir mon historique
        </Button>
      </div>
    </div>
  );
}