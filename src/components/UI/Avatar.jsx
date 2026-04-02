export default function Avatar({ letter, size = 36, color = "#6A69E0" }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `${color}22`,
        border: `1.5px solid ${color}55`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.38,
        fontWeight: 700,
        color,
        flexShrink: 0,
      }}
    >
      {letter}
    </div>
  );
}