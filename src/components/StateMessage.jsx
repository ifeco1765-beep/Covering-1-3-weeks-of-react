// Shared component for the "error" and "empty" UI states the PRD asks for.
// One component, two looks, so Home/Cart/ProductDetails don't each invent their own.
export default function StateMessage({ type = "empty", title, description, action }) {
  const icon = type === "error" ? "!" : "—";
  return (
    <div className="state-block">
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          background: type === "error" ? "var(--warn-tint)" : "var(--market-tint)",
          color: type === "error" ? "var(--warn)" : "var(--market-dark)",
        }}
      >
        {icon}
      </div>
      <h3 style={{ fontSize: 18 }}>{title}</h3>
      {description && <p style={{ maxWidth: 360 }}>{description}</p>}
      {action}
    </div>
  );
}
