// src/views/Categories.jsx

import { useState, useEffect } from "react";
import { CATS, TECHNICIANS } from "../constants/data"; 
import Card from "../components/UI/Card";
import Stars from "../components/UI/Stars"; 

// AJOUT DE initialCategory DANS LES PROPS
export default function Categories({ setPage, initialCategory }) {
  const [displayCats, setDisplayCats] = useState([]);
  const [isSortedByRating, setIsSortedByRating] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  // Initialisation et mélange aléatoire au départ
  useEffect(() => {
    const shuffled = [...CATS].sort(() => 0.5 - Math.random());
    setDisplayCats(shuffled);
    
    // LOGIQUE DE RÉCEPTION : Si on arrive avec une catégorie sélectionnée (ex: depuis Home)
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
    
    window.scrollTo(0, 0);
  }, [initialCategory]); 

  // Remonter en haut de page quand on change de vue
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeCategory]);

  const toggleSort = () => {
    let sorted = [...displayCats];
    if (!isSortedByRating) {
      sorted.sort((a, b) => (b.count || 0) - (a.count || 0));
    } else {
      sorted.sort(() => 0.5 - Math.random());
    }
    setDisplayCats(sorted);
    setIsSortedByRating(!isSortedByRating);
  };

  // Filtrage des techniciens (Comparaison robuste)
  const filteredTechs = activeCategory 
    ? TECHNICIANS.filter(t => 
        t.cat.trim().toLowerCase() === activeCategory.trim().toLowerCase()
      )
    : [];

  return (
    <div style={{ padding: "120px 5% 60px", maxWidth: 1400, margin: "0 auto", minHeight: "100vh" }}>
      
      {/* HEADER DYNAMIQUE */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
        <div>
          <p style={{ color: "#888", fontSize: 14, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>
            {activeCategory ? `Experts disponibles en` : `Parcourez les offres par domaine`}
          </p>
          <h2 className="syne" style={{ fontSize: clamp(24, 32), fontWeight: 800, margin: 0 }}>
            {activeCategory ? activeCategory : "Catégories"}
          </h2>
          {activeCategory && (
            <button 
              onClick={() => setActiveCategory(null)}
              style={{ 
                background: "none", border: "none", color: "#6366F1", 
                cursor: "pointer", fontWeight: 700, marginTop: 12, 
                padding: 0, display: "flex", alignItems: "center", gap: 5 
              }}
            >
              <span style={{ fontSize: 18 }}>←</span> Retour aux catégories
            </button>
          )}
        </div>

        {!activeCategory && (
          <button 
            onClick={toggleSort}
            style={{
              padding: "12px 24px", borderRadius: 14, border: "1px solid #eee",
              background: isSortedByRating ? "#6366F1" : "#fff",
              color: isSortedByRating ? "#fff" : "#333",
              fontWeight: 600, cursor: "pointer", display: "flex", 
              alignItems: "center", gap: 8, transition: "0.3s",
              boxShadow: isSortedByRating ? "0 4px 15px rgba(99, 102, 241, 0.3)" : "none"
            }}
          >
            {isSortedByRating ? "🔥 Les plus populaires" : "📑 Trier par volume"}
          </button>
        )}
      </div>

      {/* --- VUE 1 : GRILLE DES CATÉGORIES --- */}
      {!activeCategory && (
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
          gap: 24 
        }}>
          {displayCats.map((cat) => (
            <div 
              key={cat.name} 
              onClick={() => {
                console.log("Clic détecté sur :", cat.name);
                setActiveCategory(cat.name);
              }}
              style={{ cursor: "pointer" }}
            >
              <Card 
                className="category-card"
                style={{ 
                  padding: 30, borderRadius: 28, border: "1px solid #f5f5f5",
                  transition: "0.3s ease",
                  position: "relative", overflow: "hidden",
                  pointerEvents: "none" // Empêche la Card interne de bloquer le clic du parent div
                }}
              >
                <div style={{
                    width: 64, height: 64, borderRadius: 20,
                    background: `${cat.color || '#6366F1'}15`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 32, marginBottom: 25,
                }}>
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>{cat.name}</h3>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ 
                    background: `${cat.color}10`, color: cat.color, 
                    padding: "4px 12px", borderRadius: 8, fontWeight: 700, fontSize: 13 
                  }}>
                    {cat.count} techniciens
                  </span>
                  <span style={{ color: "#6366F1", fontSize: 18, fontWeight: 800 }}>→</span>
                </div>
              </Card>
            </div>
          ))}
        </div>
      )}

      {/* --- VUE 2 : LISTE DES TECHNICIENS FILTRÉS --- */}
      {activeCategory && (
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", 
          gap: 25 
        }}>
          {filteredTechs.length > 0 ? (
            filteredTechs.map((tech) => (
              <Card key={tech.id} style={{ 
                padding: 25, borderRadius: 24, border: "1px solid #f0f0f0",
                display: "flex", flexDirection: "column", justifyContent: "space-between"
              }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                    <div style={{ 
                      fontSize: 45, background: "#f8f8f8", width: 70, height: 70, 
                      borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center" 
                    }}>
                      {tech.img}
                    </div>
                    {tech.badge && (
                      <div style={{ 
                        height: "fit-content", background: "#EEF2FF", color: "#6366F1", 
                        padding: "6px 14px", borderRadius: 10, fontSize: 11, fontWeight: 800, textTransform: "uppercase" 
                      }}>
                        {tech.badge}
                      </div>
                    )}
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 5px 0", color: "#1A1A1A" }}>{tech.name}</h3>
                  <p style={{ color: "#666", fontSize: 14, fontWeight: 500 }}>
                    <span style={{ color: "#6366F1" }}>●</span> {tech.cat} • {tech.wilaya}
                  </p>
                  <div style={{ margin: "18px 0", display: "flex", alignItems: "center", gap: 10 }}>
                    <Stars n={tech.rating} size={15} color="#F3A11F" />
                    <span style={{ fontSize: 14, color: "#888", fontWeight: 600 }}>({tech.reviews})</span>
                  </div>
                </div>

                <div style={{ 
                  display: "flex", justifyContent: "space-between", alignItems: "center", 
                  marginTop: 15, paddingTop: 20, borderTop: "1px solid #f5f5f5" 
                }}>
                  <div>
                    <span style={{ fontWeight: 900, fontSize: 22, color: "#1A1A1A" }}>{tech.price} DA</span>
                    <span style={{ fontSize: 12, color: "#999", marginLeft: 4 }}>/ session</span>
                  </div>
                  <button 
                    onClick={() => {
                      if(setPage) setPage('Login'); 
                    }}
                    style={{ 
                      background: "#1A1A1A", color: "#fff", border: "none", 
                      padding: "12px 24px", borderRadius: 14, fontWeight: 700, 
                      cursor: "pointer", transition: "0.2s" 
                    }}
                  >
                    Réserver
                  </button>
                </div>
              </Card>
            ))
          ) : (
            <div style={{ 
              textAlign: "center", padding: "100px 20px", gridColumn: "1/-1",
              background: "#f9f9f9", borderRadius: 30, border: "2px dashed #eee" 
            }}>
              <div style={{ fontSize: 50, marginBottom: 20 }}>🔍</div>
              <h3 style={{ fontWeight: 800 }}>Aucun expert trouvé</h3>
              <p style={{ color: "#888", maxWidth: 400, margin: "0 auto" }}>
                Il n'y a pas encore de techniciens inscrits dans la catégorie <strong>{activeCategory}</strong>. 
                Revenez bientôt !
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function clamp(min, max) {
  return `clamp(${min}px, 4vw, ${max}px)`;
}