export default function Card({ children, style = {}, glow = "" }) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        border: "1px solid rgba(47,47,47,0.08)",
        borderRadius: 16,
        padding: 20,
        boxShadow: glow
          ? `0 4px 24px ${glow}22, 0 1px 4px rgba(0,0,0,0.06)`
          : "0 1px 4px rgba(0,0,0,0.06)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}