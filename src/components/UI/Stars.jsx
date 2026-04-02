export default function Stars({ n = 5, size = 13 }) {
  return (
    <span style={{ color: "#f59e0b", fontSize: size }}>
      {"★".repeat(Math.floor(n))}
      {"☆".repeat(5 - Math.floor(n))}
    </span>
  );
}