// src/views/Admin.jsx

import React from "react";
import Card from "../components/UI/Card";
import Badge from "../components/UI/Badge";
import Button from "../components/UI/Button";
import { GRN, GRN2 } from "../assets/GlobalStyles";

export default function Admin() {
  const stats = [
    { icon: "👥", value: "1 245", label: "Utilisateurs", color: GRN },
    { icon: "🔧", value: "532", label: "Techniciens", color: GRN2 },
    { icon: "📈", value: "+18%", label: "Croissance", color: GRN },
    { icon: "⭐", value: "4.9/5", label: "Note moyenne", color: GRN2 },
  ];

  const users = [
    {
      id: 1,
      name: "Ahmed Benali",
      email: "ahmed@gmail.com",
      role: "Technicien",
    },
    {
      id: 2,
      name: "Lina K.",
      email: "lina@gmail.com",
      role: "Client",
    },
    {
      id: 3,
      name: "Admin WorkHome",
      email: "admin@workhome.dz",
      role: "Admin",
    },
  ];

  return (
    <div style={{ padding: "110px 40px 60px" }}>
      <div style={{ marginBottom: 30 }}>
        <h1
          style={{
            fontFamily: "Syne",
            fontSize: 42,
            marginBottom: 10,
          }}
        >
          Administration
        </h1>

        <p style={{ color: "#777" }}>
          Gérez les utilisateurs et les statistiques de WorkHome.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 20,
          marginBottom: 40,
        }}
      >
        {stats.map((stat, index) => (
          <Card key={index}>
            <div style={{ fontSize: 34, marginBottom: 12 }}>{stat.icon}</div>

            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                color: stat.color,
                marginBottom: 6,
              }}
            >
              {stat.value}
            </div>

            <div style={{ color: "#777" }}>{stat.label}</div>
          </Card>
        ))}
      </div>

      <Card>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <h2 style={{ fontFamily: "Syne", fontSize: 28 }}>
            Utilisateurs récents
          </h2>

          <Button small>Voir tout</Button>
        </div>

        <div style={{ display: "grid", gap: 14 }}>
          {users.map((user) => (
            <div
              key={user.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 12,
                borderBottom: "1px solid #eee",
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{user.name}</div>
                <div style={{ color: "#777", fontSize: 13 }}>
                  {user.email}
                </div>
              </div>

              <Badge
                text={user.role}
                color={user.role === "Admin" ? GRN2 : GRN}
              />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}