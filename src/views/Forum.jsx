// src/views/Forum.jsx

import React from "react";
import Card from "../components/UI/Card";
import Avatar from "../components/UI/Avatar";
import Tag from "../components/UI/Tag";

export default function Forum() {
  const forums = [
    {
      id: 1,
      avatar: "A",
      title: "Comment trouver un bon électricien à Alger ?",
      author: "Ahmed",
      cat: "Électricité",
      time: "il y a 2h",
      views: 124,
      replies: 8,
      hot: true,
    },
    {
      id: 2,
      avatar: "L",
      title: "Quel prix pour une réparation de plomberie ?",
      author: "Lina",
      cat: "Plomberie",
      time: "il y a 5h",
      views: 89,
      replies: 4,
      hot: false,
    },
    {
      id: 3,
      avatar: "Y",
      title: "Des conseils pour travailler comme technicien ?",
      author: "Yacine",
      cat: "Travail",
      time: "hier",
      views: 203,
      replies: 17,
      hot: true,
    },
  ];

  return (
    <div style={{ padding: "110px 40px 50px" }}>
      <h1 style={{ fontFamily: "Syne", fontSize: 42, marginBottom: 10 }}>
        Forum communauté
      </h1>

      <p style={{ color: "#777", marginBottom: 30 }}>
        Discutez avec les autres utilisateurs de WorkHome.
      </p>

      <div style={{ display: "grid", gap: 18 }}>
        {forums.map((topic) => (
          <Card
            key={topic.id}
            style={{
              display: "flex",
              gap: 18,
              alignItems: "center",
            }}
          >
            <Avatar letter={topic.avatar} />

            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <div style={{ fontWeight: 700 }}>{topic.title}</div>

                {topic.hot && <Tag text="Hot" color="#ef4444" />}
              </div>

              <div style={{ color: "#777", fontSize: 12 }}>
                {topic.author} • {topic.cat} • {topic.time}
              </div>
            </div>

            <div
              style={{
                textAlign: "right",
                fontSize: 12,
                color: "#777",
              }}
            >
              <div>{topic.views} vues</div>
              <div>{topic.replies} réponses</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}