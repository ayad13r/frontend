// src/views/RegisterMaintenance.jsx

import { useState } from "react";
import { WILAYAS_DZ } from "../constants/data";
import Card from "../components/UI/Card";
import Input from "../components/UI/Input";
import Button from "../components/UI/Button";

export default function RegisterMaintenance({ setPage, setUser }) {
  const [name, setName] = useState("");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 30,
      }}
    >
      <Card style={{ width: 560 }}>
        <h1 style={{ fontFamily: "Syne", fontSize: 36, marginBottom: 20 }}>
          Inscription technicien
        </h1>

        <div style={{ display: "grid", gap: 14 }}>
          <Input
            placeholder="Nom complet"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input placeholder="Téléphone" />

          <select style={{ padding: 12, borderRadius: 10 }}>
            {WILAYAS_DZ.map((w) => (
              <option key={w}>{w}</option>
            ))}
          </select>

          <Input multiline placeholder="Présentez votre expérience" />

          <Button
            onClick={() => {
              setUser(name || "Technicien");
              setPage("MaintenanceAccueil");
            }}
          >
            Finaliser
          </Button>
        </div>
      </Card>
    </div>
  );
}