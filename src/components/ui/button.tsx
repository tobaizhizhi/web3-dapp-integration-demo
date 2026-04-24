import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

const variantClassName: Record<ButtonVariant, string> = {
  primary:
    "bg-cyan-300 text-zinc-950 hover:bg-cyan-200 disabled:bg-zinc-700 disabled:text-zinc-300",
  secondary:
    "border border-cyan-300/40 text-cyan-200 hover:bg-cyan-300/10 disabled:opacity-60",
  ghost:
    "border border-white/15 text-white hover:border-white/30 hover:bg-white/5 disabled:opacity-60",
};

export function Button({
  children,
  className = "",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`rounded-full px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed ${variantClassName[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
