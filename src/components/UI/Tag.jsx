import { G } from "../../assets/GlobalStyles";

export default function Tag({ text, color = G.acc }) {
  return (
    <span
      style={{
        background: `${color}15`,
        color,
        border: `1px solid ${color}30`,
        fontSize: 10,
        padding: "3px 9px",
        borderRadius: 20,
        fontWeight: 500,
      }}
    >
      {text}
    </span>
  );
}