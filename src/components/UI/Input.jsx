import { G } from "../../assets/GlobalStyles";

export default function Input({
  placeholder,
  value,
  onChange,
  type = "text",
  multiline = false,
  style = {},
}) {
  const s = {
    background: "#fff",
    border: `1px solid ${G.border2}`,
    borderRadius: 10,
    padding: "10px 14px",
    color: G.text,
    fontSize: 13,
    width: "100%",
    ...style,
  };

  if (multiline) {
    return (
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ ...s, resize: "none", minHeight: 80 }}
      />
    );
  }

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={s}
    />
  );
}