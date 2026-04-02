// src/views/Blog.jsx

import React from "react";
import Card from "../components/UI/Card";
import Tag from "../components/UI/Tag";

export default function Blog() {
  const articles = [
    {
      id: 1,
      img: "🛠️",
      cat: "Conseils",
      title: "5 astuces pour trouver un bon technicien",
      read: "3 min",
    },
    {
      id: 2,
      img: "🏠",
      cat: "Maison",
      title: "Comment préparer votre maison avant une intervention",
      read: "5 min",
    },
    {
      id: 3,
      img: "💡",
      cat: "Électricité",
      title: "Quand faut-il refaire son installation électrique ?",
      read: "4 min",
    },
  ];

  return (
    <div style={{ padding: "110px 40px 50px" }}>
      <h1 style={{ fontFamily: "Syne", fontSize: 42, marginBottom: 10 }}>
        Blog WorkHome
      </h1>

      <p style={{ color: "#777", marginBottom: 30 }}>
        Conseils et astuces pour mieux gérer votre maison.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: 20,
        }}
      >
        {articles.map((article) => (
          <Card key={article.id}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>
              {article.img}
            </div>

            <div style={{ marginBottom: 12 }}>
              <Tag text={article.cat} />
            </div>

            <div
              style={{
                fontWeight: 700,
                fontSize: 18,
                marginBottom: 10,
              }}
            >
              {article.title}
            </div>

            <div style={{ color: "#777", fontSize: 12 }}>
              {article.read} de lecture
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}