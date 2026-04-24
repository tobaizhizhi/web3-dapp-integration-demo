import type { ReactNode } from "react";

type AlertVariant = "warning" | "error" | "success";

type AlertBoxProps = {
  children: ReactNode;
  variant?: AlertVariant;
};

const variantClassName: Record<AlertVariant, string> = {
  warning: "border-amber-400/30 bg-amber-400/10 text-amber-100",
  error: "border-rose-400/30 bg-rose-400/10 text-rose-100",
  success: "border-emerald-400/30 bg-emerald-400/10 text-emerald-100",
};

export function AlertBox({ children, variant = "warning" }: AlertBoxProps) {
  return (
    <div
      className={`rounded-2xl border px-4 py-3 text-sm leading-7 ${variantClassName[variant]}`}
    >
      {children}
    </div>
  );
}
