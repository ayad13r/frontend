import { GRN, GRN_DARK } from "../../assets/GlobalStyles";

export default function Footer() {
  return (
    <div style={{ background: GRN_DARK, color: "#fff", padding: "52px 40px 28px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <span style={{ fontSize: 22 }}>🔧</span>
            <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18 }}>
              Work<span style={{ color: GRN }}>Home</span>
            </span>
          </div>
          <p style={{ color: "#292c31", fontSize: 12, lineHeight: 1.8, maxWidth: 260 }}>
            La plateforme de référence pour trouver des techniciens qualifiés à domicile en Algérie.
          </p>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>À propos</div>
          {["Qui sommes nous ?", "Blog", "Contactez-nous", "Carrières"].map((l) => (
            <div key={l} style={{ color: "#0d0e10", fontSize: 12, marginBottom: 9, cursor: "pointer" }}>
              {l}
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Catégories</div>
          {["Ménage", "Plomberie", "Jardinage", "Électricité", "Serrurerie"].map((l) => (
            <div key={l} style={{ color: "#25272c", fontSize: 12, marginBottom: 9, cursor: "pointer" }}>
              {l}
            </div>
          ))}
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Support</div>
          {["Centre d'aide", "Termes & conditions", "Confidentialité", "Paiements"].map((l) => (
            <div key={l} style={{ color: "#2c2f35", fontSize: 12, marginBottom: 9, cursor: "pointer" }}>
              {l}
            </div>
          ))}
        </div>
      </div>

      <hr style={{ border: "1px solid #302146", marginBottom: 20 }} />

      <p style={{ color: "#212428", fontSize: 11, textAlign: "center" }}>
        © 2025 WorkHome. Tous droits réservés. Plateforme algérienne de services à domicile.
      </p>
    </div>
  );
}