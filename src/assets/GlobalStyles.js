// src/assets/GlobalStyles.js

export const G = {
  bg: "#F9FAFB",
  card: "#FFFFFF",
  border: "rgba(0,0,0,0.08)",
  text: "#1A1A1B",
  muted: "#666666",

  // Thème Indigo/Violet (image 1)
  VIOLET: "#6A69E0",   
  VIOLET_LIGHT: "#EBEBFC",
  
  // Effets de transparence
  blur: "rgba(255, 255, 255, 0.75)",
  backdrop: "blur(20px)",
};

// Exports pour la compatibilité avec tes anciens composants (Footer, etc.)
export const GRN = "#6366F1";
export const GRN2 = "#818CF8"; 
export const GRN_DARK = "#7abdaa";

export const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');
  
  *{ 
    margin: 0; 
    padding: 0; 
    box-sizing: border-box; 
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); 
  }
  
  body { 
    background: ${G.bg}; 
    color: ${G.text}; 
    font-family: 'DM Sans', sans-serif; 
    -webkit-font-smoothing: antialiased; 
  }

  .syne { font-family: 'Syne', sans-serif; }

  /* Le dock macOS en bas */
  .dock {
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);
    border: 1px solid rgba(0,0,0,0.1);
    border-radius: 24px;
    padding: 10px 15px;
    display: flex;
    gap: 12px;
    box-shadow: 0 15px 45px rgba(0,0,0,0.1);
    z-index: 1000;
  }

  .dock-item {
    width: 48px;
    height: 48px;
    background: rgba(255,255,255,0.4);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    cursor: pointer;
    border: 1px solid rgba(0,0,0,0.02);
  }

  .dock-item:hover { 
    transform: translateY(-8px) scale(1.15); 
    background: #fff; 
    box-shadow: 0 8px 20px rgba(0,0,0,0.1);
  }

  .dock-active {
    background: ${G.VIOLET_LIGHT} !important;
    color: ${G.VIOLET} !important;
    box-shadow: 0 5px 15px rgba(106,105,224,0.2);
  }

  /* Bouton flottant Chatbot */
  .chatbot-toggle-btn {
    position: fixed;
    bottom: 40px;
    right: 40px;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: ${G.VIOLET};
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 26px;
    cursor: pointer;
    box-shadow: 0 10px 30px rgba(106,105,224,0.4);
    z-index: 1100;
    border: none;
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  
  .chatbot-toggle-btn:hover {
    transform: scale(1.1) translateY(-5px);
  }

  button:active { transform: scale(0.95); }
`;