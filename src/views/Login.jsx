// src/views/Login.jsx

import { useState } from "react";
// Importation des composants UI
import Card from "../components/UI/Card";
import Input from "../components/UI/Input";
import Button from "../components/UI/Button";
// Importation des styles globaux et constantes de données
import { GRN, G } from "../assets/GlobalStyles";
import { WILAYAS } from "../constants/data"; // Assure-toi d'avoir WILAYAS dans data.js

export default function Login({ setPage, setUser }) {
  // Etats pour les champs du formulaire
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [wilaya, setWilaya] = useState(WILAYAS[0]?.name || "Alger"); // Valeur par défaut
  
  // Etats pour les cases à cocher
  const [newsletter, setNewsletter] = useState(true);
  const [terms, setTerms] = useState(false);

  // Fonction de soumission du formulaire
  const submit = () => {
    // Vérifications de base (simplifiées pour l'exemple)
    if (!firstName || !lastName || !email || !password || !terms) {
      alert("Veuillez remplir tous les champs et accepter les termes et conditions.");
      return;
    }
    
    // Logique de connexion fictive
    setUser(`${firstName} ${lastName}`);
    setPage("Dashboard");
  };

  return (
    <div
      className="fade-in"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: `linear-gradient(180deg, #c0e6cb 0%, #ffffff 100%)`, // Léger dégradé vert vers blanc
        padding: 40,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <Card style={{ 
        width: 500, 
        padding: "50px 40px", 
        borderRadius: 32, // Arrondis généreux
        boxShadow: "0 20px 60px rgba(0,0,0,0.06)", // Ombre douce
        border: "1px solid rgba(0,0,0,0.04)"
      }}>
        
        {/* Section Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 35 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: `linear-gradient(135deg, ${GRN}, ${G.acc2})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18,
            }}>
              🔧
            </div>
            <span className="syne" style={{ fontWeight: 800, fontSize: 20, letterSpacing: -1 }}>
              Work<span style={{ color: GRN }}>Home</span>
            </span>
          </div>
        </div>

        {/* Titre principal */}
        <h1
          className="syne"
          style={{
            fontSize: 36,
            fontWeight: 600,
            textAlign: "center",
            marginBottom: 35,
            letterSpacing: "-1px"
          }}
        >
          Inscrivez-vous pour embaucher un technicien
        </h1>

        {/* Boutons de connexion sociale */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 25 }}>
          <button style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            height: 50, borderRadius: 14, border: "1px solid rgba(0,0,0,0.12)",
            background: "#fff", color: "#1a1a1a", fontSize: 14, fontWeight: 600, cursor: "pointer",
            transition: "all 0.2s"
          }}>
             Continuer avec Apple
          </button>
          
          <button style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            height: 50, borderRadius: 14, border: "1px solid #4285F4",
            background: "#4285F4", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer",
            transition: "all 0.2s"
          }}>
            G+ Continuer avec Google
          </button>
        </div>

        {/* Séparateur 'ou' */}
        <div style={{ display: "flex", alignItems: "center", gap: 15, marginBottom: 25 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.06)" }} />
          <span style={{ color: G.muted, fontSize: 14, fontWeight: 500 }}>ou</span>
          <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.06)" }} />
        </div>

        {/* Formulaire d'inscription */}
        <div style={{ display: "grid", gap: 16, marginBottom: 30 }}>
          
          {/* Prénom et Nom côte à côte */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ display: "grid", gap: 6 }}>
              <label style={{ fontSize: 14, fontWeight: 600, color: G.text }}>Prénom</label>
              <Input
                placeholder="Ex: Amine"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                style={{ height: 48, borderRadius: 12 }}
              />
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              <label style={{ fontSize: 14, fontWeight: 600, color: G.text }}>Nom</label>
              <Input
                placeholder="Ex: Benali"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                style={{ height: 48, borderRadius: 12 }}
              />
            </div>
          </div>

          {/* Adresse email */}
          <div style={{ display: "grid", gap: 6 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: G.text }}>Adresse e-mail</label>
            <Input
              type="email"
              placeholder="Ex: amine.benali@email.dz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ height: 48, borderRadius: 12 }}
            />
          </div>

          {/* Mot de passe avec indication */}
          <div style={{ display: "grid", gap: 6 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: G.text }}>Mot de passe</label>
            <Input
              type="password"
              placeholder="Mot de passe (8 caractères minimum)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ height: 48, borderRadius: 12 }}
            />
          </div>

          {/* Sélecteur de Wilaya */}
          <div style={{ display: "grid", gap: 6 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: G.text }}>Wilaya</label>
            <select 
              value={wilaya}
              onChange={(e) => setWilaya(e.target.value)}
              style={{
                height: 48, borderRadius: 12, border: "1px solid rgba(0,0,0,0.12)",
                padding: "0 15px", background: "#fff", color: G.text, fontSize: 14,
                fontFamily: "'DM Sans', sans-serif", outline: "none"
              }}
            >
              {WILAYAS.map(w => (
                <option key={w.id} value={w.name}>{w.id} - {w.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Case à cocher : Newsletter */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 15 }}>
          <input 
            type="checkbox" 
            checked={newsletter}
            onChange={(e) => setNewsletter(e.target.checked)}
            style={{ marginTop: 3, width: 16, height: 16, accentColor: GRN }}
          />
          <label style={{ fontSize: 14, color: "#555", lineHeight: 1.5 }}>
            Envoyez-moi des emails avec des conseils pour trouver le technicien dont j'ai besoin.
          </label>
        </div>

        {/* Case à cocher : Termes et Conditions (Obligatoire) */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 35 }}>
          <input 
            type="checkbox" 
            checked={terms}
            onChange={(e) => setTerms(e.target.checked)}
            style={{ marginTop: 3, width: 16, height: 16, accentColor: GRN }}
          />
          <label style={{ fontSize: 14, color: "#555", lineHeight: 1.5 }}>
            Oui, je comprends et j'accepte les <a href="#" style={{ color: GRN, textDecoration: "none", fontWeight: 600 }}>termes et conditions</a> et la <a href="#" style={{ color: GRN, textDecoration: "none", fontWeight: 600 }}>politique de confidentialité</a>.
          </label>
        </div>

        {/* Bouton d'action principal */}
        <Button 
          onClick={submit} 
          style={{ 
            width: "100%", height: 55, borderRadius: 16, fontSize: 16, fontWeight: 700,
            background: GRN, border: "none", color: "#fff", cursor: "pointer",
            boxShadow: `0 10px 25px ${GRN}30`, transition: "all 0.3s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        >
          Créer mon compte
        </Button>

        {/* Lien de redirection vers la connexion */}
        <div style={{ textAlign: "center", marginTop: 25, fontSize: 14, color: G.muted }}>
          Déjà un compte ? <span onClick={() => setPage("LoginFct")} style={{ color: GRN, cursor: "pointer", fontWeight: 600 }}>Se connecter</span>
        </div>

      </Card>
    </div>
  );
}