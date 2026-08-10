function Button({
  children,
  type = "button",
  variant = "primary",
  onClick,
  disabled = false,
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-[#351B6B] to-[#8E2B83] text-white shadow-lg shadow-[#8E2B83]/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#8E2B83]/30 focus:ring-[#8E2B83]/20",

    secondary:
      "bg-slate-100 text-slate-700 hover:bg-slate-200",

    danger:
      "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-xl px-4 py-3.5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;