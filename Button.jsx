export default function Button({
  text,
  color = "blue",
  size = "md",
}) {

  const baseStyles =
    "text-white rounded-lg font-medium transition";

  const colorStyles = {
    blue: "bg-blue-500 hover:bg-blue-600",
    green: "bg-green-500 hover:bg-green-600",
    red: "bg-red-500 hover:bg-red-600",
  };

  const sizeStyles = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2 text-base",
    lg: "px-7 py-3 text-lg",
  };

  return (
    <button
      className={`
        ${baseStyles}
        ${colorStyles[color]}
        ${sizeStyles[size]}
      `}
    >
      {text}
    </button>
  );
}