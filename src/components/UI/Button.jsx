import { G } from "../../assets/GlobalStyles";

export default function Button({
  children,
  variant = "primary",
  onClick,
  style = {},
  small = false,
}) {
  const s =
    {
      primary: {
        background: `linear-gradient(135deg, ${G.acc}, ${G.acc2})`,
        color: "#fff",
        fontWeight: 700,
      },
      secondary: {
        background: "#F0F0F8",
        border: `1px solid ${G.border2}`,
        color: G.light,
      },
      ghost: {
        background: "transparent",
        border: "1px solid rgba(47,47,47,0.15)",
        color: G.muted,
      },
      danger: {
        background: "#ff4d4d18",
        border: "1px solid #ff4d4d44",
        color: "#ff6b6b",
      },
      success: {
        background: "#b18bec6c",
        border: "1px solid #9c82fa44",
        color: G.acc,
      },
      accent2: {
        background: "linear-gradient(135deg, #e05a9a, #c0408a)",
        color: "#fff",
        fontWeight: 700,
      },
    }[variant] || {};

  return (
    <button
      onClick={onClick}
      style={{
        padding: small ? "6px 14px" : "10px 22px",
        borderRadius: 10,
        fontSize: small ? 11 : 13,
        border: "none",
        transition: "all .2s",
        ...s,
        ...style,
      }}
    >
      {children}
    </button>
  );
}