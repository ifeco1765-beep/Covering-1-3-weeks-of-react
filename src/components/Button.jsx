// A single Button component keeps styling consistent everywhere instead of
// repeating className strings across pages.
export default function Button({
  children,
  variant = "primary", // "primary" | "secondary" | "danger"
  block = false,
  type = "button",
  ...rest
}) {
  const classes = ["btn", `btn-${variant}`, block ? "btn-block" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
