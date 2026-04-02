// src/views/Historique.jsx

import { HISTORY_DATA } from "../constants/data";
import Card from "../components/UI/Card";

export default function Historique() {
  return (
    <div style={{ padding: "110px 40px 60px" }}>
      <h1 style={{ fontFamily: "Syne", fontSize: 42, marginBottom: 28 }}>
        Historique
      </h1>

      <div style={{ display: "grid", gap: 16 }}>
        {HISTORY_DATA.map((item) => (
          <Card key={item.id}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  alignItems: "center",
                }}
              >
                <div style={{ fontSize: 26 }}>{item.icon}</div>

                <div>
                  <div style={{ fontWeight: 700 }}>{item.title}</div>
                  <div style={{ color: "#777", fontSize: 13 }}>
                    {item.detail}
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontSize: 12,
                    color: item.color,
                    fontWeight: 700,
                  }}
                >
                  {item.status}
                </div>

                <div style={{ fontSize: 11, color: "#999" }}>
                  {item.date}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}