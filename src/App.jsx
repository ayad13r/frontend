
// src/App.jsx

import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { G, css } from "./assets/GlobalStyles";

import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import ChatbotWindow from "./components/Chatbot/ChatbotWindow";

import Home from "./views/Home";
import Forum from "./views/Forum";
import Blog from "./views/Blog";
import Avis from "./views/Avis";
import Maps from "./views/Maps";
import Categories from "./views/Categories"; 
import Dashboard from "./views/Dashboard";
import Admin from "./views/Admin";
import Login from "./views/Login";
import ChoixDuProfilConnexion from "./views/ChoixDuProfilConnexion";
import LoginFormExact from "./views/LoginFormExact";

function AppContent() {
  const [user, setUser] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const path = location.pathname;
  const adminMode = path === "/admin";
  const hideLayout = ["/choix-profil", "/login-exact", "/login"].includes(path);

  // Helper to map current path back to page name for components expecting it (like Navbar)
  const getPageName = (currentPath) => {
    switch (currentPath) {
      case "/": return "Accueil";
      case "/forum": return "Forum";
      case "/blog": return "Blog";
      case "/avis": return "Avis";
      case "/carte": return "Carte";
      case "/categories": return "Catégories";
      case "/dashboard": return "Dashboard";
      case "/admin": return "Admin";
      case "/login": return "Login";
      case "/choix-profil": return "ChoixDuProfilConnexion";
      case "/login-exact": return "LoginFormExact";
      default: return "Accueil";
    }
  };

  const currentPage = getPageName(path);

  // Helper to simulate the old setPage behavior for components that still expect it
  const setPage = (pageName) => {
    switch (pageName) {
      case "Accueil": navigate("/"); break;
      case "Forum": navigate("/forum"); break;
      case "Blog": navigate("/blog"); break;
      case "Avis": navigate("/avis"); break;
      case "Carte": navigate("/carte"); break;
      case "Catégories": navigate("/categories"); break;
      case "Dashboard": navigate("/dashboard"); break;
      case "Admin": navigate("/admin"); break;
      case "Login": navigate("/login"); break;
      case "ChoixDuProfilConnexion": navigate("/choix-profil"); break;
      case "LoginFormExact": navigate("/login-exact"); break;
      default: navigate("/"); break;
    }
  };

  const navigateTo = (pageName, catName = null) => {
    if (pageName === "Catégories") {
      navigate("/categories", { state: { category: catName } });
    } else {
      setPage(pageName);
    }
  };

  // Extract initialCategory from location state
  const categoryState = location.state?.category || null;

  return (
    <div style={{ minHeight: "100vh", background: G.bg, position: "relative" }}>
      <style>{css}</style>
      
      {!adminMode && !hideLayout && <Navbar page={currentPage} setPage={setPage} />}
      
      <div style={{ minHeight: "100vh" }}>
        <Routes>
          <Route path="/" element={<Home setPage={navigateTo} />} />
          <Route path="/forum" element={<Forum setPage={setPage} />} />
          <Route path="/blog" element={<Blog setPage={setPage} />} />
          <Route path="/avis" element={<Avis setPage={setPage} />} />
          <Route path="/carte" element={<Maps setPage={setPage} />} />
          <Route path="/categories" element={<Categories setPage={setPage} initialCategory={categoryState} />} />
          <Route path="/dashboard" element={<Dashboard user={user} setPage={setPage} />} />
          <Route path="/admin" element={<Admin setPage={setPage} />} />
          <Route path="/login" element={<Login setPage={setPage} setUser={setUser} />} />
          <Route path="/choix-profil" element={<ChoixDuProfilConnexion setPage={setPage} />} />
          <Route path="/login-exact" element={<LoginFormExact setPage={setPage} />} />
          <Route path="*" element={<Home setPage={navigateTo} />} />
        </Routes>
      </div>

      {!adminMode && !hideLayout && (
        <>
          <button className="chatbot-toggle-btn" onClick={() => setIsChatOpen(!isChatOpen)}>
            {isChatOpen ? "✕" : "💬"}
          </button>
          
          {isChatOpen && <ChatbotWindow onClose={() => setIsChatOpen(false)} />}
        </>
      )}

      {/* --- DOCK macOS --- */}
      {!hideLayout && !adminMode && (
        <div className="dock">
          <div className={`dock-item ${currentPage === "Accueil" ? "dock-active" : ""}`} onClick={() => navigateTo("Accueil")}>🏠</div>
          
          {/* On réinitialise la catégorie quand on clique sur la loupe du dock */}
          <div className={`dock-item ${currentPage === "Catégories" ? "dock-active" : ""}`} onClick={() => navigateTo("Catégories")}>🔍</div>
          
          <div className={`dock-item ${currentPage === "Forum" ? "dock-active" : ""}`} onClick={() => setPage("Forum")}>📁</div>
          <div className={`dock-item ${currentPage === "Blog" ? "dock-active" : ""}`} onClick={() => setPage("Blog")}>💬</div>
          <div className={`dock-item ${currentPage === "Carte" ? "dock-active" : ""}`} onClick={() => setPage("Carte")}>📍</div>
          <div className={`dock-item ${currentPage === "Admin" ? "dock-active" : ""}`} onClick={() => setPage("Admin")}>⚙️</div>
        </div>
      )}

      {!hideLayout && !adminMode && <Footer setPage={setPage} />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}