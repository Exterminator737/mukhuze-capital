import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "accent";
  isLoading?: boolean;
};

export function Button({
  className,
  variant = "primary",
  isLoading,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900/30 disabled:opacity-50 disabled:pointer-events-none active:translate-y-px";
  const variants: Record<string, string> = {
    primary:
      "bg-linear-to-tr from-indigo-600 to-sky-500 text-white hover:from-indigo-500 hover:to-sky-400 shadow-sm hover:shadow-md px-5 py-2.5",
    secondary:
      "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-sm px-5 py-2.5",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100 px-3 py-1.5",
    accent:
      "bg-linear-to-tr from-yellow-400 to-amber-400 text-slate-900 hover:from-yellow-300 hover:to-amber-300 shadow-sm hover:shadow-md px-5 py-2.5",
  };
  return (
    <button
      className={cn(base, variants[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? "Submitting…" : children}
    </button>
  );
}
