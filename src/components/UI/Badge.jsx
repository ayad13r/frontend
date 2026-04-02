export default function Badge({ text, color = "#c081f8" }) {
  if (!text) return null;

  return (
    <span
      style={{
        background: `${color}18`,
        border: `1px solid ${color}44`,
        color,
        fontSize: 10,
        fontWeight: 600,
        padding: "2px 8px",
        borderRadius: 20,
      }}
    >
      {text}
    </span>
  );
}