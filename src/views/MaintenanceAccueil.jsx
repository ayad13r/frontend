// src/views/MaintenanceAccueil.jsx

import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

export default function MaintenanceAccueil({ setPage }) {
  return (
    <div style={{ padding: "100px 40px" }}>
      <Card>
        <h1 style={{ fontFamily: "Syne", fontSize: 42, marginBottom: 12 }}>
          Bienvenue sur votre espace technicien
        </h1>

        <p style={{ color: "#777", marginBottom: 24 }}>
          Votre profil a été créé avec succès. Vous pouvez maintenant recevoir
          des demandes.
        </p>

        <Button onClick={() => setPage("Dashboard")}>
          Accéder au tableau de bord
        </Button>
      </Card>
    </div>
  );
}