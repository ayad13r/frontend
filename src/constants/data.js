// src/constants/data.js

export const JOBS = [
  { id:1, title:"Développeur React.js", company:"TechStart DZ", cat:"Développement", salary:"5 000", type:"CDI", remote:true, rating:4.8, reviews:24, badge:"🔥 Populaire", color:"#00d4aa" },
  { id:2, title:"Rédacteur de contenu", company:"MediaAlgeria", cat:"Rédaction", salary:"2 500", type:"Freelance", remote:true, rating:4.6, reviews:18, badge:"⚡ Urgent", color:"#ff6b35" },
  { id:3, title:"Designer UI/UX", company:"Créatif Studio", cat:"Design", salary:"4 000", type:"CDD", remote:true, rating:4.9, reviews:31, badge:"✨ Premium", color:"#a855f7" },
  { id:4, title:"Data Analyst", company:"AnalyticsPlus", cat:"Data / IA", salary:"6 000", type:"CDI", remote:true, rating:4.7, reviews:12, badge:"💼 Stable", color:"#3b82f6" },
  { id:5, title:"Support client bilingue", company:"CallCenter Pro", cat:"Support", salary:"1 800", type:"Temps partiel", remote:true, rating:4.3, reviews:45, badge:"", color:"#10b981" },
  { id:6, title:"Monteur vidéo / Motion", company:"ContentFactory", cat:"Vidéo", salary:"3 500", type:"Freelance", remote:true, rating:4.5, reviews:9, badge:"🎬 Créatif", color:"#f59e0b" },
];

export const CATS = [
  { name:"Développement", icon:"💻", count:342, color:"#00d4aa" },
  { name:"Rédaction", icon:"✍️", count:210, color:"#ff6b35" },
  { name:"Design", icon:"🎨", count:187, color:"#a855f7" },
  { name:"Data / IA", icon:"📊", count:156, color:"#3b82f6" },
  { name:"Support", icon:"📞", count:98, color:"#10b981" },
  { name:"Vidéo / Photo", icon:"🎬", count:74, color:"#f59e0b" },
  { name:"Marketing", icon:"📢", count:63, color:"#ec4899" },
  { name:"Traduction", icon:"🌐", count:41, color:"#06b6d4" },
  { name:"Ménage", icon:"🧹", color:"#10b981" },
  { name:"Plomberie", icon:"🔧", color:"#3b82f6" },
  { name:"Électricité", icon:"⚡", color:"#f59e0b" },
  { name:"Jardinage", icon:"🌿", color:"#22c55e" },
  { name:"Serrurerie", icon:"🔑", color:"#8b5cf6" },
  { name:"Chauffage", icon:"🔥", color:"#ef4444" },
  { name:"Électroménager", icon:"🖥️", color:"#06b6d4" },
  { name:"WiFi & Réseau", icon:"📶", color:"#6A69E0" },
  { name:"Peinture", icon:"🎨", color:"#ec4899" },
  { name:"Climatisation", icon:"❄️", color:"#0ea5e9" },
];

export const FORUMS = [
  { id:1, author:"Mehdi K.", avatar:"M", title:"Comment négocier ses tarifs en freelance ?", cat:"Conseils", views:312, replies:24, time:"2j", hot:true },
  { id:2, author:"Amel T.", avatar:"A", title:"Meilleurs outils pour travailler à distance", cat:"Outils", views:198, replies:11, time:"5j", hot:false },
  { id:3, author:"Rachid B.", avatar:"R", title:"Contrats freelance : protégez-vous juridiquement", cat:"Juridique", views:445, replies:33, time:"1sem", hot:true },
  { id:4, author:"Sara L.", avatar:"S", title:"Gérer sa solitude quand on travaille seul", cat:"Bien-être", views:289, replies:19, time:"3j", hot:false },
  { id:5, author:"Yacine D.", avatar:"Y", title:"Comment trouver ses premiers clients ?", cat:"Conseils", views:520, replies:42, time:"1j", hot:true },
];

export const REVIEWS = [
  { author:"Amira B.", avatar:"A", job:"Développeuse React", rating:5, text:"Plateforme exceptionnelle ! J'ai trouvé 3 missions en moins d'un mois. Interface claire et recruteurs sérieux.", date:"Il y a 2 jours" },
  { author:"Karim M.", avatar:"K", job:"Designer UI", rating:5, text:"Le meilleur site pour freelances en Algérie. Les offres sont vérifiées et bien rémunérées.", date:"Il y a 5 jours" },
  { author:"Nadia R.", avatar:"N", job:"Rédactrice", rating:4, text:"Très bon service. J'aurais aimé plus de filtres de recherche mais globalement c'est excellent.", date:"Il y a 1 semaine" },
  { author:"Omar S.", avatar:"O", job:"Data Analyst", rating:5, text:"WorkHome m'a permis de doubler mes revenus en travaillant depuis chez moi. Merci !", date:"Il y a 2 semaines" },
];

export const BLOG = [
  { id:1, title:"10 astuces pour booster votre productivité à domicile", cat:"Guide", read:"5 min", img:"💡", featured:true },
  { id:2, title:"Comment fixer vos tarifs freelance en 2025", cat:"Conseils", read:"4 min", img:"💰", featured:false },
  { id:3, title:"Les outils indispensables du télétravailleur", cat:"Outils", read:"6 min", img:"🛠️", featured:false },
  { id:4, title:"Témoignage : de salarié à freelance en 6 mois", cat:"Témoignage", read:"8 min", img:"🚀", featured:false },
];

export const WILAYAS = [
  { id:1, name:"Alger", lat:36.75, lng:3.06, freelances:342, jobs:128, color:"#00d4aa" },
  { id:2, name:"Oran", lat:35.70, lng:-0.63, freelances:198, jobs:87, color:"#ff6b35" },
  { id:3, name:"Constantine", lat:36.37, lng:6.61, freelances:145, jobs:63, color:"#a855f7" },
  { id:4, name:"Annaba", lat:36.90, lng:7.77, freelances:92, jobs:41, color:"#3b82f6" },
  { id:5, name:"Tlemcen", lat:34.88, lng:-1.32, freelances:78, jobs:35, color:"#f59e0b" },
  { id:6, name:"Sétif", lat:36.19, lng:5.41, freelances:110, jobs:52, color:"#10b981" },
  { id:7, name:"Béjaïa", lat:36.75, lng:5.06, freelances:89, jobs:38, color:"#ec4899" },
  { id:8, name:"Blida", lat:36.47, lng:2.83, freelances:67, jobs:29, color:"#06b6d4" },
  { id:9, name:"Tizi Ouzou", lat:36.72, lng:4.05, freelances:95, jobs:44, color:"#f59e0b" },
  { id:10, name:"Batna", lat:35.56, lng:6.17, freelances:72, jobs:31, color:"#00d4aa" },
];

export const HISTORY_DATA = [
  { id:1, type:"candidature", icon:"📨", title:"Candidature envoyée", detail:"Développeur React.js — TechStart DZ", date:"Aujourd'hui, 10:32", status:"en attente", color:"#f59e0b" },
  { id:2, type:"message", icon:"💬", title:"Nouveau message reçu", detail:"TechStart DZ : Bonjour, votre profil nous intéresse...", date:"Aujourd'hui, 09:15", status:"non lu", color:"#3b82f6" },
  { id:3, type:"avis", icon:"⭐", title:"Avis publié", detail:"Vous avez noté WorkHome — 5 étoiles", date:"Hier, 14:20", status:"publié", color:"#f59e0b" },
  { id:4, type:"candidature", icon:"✅", title:"Candidature acceptée", detail:"Designer UI/UX — Créatif Studio", date:"Hier, 11:05", status:"accepté", color:"#00d4aa" },
  { id:5, type:"paiement", icon:"💰", title:"Paiement reçu", detail:"Mission Créatif Studio — 12 000 DA", date:"Il y a 2 jours", status:"reçu", color:"#00d4aa" },
];

export const CHAT_INIT = [
  { from: "bot", text: "Bonjour ! 👋 Je suis WorkBot, votre assistant. Comment puis-je vous aider ?" },
];

export const QUICK_REPLIES = [
  "Meilleurs techniciens ⭐",
  "Prix par catégorie 💰",
  "Techniciens à Alger 📍",
  "Techniciens à Oran 📍",
  "Comment postuler ?",
  "Vérifier mon profil"
];

export const WILAYAS_DZ = [
  "Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra","Béchar","Blida","Bouira",
  "Tamanrasset","Tébessa","Tlemcen","Tiaret","Tizi Ouzou","Alger","Djelfa","Jijel","Sétif","Saïda",
  "Skikda","Sidi Bel Abbès","Annaba","Guelma","Constantine","Médéa","Mostaganem","M'Sila","Mascara",
  "Ouargla","Oran","El Bayadh","Illizi","Bordj Bou Arréridj","Boumerdès","El Tarf","Tindouf",
  "Tissemsilt","El Oued","Khenchela","Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma",
  "Aïn Témouchent","Ghardaïa","Relizane","Timimoun","Bordj Badji Mokhtar","Ouled Djellal",
  "Béni Abbès","In Salah","In Guezzam","Touggourt","Djanet","El M'Ghair","El Meniaa"
];

export const TECH_CATS = [
  { name:"Ménage", icon:"🧹", color:"#10b981" },
  { name:"Plomberie", icon:"🔧", color:"#3b82f6" },
  { name:"Électricité", icon:"⚡", color:"#f59e0b" },
  { name:"Jardinage", icon:"🌿", color:"#22c55e" },
  { name:"Serrurerie", icon:"🔑", color:"#8b5cf6" },
  { name:"Chauffage", icon:"🔥", color:"#ef4444" },
  { name:"Électroménager", icon:"🖥️", color:"#06b6d4" },
  { name:"WiFi & Réseau", icon:"📶", color:"#6A69E0" },
  { name:"Peinture", icon:"🎨", color:"#ec4899" },
  { name:"Climatisation", icon:"❄️", color:"#0ea5e9" },
];

export const TECHNICIANS = [
  { id:1, name:"Karim M.", cat:"Plomberie", price:2500, rating:4.9, reviews:127, wilaya:"Alger", img:"🔧", badge:"Top" },
  { id:2, name:"Ali T.", cat:"Électricité", price:3000, rating:4.8, reviews:89, wilaya:"Oran", img:"⚡", badge:"Pro" },
  { id:3, name:"Mehdi L.", cat:"Électroménager", price:1800, rating:4.7, reviews:64, wilaya:"Constantine", img:"🧑‍🔧", badge:"Pro" },
  { id:4, name:"Sara C.", cat:"Ménage", price:1200, rating:4.9, reviews:203, wilaya:"Alger", img:"🧹", badge:"Top" },
  { id:5, name:"Youcef R.", cat:"Jardinage", price:1500, rating:4.6, reviews:41, wilaya:"Blida", img:"👨‍🌾", badge:"Nouveau" },
  { id:6, name:"Ahmed K.", cat:"Serrurerie", price:1500, rating:4.8, reviews:12, wilaya:"Alger", img:"🔑", badge:"Expert" },
  { id:7, name:"Yacine B.", cat:"Jardinage", price:2000, rating:4.7, reviews:25, wilaya:"Oran", img:"🌳", badge:"Pro" },
  { id:8, name:"Sofiane P.", cat:"Peinture", price:1200, rating:4.9, reviews:45, wilaya:"Blida", img:"🎨", badge:"Vérifié" },
  { id:9, name:"Karim T.", cat:"WiFi & Réseau", price:3000, rating:4.0, reviews:8, wilaya:"Sétif", img:"💻", badge:"Nouveau" },
  { id:10, name:"Mourad E.", cat:"Électricité", price:1800, rating:4.6, reviews:31, wilaya:"Annaba", img:"⚡", badge:"Expert" },
  { id:11, name:"Hakim K.", cat:"Plomberie", price:2400, rating:4.9, reviews:127, wilaya:"Alger", img:"🔧", badge:"Top" },
  { id:12, name:"Rabah E.", cat:"Électricité", price:2900, rating:4.8, reviews:89, wilaya:"Oran", img:"👷", badge:"Pro" },
  { id:13, name:"Karim R.", cat:"Électroménager", price:1750, rating:4.7, reviews:64, wilaya:"Blida", img:"🧑‍🔧", badge:"Top" },
  { id:14, name:"Saliha O.", cat:"Ménage", price:1150, rating:5.0, reviews:203, wilaya:"Alger", img:"🧹", badge:"Top" },
  { id:15, name:"Rayan B.", cat:"Jardinage", price:1400, rating:4.6, reviews:41, wilaya:"Blida", img:"👨‍🌾", badge:"Top" },
  { id:16, name:"Ilies Y.", cat:"Serrurerie", price:1450, rating:4.8, reviews:12, wilaya:"Tizi Ouzou", img:"🔑", badge:"Expert" },
  { id:17, name:"Yahia K.", cat:"Jardinage", price:1900, rating:4.7, reviews:25, wilaya:"Alger", img:"🌳", badge:"Pro" },
  { id:18, name:"Sofia B.", cat:"Peinture", price:1100, rating:4.9, reviews:45, wilaya:"Blida", img:"🎨", badge:"Vérifié" },
  { id:19, name:"Younes H.", cat:"WiFi & Réseau", price:4000, rating:5.0, reviews:8, wilaya:"Alger", img:"💻", badge:"Expert" },
  { id:20, name:"Mohamed A.", cat:"Électricité", price:1600, rating:4.6, reviews:31, wilaya:"Annaba", img:"⚡", badge:"Expert" },
];

export const DOMAINES = [
  { key:"Plombier", icon:"🔧", label:"Plombier", desc:"Fuites, installations, réparations", color:"#3b82f6" },
  { key:"Électricien", icon:"⚡", label:"Électricien", desc:"Pannes, installations électriques", color:"#f59e0b" },
  { key:"Enseignant", icon:"📚", label:"Enseignant", desc:"Cours particuliers, soutien scolaire", color:"#8b5cf6" },
  { key:"Ménage", icon:"🧹", label:"Agent de ménage", desc:"Nettoyage, entretien à domicile", color:"#10b981" },
  { key:"Jardinier", icon:"🌿", label:"Jardinier", desc:"Taille, arrosage, entretien espaces", color:"#22c55e" },
  { key:"Peintre", icon:"🎨", label:"Peintre", desc:"Peinture intérieure et extérieure", color:"#ec4899" },
  { key:"Cuisinier", icon:"👨‍🍳", label:"Cuisinier", desc:"Repas à domicile, traiteur", color:"#ff6b35" },
  { key:"Informatique", icon:"💻", label:"Informaticien", desc:"Dépannage PC, réseau, WiFi", color:"#6A69E0" },
  { key:"Climatisation", icon:"❄️", label:"Climatisation", desc:"Installation, entretien, réparation", color:"#06b6d4" },
  { key:"Serrurerie", icon:"🔑", label:"Serrurier", desc:"Ouverture, installation de serrures", color:"#d97706" },
  { key:"Coiffure", icon:"💇", label:"Coiffeur/se", desc:"Coiffure à domicile, soins", color:"#e879f9" },
  { key:"Autre", icon:"✨", label:"Autre domaine", desc:"Décrivez votre activité", color:"#9898A8" },
];