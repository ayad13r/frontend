// src/components/Chatbot/ChatbotWindow.jsx

import { useState, useRef, useEffect } from "react";
import { TECHNICIANS, TECH_CATS, WILAYAS_DZ } from "../../constants/data";

export default function ChatbotWindow() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Bonjour 👋 ! Je suis WorkBot.\nPosez-moi vos questions sur nos services, les tarifs ou tapez une ville (ex: Alger) !" }
  ]);
  
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // LOGIQUE DE RÉPONSE AMÉLIORÉE
  const getBotResponse = (text) => {
    const lowText = text.toLowerCase().trim();

    // 1. RECHERCHE PAR WILAYA
    const foundWilaya = WILAYAS_DZ.find(w => lowText.includes(w.toLowerCase()));
    
    if (foundWilaya) {
      const techsInWilaya = TECHNICIANS.filter(t => t.wilaya.toLowerCase() === foundWilaya.toLowerCase());
      
      if (techsInWilaya.length > 0) {
        let resp = `Voici les experts disponibles à ${foundWilaya} :\n\n`;
        techsInWilaya.forEach(t => {
          resp += `📍 ${t.name} (${t.cat})\n💰 ${t.price} DA • ⭐ ${t.rating}\n\n`;
        });
        return resp;
      } else {
        return `Désolé, nous n'avons pas encore de techniciens inscrits à ${foundWilaya}. 📍`;
      }
    }

    // 2. MEILLEURS TECHNICIENS (Notes)
    if (lowText.includes("meilleur") || lowText.includes("noté") || lowText.includes("top")) {
      const topTechs = [...TECHNICIANS]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);

      let resp = "Voici nos experts les mieux notés en Algérie : \n\n";
      topTechs.forEach(t => {
        resp += `⭐ ${t.rating} - ${t.name} (${t.cat})\n📍 ${t.wilaya} • ${t.price} DA\n\n`;
      });
      return resp;
    }

    // 3. PRIX MINIMAUX PAR CATÉGORIE
    if (lowText.includes("prix") || lowText.includes("tarif") || lowText.includes("combien") || lowText.includes("minimal")) {
      let resp = "Prix de départ par catégorie : \n";
      TECH_CATS.forEach(cat => {
        const techsInCat = TECHNICIANS.filter(t => t.cat.toLowerCase() === cat.name.toLowerCase());
        if (techsInCat.length > 0) {
          const minPrice = Math.min(...techsInCat.map(t => t.price));
          resp += `• ${cat.name} : dès ${minPrice} DA\n`;
        }
      });
      return resp;
    }

    // RÉPONSE PAR DÉFAUT
    return "Je ne suis pas sûr de comprendre... 🤔\n\nVous pouvez me demander :\n- Une ville (ex: 'Qui est à Oran ?')\n- Les tarifs (ex: 'Quels sont les prix ?')\n- Les meilleurs (ex: 'Qui sont les mieux notés ?')";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput("");

    setTimeout(() => {
      const botMsg = { from: "bot", text: getBotResponse(currentInput) };
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{
            position: "fixed", bottom: 24, right: 24, width: 64, height: 64,
            borderRadius: "50%", border: "none", background: "#10B981", // Couleur mise à jour
            color: "#fff", fontSize: 28, cursor: "pointer",
            boxShadow: "0 10px 25px rgba(79, 187, 202, 0.3)", zIndex: 9999,
          }}
        >
          💬
        </button>
      )}

      {open && (
        <div
          style={{
            position: "fixed", bottom: 24, right: 24, width: 360, height: 550,
            background: "#fff", borderRadius: 24, boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
            zIndex: 9999, overflow: "hidden", display: "flex", flexDirection: "column",
            border: "1px solid #eee"
          }}
        >
          {/* HEADER */}
          <div style={{ height: 70, background: "#10B981", color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
            <div style={{ fontWeight: 800, fontSize: 18 }}>WorkBot 🤖</div>
            <button onClick={() => setOpen(false)} style={{ border: "none", background: "transparent", color: "#fff", fontSize: 24, cursor: "pointer" }}>×</button>
          </div>

          {/* MESSAGES */}
          <div ref={scrollRef} style={{ flex: 1, padding: 20, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, background: "#f8f9fa" }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.from === "user" ? "flex-end" : "flex-start",
                background: m.from === "user" ? "#10B981" : "#fff", // Messages utilisateur mis à jour
                color: m.from === "user" ? "#fff" : "#333",
                padding: "12px 16px",
                borderRadius: m.from === "user" ? "18px 18px 0 18px" : "0 18px 18px 18px",
                maxWidth: "85%",
                fontSize: 14,
                boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                whiteSpace: "pre-wrap",
                lineHeight: "1.4"
              }}>
                {m.text}
              </div>
            ))}
          </div>

          {/* INPUT AREA */}
          <div style={{ padding: 15, borderTop: "1px solid #eee", display: "flex", gap: 10, background: "#fff" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Écrivez une ville ou une question..."
              style={{ flex: 1, border: "1px solid #ddd", padding: "12px 15px", borderRadius: 25, outline: "none", fontSize: 14 }}
            />
            <button 
              onClick={handleSend}
              style={{ background: "#10B981", border: "none", color: "#fff", width: 45, height: 45, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }} // Bouton d'envoi mis à jour
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}