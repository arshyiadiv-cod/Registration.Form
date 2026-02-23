export default function Button({
  variant = "default",
  className = "",
  children,
  ...props
}) {
  const variantClass =
    variant === "primary"
      ? "btn--primary"
      : variant === "danger"
      ? "btn--danger"
      : variant === "success"
      ? "btn--success"
      : "";

  const classes = ["btn", variantClass, className].filter(Boolean).join(" ");

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
