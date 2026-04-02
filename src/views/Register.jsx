// src/views/Register.jsx

import { useState } from "react";
import Card from "../components/UI/Card";
import Input from "../components/UI/Input";
import Button from "../components/UI/Button";

export default function Register({ setPage, setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = () => {
    if (!name) return;
    setUser(name);
    setPage("Dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(180deg,#f0fdf4,#fff)",
        padding: 30,
      }}
    >
      <Card style={{ width: 460 }}>
        <h1 style={{ fontFamily: "Syne", fontSize: 34, marginBottom: 10 }}>
          Inscription
        </h1>

        <div style={{ display: "grid", gap: 14 }}>
          <Input
            placeholder="Nom complet"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button onClick={submit}>Créer mon compte</Button>

          <Button variant="secondary" onClick={() => setPage("Login")}>
            Déjà un compte ?
          </Button>
        </div>
      </Card>
    </div>
  );
}